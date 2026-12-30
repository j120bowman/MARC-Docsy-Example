# MARC website

Development version of the Michigan Area Repeater Council website, built with
[Hugo](https://gohugo.io/) and the [Docsy](https://www.docsy.dev/docs/) theme.

## Running the website locally

Install Node.js 26 or later, Go, and Git. On Windows, npm scripts run under
Bash, which ships with [Git for Windows](https://gitforwindows.org/), so `bash`
must be on your `PATH`.

```bash
npm run install:safe
npm run serve
```

Then open <http://localhost:1313/>. Run Hugo through the npm scripts so it can
find the Sass compiler in `node_modules`.

## Publishing to Cloudflare

The development site is served by Cloudflare Workers at
<https://marc.jsblome.workers.dev>. Every push to `main` rebuilds and publishes
it:

```bash
git add -A
git commit -m "Describe your change"
git push
```

`wrangler.jsonc` configures the Worker. The build settings live in the
Cloudflare dashboard under the `marc` Worker, in **Settings > Builds**:

- Repository: `j120bowman/MARC-Docsy-Example`, production branch `main`
- Build command: `npm run build:cloudflare`
- Deploy command: `npx wrangler deploy`
- Build variable: `SKIP_DEPENDENCY_INSTALL=1`
- Preview builds: off

## Checking links

The `links` workflow on GitHub checks internal links and runs the site tests on
every push to `main`. A failure is reported on GitHub and does not stop
publishing. To run the same checks locally, install
[Lychee](https://lychee.cli.rs/) and run:

```bash
npm run test-only
```

## Adding Google Analytics

In `hugo.yaml`, uncomment the `services` block and replace `G-XXXXXXXXXX` with
your Measurement ID, then push to `main`. Analytics runs only on the published
site. Google Analytics also requires a privacy policy that discloses its use;
link to it with `params.privacy_policy` in `hugo.yaml`.

## Moving to www.miarc.com

1. Move the DNS for `miarc.com` to Cloudflare, keeping any existing email
   records.
2. Add this to `wrangler.jsonc` to attach the domain:
   `"routes": [{ "pattern": "www.miarc.com", "custom_domain": true }],`
3. Change `baseURL` in `hugo.yaml` to `https://www.miarc.com` and push to
   `main`.

The `noindex` header in `static/_headers` applies only to `workers.dev`
addresses, so search engines can index the site on `www.miarc.com`.
