# Rank Large

Next.js App Router, TypeScript, CSS Modules and browser-native motion. Use `npm run dev` for local development, `npm run typecheck` and `npm run build` for checks, and `npm start` to serve a local production build.

## Editing the portfolio

Keep the six positions in [src/data/projects.ts](src/data/projects.ts). The first one opens the sequence. Each project has a title and a list of views. An empty list deliberately renders a placeholder with no destination. To fill it, set the title and add a view with a name, a local image filename and a verified HTTPS link. The preview reads images from [public/work](public/work). Use 16:10 screenshots. Multiple views on one project automatically get a switcher and a matching View Project link.

These are local WebP captures of the supplied sites at 1680 × 1050. There is no implied client affiliation.

- [Solstice Villa](https://solstice-villa-walkthrough.vercel.app/) opens on the exterior after the walkthrough loads.
- [Sarkar](https://sarkar-ivory.vercel.app/) shows the collection page.
- Rouge has [Menu](https://luxury-restaurant-template-peach.vercel.app/menu) and [Gallery](https://luxury-restaurant-template-peach.vercel.app/gallery) views.
- [Virat Kohli](https://virat-kohli-portfolio-two.vercel.app/) shows the opening portrait.

[WorkShowcase](src/components/WorkShowcase.tsx) maps native scroll to the focal view, a nine-cell mosaic, a spatial carousel through the four populated positions, and a final focus. The controls also reach the two reserved positions. Short viewports and reduced motion use static layouts.

## n8n workflow

[Rank Large | Enquiry triage](workflows/enquiry-triage.json) is an importable copy of the workflow saved in the local [n8n editor](http://localhost:5678/workflow/RankLargeTriage1). The saved workflow is unpublished. It needs no third-party credentials. Use **Run example** in the editor for the built-in sample batch. **Receive enquiries** accepts items from a parent workflow with a message, optional target and optional contactId for deduplication. An entirely empty input invokes the example batch. The workflow prepares a review queue without sending messages.

The [interactive example](src/components/WorkflowExample.tsx) uses [selected output fields](src/data/triage-run.json) from a successful Docker n8n execution. Six sample inputs yielded five distinct drafts, three ready for scoping and two needing more information. The site does not reach into Docker or expose an n8n webhook. When replacing the snapshot, retain only the sample count and the displayed fields. Never copy raw execution logs or credentials into the site.

## Site settings

Edit [src/data/site.ts](src/data/site.ts) for navigation, services, FAQ, tool examples and booking. The tool selector uses the first four examples. The continuous strip uses all of them.

The demo in [src/data/enquiry.ts](src/data/enquiry.ts) uses local keyword rules to sort enquiries and prepare four outputs. It can create a downloadable CSV, a Slack message, a task brief and a reply draft. No account connection, storage or external message delivery is involved. Keep the output keys aligned with the tool names.

The booking section uses Kairvin Kukkar’s [30-minute event](https://cal.com/kairvinkukkar/30min) with a direct link as a fallback. The URL also appears in the automation’s reply draft. Only replace `SITE_CONFIG.booking.verifiedCalUrl` with a verified Cal.com HTTPS event URL. Clearing it will restore the scheduling fallback.

The light header and footer use the existing dark lettering variant of the supplied root wordmark. The mountain scene plays [the local video](public/media/ridge.mp4) with a still fallback. The player pauses when hidden or offscreen. Reduced motion skips loading the video. The supplied fjord and dune videos play once with a replay control. Only the selected video loads. See [artwork notes](ARTWORK.md). The booking panoramas are separate procedural mosaics.

The earlier static build remains archived under `_static-v1/`.
