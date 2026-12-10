# SI-GA t Technologies website

A responsive React + Vite company website for SI-GA t Technologies.

## Included
- Responsive dark enterprise design
- Mobile navigation
- Services and industries sections
- SI-GA t Hospitality product concept
- Project enquiry form
- SEO title, description and favicon

## Important launch edits
Before publishing:
1. Replace `hello@YOURDOMAIN.com` in `src/App.jsx` with a real business email address in both the contact details and the `mailto:` link.
2. The enquiry form currently opens the visitor's email application. It does not store or send enquiries to a server. Connect a trusted form service or backend before relying on it for leads.
3. Confirm the final company spelling, legal name, domain and trademark availability.
4. Add real company contact details and genuine project screenshots when available.
5. The hotel dashboard shown is a visual concept, not a functioning hotel management product.

## Run locally
Install Node.js and npm on a computer or supported development environment, then:

```bash
npm install
npm run dev
```

For a production build:

```bash
npm run build
```

Vite creates the production website in the `dist` folder.

## Deploy to Netlify
- Push this project to a GitHub repository.
- In Netlify, import the repository.
- Build command: `npm run build`
- Publish directory: `dist`

No custom domain is required initially. Netlify can provide a temporary `netlify.app` address.

## Android / Acode workflow
Acode can edit the files in this project. React + Vite needs Node.js/npm to build and run; Acode alone is an editor, not the React build environment. You can edit on the phone, push to GitHub, and let Netlify build the site using the settings above.
