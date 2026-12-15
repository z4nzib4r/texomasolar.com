# texomasolar.com

Static Astro site.

```sh
npm install
npm run dev      # local preview
npm run build    # type check, then output to dist/
```

- Phone, address, licenses, services and steps: `src/data/site.ts`
- Project photos and captions: `src/data/photos.ts` (image files in `src/assets/photos/`)
- Contact form: set `PUBLIC_FORM_ENDPOINT` (see `.env.example`). Without it, the form opens the visitor's email app.

## Deploying

Every push to `main` builds and deploys to GitHub Pages. The workflow works out the URL and sub-path itself, so after a custom domain is set in the repo's Pages settings, re-run it and links follow. To connect the contact form in production, add `PUBLIC_FORM_ENDPOINT` as a repository Actions variable.
