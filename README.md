# texomasolar.com

Static Astro site.

```sh
npm install
npm run dev      # local preview
npm run build    # type check, then output to dist/
```

- Phone, address, licenses, services and steps: `src/data/site.ts`
- Project photos and captions: `src/data/photos.ts` (image files in `src/assets/photos/`)

## Deploying

Every push to `main` builds the site and deploys it to Cloudflare (Workers static assets, configured in `wrangler.jsonc`) through `.github/workflows/deploy.yml`.

The workflow needs two repository Actions secrets:

- `CLOUDFLARE_API_TOKEN`: an API token made from Cloudflare's "Edit Cloudflare Workers" template
- `CLOUDFLARE_ACCOUNT_ID`: shown on the Workers & Pages overview in the Cloudflare dashboard
