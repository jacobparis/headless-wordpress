<?php
/**
 * Headless defaults for the service-bound WordPress instance.
 *
 * Internal Vercel Service requests arrive on an HTTP binding while preserving
 * the public HTTPS forwarding headers. Canonical redirects would otherwise
 * turn the private REST fetch into a public round-trip.
 */
add_filter('redirect_canonical', '__return_false');
