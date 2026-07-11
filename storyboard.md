# WordPress on Vercel with Turborepo

Target runtime: about 3 minutes 10 seconds

Recording style: Use Full Face for the hook, the pivot to the larger idea, and the conclusion; use Screen + PiP for browser proof; switch to Screen only whenever code, terminal output, or dashboard evidence needs the full frame.

## Before recording

- Use the recording monitor for four dedicated windows. Keep this assignment fixed:
  - Top left: Primary hands-on scene — Visual Studio Code at `/Users/jacobparis/Documents/headless-wordpress`, starting on `vercel.json`.
  - Bottom left: Secondary hands-on scene — browser demo window starting at `https://headless-wordpress-one.vercel.app`, with `https://headless-wordpress-one.vercel.app/wp-json/wp/v2/posts/` as its second tab.
  - Top right: Reference window — browser starting at `https://vercel.com/blog/vercel-services-run-full-stack-on-vercel`, with `https://vercel.com/docs/services` as its second tab. Switch to the docs tab only in the final section.
  - Bottom right: Operational proof window — browser at `https://vercel.com/jacob-paris-projects/headless-wordpress/EkvrD59R8LTteVqa5TPNV43tqcSB`.
- Sign in to Vercel in the recording browser before the take. Confirm the protected demo and dashboard both load without an authentication interstitial.
- In Visual Studio Code, open these editor tabs in recording order:
  1. `vercel.json`, with lines 3–23 visible.
  2. `apps/wordpress/Dockerfile.vercel`, with lines 1–26 visible.
  3. `apps/wordpress/entrypoint.sh`, with the `$PORT` setup visible.
  4. `package.json`, with the `dev` script visible.
  5. `README.md`, with the Persistence section visible.
- Use only Visual Studio Code for code and terminal scenes. Collapse unrelated Explorer sections and hide any extensions or panels that reduce code width.
- Open the Visual Studio Code integrated terminal at `/Users/jacobparis/Documents/headless-wordpress`. Leave a clean prompt ready for `pnpm dev`.
- Start Docker Desktop before recording. Run `pnpm dev` once before the take so the image and dependencies are warm, then stop it and restore the clean prompt.
- Confirm Portless resolves `https://headless-wordpress.localhost`. If the one-time certificate or port-443 setup appears, complete it before recording.
- Keep the seeded post title `Your content has arrived` unchanged. It must match on the deployed frontend, the REST response, and the narration.
- Confirm the Vercel deployment shows a Ready state and both `web` and `wordpress` Services before recording its result shot.
- No redaction is required for the personal team or project name. Ensure no tokens, passwords, unrelated tabs, or terminal history are visible.
- Keep the lower-right corner of the two left-column windows clear when PiP is present.

## 0:00–0:18 — Break the misconception

Mode: Full Face

On screen: Frame the creator directly. Do not show a product screen yet.

> You can run WordPress on Vercel now. Not a static export, and not WordPress hosted somewhere else. This is a real WordPress server, packaged in Docker, deployed beside a Next.js frontend in the same Turborepo.

Pause after “same Turborepo,” then cut directly to the deployed result.

## 0:18–0:42 — Prove WordPress is running

Mode: Screen + PiP

On screen: Bring the bottom-left demo window forward on `https://headless-wordpress-one.vercel.app`. Move the cursor once to the card titled `Your content has arrived`. Pause for readability. Switch to the REST tab, then select the matching `title.rendered` value in the JSON without scrolling aimlessly.

> This page is the Next.js app, and this card came from WordPress. If I open the WordPress REST API directly, there is the same post. The frontend and the WordPress backend are both live inside one Vercel deployment.

Leave the matching JSON title readable for one silent second. Cut on that stable proof state.

## 0:42–0:58 — Establish the Turborepo shape

Mode: Screen + PiP

On screen: Bring Visual Studio Code forward. Show the Explorer and point to `apps/web`, `apps/wordpress`, and `vercel.json` in that order. Do not open files yet.

> The repository is deliberately small. There is a normal Next.js app and a WordPress service. Turborepo gives them one workspace. Vercel Services gives them one project, one deployment, and one routing surface.

End with the cursor resting on `vercel.json`, creating demand for the Services explanation.

## 0:58–1:16 — Name the new Vercel primitive

Mode: Screen + PiP

On screen: Bring the top-right reference window forward on `https://vercel.com/blog/vercel-services-run-full-stack-on-vercel`. Frame the headline “Vercel Services: Run full stack on Vercel,” then point to the statement that Services runs multiple frameworks in one Vercel Project. Do not scroll beyond the introductory value points.

> This is the new primitive behind the project. Services lets multiple frameworks build, preview, deploy, and communicate as one Vercel project. WordPress is the example here, but the model is not specific to WordPress.

Pause briefly on the official headline, then cut back to Visual Studio Code to prove the implementation.

## 1:16–1:42 — Put WordPress in a container

Mode: Screen only

On screen: In Visual Studio Code, open `apps/wordpress/Dockerfile.vercel`. Point to `FROM wordpress:7.0.0-php8.5-apache`, then the copied entrypoint. Switch to `apps/wordpress/entrypoint.sh` and highlight the line that reads `$PORT`. Do not scroll through package installation output.

> The WordPress service starts from the official WordPress image. The Dockerfile adds the project configuration, and the entrypoint starts Apache on the port Vercel provides. That is the larger backend change: if an application can run in a container and speak HTTP, Vercel can run it on Fluid compute.

Leave `$PORT` visible for one silent reading beat before switching files.

## 1:42–2:14 — Bind and route the two Services

Mode: Screen only

On screen: Open `vercel.json` with both service definitions visible. Point to `web`, then `wordpress`. Highlight the `WORDPRESS_URL` binding. Scroll once to the rewrites; trace `/wp-json` to `wordpress`, then the catch-all route to `web`.

> The Services definition combines the stack. The `web` service points at Next.js. The `wordpress` service points at the container. This binding gives Next.js a private, deployment-aware WordPress URL, so every preview talks to its matching backend without a hard-coded hostname.
>
> The rewrites define the public surface. WordPress API, admin, and asset routes go to the container. Everything else goes to Next.js. One domain, with two independently built applications behind it.

Pause with the binding and both route destinations visible. Cut only after the routing relationship is readable.

## 2:14–2:36 — Run the composition locally

Mode: Screen only for the command and result; restore PiP only after the site opens

On screen: Open `package.json` and point to the Portless-backed `dev` script. Move to the integrated terminal and type `pnpm dev`, but do not press Return until the cursor is still. Press Return and hold the stable submitted-command frame. Remove the build wait in editing. Resume on the readable output showing both detected Services and `https://headless-wordpress.localhost`, then open the local site.

> The same composition works locally. `pnpm dev` runs Vercel’s Services environment through Portless, so the apps share one stable HTTPS hostname. Vercel builds WordPress, starts Next.js, and injects the same service binding used in production.

Do not narrate over the build. Preserve the sent command, remove the waiting plateau, and give the ready output one silent second before opening the result.

## 2:36–2:52 — Prove deployment and state the persistence boundary

Mode: Screen + PiP, then Screen only for the persistence text

On screen: Bring the bottom-right dashboard window forward at `https://vercel.com/jacob-paris-projects/headless-wordpress/EkvrD59R8LTteVqa5TPNV43tqcSB`. Point to Ready and the `web` and `wordpress` build outputs. Cut to Visual Studio Code on the `README.md` Persistence section; highlight `MySQL-compatible database` without exposing environment values.

> Both Services ship together as one deployment. The template uses SQLite so this read-only demo works immediately, but container filesystems are ephemeral. When you fork it for durable content, connect a MySQL-compatible database and put uploads in object storage.

Hold the MySQL sentence long enough to read. Do not demonstrate an admin edit.

## 2:52–3:10 — Generalize the proof

Mode: Full Face, then Screen + PiP for the final documentation card

On screen: Begin Full Face. On the last sentence, bring the top-right reference window forward and switch from the launch-page tab to `https://vercel.com/docs/services`. Leave the Services documentation title and URL visible as the final image.

> WordPress is the fun proof, but the larger change is that Vercel can now run the rest of your stack too. Docker brings the backend. Services gives the monorepo a private network, an atomic deployment, and one public surface. Check out the Vercel Services docs and try it with your own backend.

End on the verified Services documentation page. Hold for two silent seconds before fading out.

## Optional pickups

- Shorter hook: “WordPress runs on Vercel now, beside Next.js in the same Turborepo.”
- Persistence caveat: “SQLite is only the zero-setup demo path. Use MySQL for durable content.”
- Stronger ending: “If it runs in a container and speaks HTTP, it can join your Vercel project as a Service.”
- Dashboard fallback: If the deep link changes, open `https://vercel.com/jacob-paris-projects/headless-wordpress`, choose the Ready production deployment, and record the same `web` and `wordpress` proof state.
