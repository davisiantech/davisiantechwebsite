# Gary's Family Resort Preview Site

This folder is a complete, deployable static website. Copy the contents of this folder, including the hidden `.github` directory, into the root of a repository.

## Included pages

- Homepage: `/`
- Menu and prices: `/menu/`
- Cabins: `/cabins/`
- Privacy policy: `/privacy-policy/`

No build step or package installation is required. The site uses plain HTML, CSS, JavaScript, and local image assets.

## Deploying

The repository can be published through any static host, including GitHub Pages, Netlify, Cloudflare Pages, or another provider.

Use these settings when a provider asks:

- Build command: none
- Publish directory: repository root
- Framework preset: none or static HTML

This package includes a `CNAME` file for `davisiantech.com`, along with canonical URLs, social-sharing metadata, `robots.txt`, and `sitemap.xml` configured for that domain.

Before publishing, point the DNS records for `davisiantech.com` to the selected hosting provider. The exact DNS records depend on that provider.

## Menu, announcement, and hours updates

The file `.github/workflows/menu-refresh.yml` checks the same published Google Sheet as Gary's current site every 30 minutes and updates:

- Menu items and prices
- Announcement text and dates
- Regular and special hours
- Zipline hours
- Season dates

For GitHub Actions to commit those updates, enable read and write workflow permissions in the new repository under:

`Settings > Actions > General > Workflow permissions`

The latest verified Google Sheet snapshot is included in `assets/js/menu_data.js`, so the site works immediately even before the workflow runs. The site reads the generated local file, not Google Sheets directly in the visitor's browser. To confirm a deployment is staying current, check that `Refresh Menu Data` appears and succeeds in that repository's GitHub Actions tab. A copied folder alone does not activate the workflow until `.github` is committed at the repository root.

## Instagram updates

The current Instagram images and feed data are included. The hourly workflow has two paths:

- In the `davisiantech/davisiantechwebsite` preview repository, it mirrors the public feed and image assets already published by Gary's current site. No Instagram secret is required in the preview.
- In the `garysputtergolf/garyswebsite` production repository, it uses the same Instagram Graph API script and secrets as the current site.

The production script now attempts token renewal on every successful fetch, including when there are no new posts, and keeps the previous feed if a new image cannot be downloaded.

For a different production repository using direct Instagram updates, adapt the workflow's repository condition and add these repository secrets:

- `INSTAGRAMACCESSTOKEN`
- `GH_PAT`

The preview's Instagram feed follows the current site, so its updates depend on the current site's Instagram workflow continuing to run. After moving the redesign to production, verify that `Refresh Instagram Feed` succeeds with the existing repository secrets.

## Production move checklist

1. Copy the contents of this folder, including `.github`, into the production repository root. Preserve the production repository's existing Actions secrets and write permissions.
2. Replace the `davisiantech.com` canonical, social-sharing, sitemap, robots, and `CNAME` settings with the production domain before publishing. Those values intentionally still point to the preview domain here.
3. Verify that both refresh workflows run successfully, and compare the generated menu, announcement, hours, and Instagram feed with the Google Sheet and current Instagram account.
4. Check booking, phone, email, map, navigation, and privacy-policy links on the published domain.

## Local preview

Run a basic static server from the repository root, then open its local URL. Opening `index.html` directly also works for the main content, but a local server is recommended because the Instagram feed is loaded from a JSON file.
