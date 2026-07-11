#!/usr/bin/env bash
set -euo pipefail

PORT="${PORT:-8080}"
sed -ri "s/^Listen [0-9]+/Listen ${PORT}/" /etc/apache2/ports.conf
sed -ri "s/<VirtualHost \*:[0-9]+>/<VirtualHost *:${PORT}>/" /etc/apache2/sites-available/000-default.conf
printf 'ServerName localhost\n' > /etc/apache2/conf-available/server-name.conf
a2enconf server-name >/dev/null

cd /var/www/html

if [[ -n "${WORDPRESS_DB_HOST:-}" ]]; then
  rm -f wp-content/db.php
else
  cp /opt/wordpress/db.php wp-content/db.php
  mkdir -p wp-content/database
  chown -R www-data:www-data wp-content/database wp-content/db.php

  if [[ ! -f wp-content/database/.ht.sqlite ]]; then
    admin_password="${WORDPRESS_ADMIN_PASSWORD:-$(openssl rand -hex 24)}"
    runuser -u www-data -- wp core install \
      --url="http://localhost:${PORT}" \
      --title="Headless Press" \
      --admin_user="${WORDPRESS_ADMIN_USER:-admin}" \
      --admin_password="${admin_password}" \
      --admin_email="${WORDPRESS_ADMIN_EMAIL:-admin@example.com}" \
      --skip-email
    runuser -u www-data -- wp post update 1 \
      --post_title="Your content has arrived" \
      --post_content="WordPress is running as a containerized Vercel Service. This card was rendered by a Next.js Server Component over a private service binding." \
      --post_excerpt="A seeded post from the headless WordPress REST API."
    runuser -u www-data -- wp rewrite structure '/%postname%/' --hard
  fi
fi

exec apache2-foreground
