# RED Beauty Studio — Client Demo

A premium, responsive, multi-page React website concept for RED Beauty Studio & Salon by Afroza Parveen.

## Included pages
- Home
- Our story
- Services (interactive expandable service categories)
- Bridal studio
- Gallery (click-to-open lightbox)
- Locations
- Book an appointment (front-end demo form)
- Contact
- 404 page

## Run locally
1. Install Node.js (LTS recommended).
2. Extract this ZIP.
3. Open the extracted project folder in VS Code.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL shown by Vite.

## Build
```bash
npm run build
npm run preview
```

## Deploy on Render
1. Upload the extracted project contents to a GitHub repository (upload the contents, not the ZIP file itself).
2. In Render, choose **New + → Static Site** and connect the repository.
3. Build command: `npm install && npm run build`
4. Publish directory: `dist`
5. Deploy.

`public/_redirects` is included for client-side routes on static hosting.

## Important demo notes — verify before client handoff
- The supplied RED logo is included at `public/images/red-logo.jpg`.
- Photography is loaded from Unsplash image URLs; an internet connection is needed to display those photos. Replace with approved salon photography before production.
- Some branch addresses, phone numbers, opening hours and email details are placeholders because verified current details were not supplied in the project brief. Confirm every detail with RED before presenting as factual.
- Appointment form is a front-end demonstration only. It does not send, store, or confirm bookings. Connect an approved booking backend, email service, CRM or WhatsApp workflow for production.
- Social links currently point to generic platform destinations; replace with RED's verified official profile URLs.
- The site uses a visual direction inspired by the supplied logo: bright red, warm ivory, muted neutrals and editorial serif typography.

## Tech
React 18 · Vite · React Router · Framer Motion · Lucide React


## RED Edition upgrade
- Added the interactive **The RED Edit** beauty discovery experience on the homepage.
- Added animated ambient gradient surfaces and soft floating light effects.
- Added refined hover details and responsive layouts for the new interactive section.
- The discovery choices preselect a suggested service in the demo appointment form.

This remains a frontend presentation demo. Confirm all branch details, contact information, service names, prices and policies with the business before launch. The appointment form does not send or store submissions.
