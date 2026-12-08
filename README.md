# Kreative Korner website (React)

React + Vite + React Router. The v2 design with the content from the Kreative Korner blueprint.

## Run it
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # production build into dist/ (Netlify does this for you)

## Pages
Home `/`, About `/about` (Management Team at `/about#team`), Services `/services`,
Create `/create`, Build `/build`, Learn `/learn`, Connect `/connect`, Who We Serve `/who-we-serve`,
Values & Beliefs `/values`, Journal `/blog`, Contact `/contact`. The old `/academy` link goes to Learn.

## Adding your Management Team (About page)
1. Put each photo in `public/team/` (portrait photos work best, any size above 800px tall).
2. Open `src/data/siteData.js`, find `export const team`, and fill in each person:
       { name: "Ada Obi", role: "Founder & Executive Director", photo: "/team/ada-obi.jpg" }
   Add or delete lines to change how many people are shown.

## Adding Partners (Home page, above the footer)
1. Put each logo in `public/partners/` (PNG or SVG with a transparent background).
2. In `src/data/siteData.js`, find `export const partners` and fill in each one:
       { name: "Acme Ltd", logo: "/partners/acme.png", url: "https://acme.com" }

## Other things to replace
Contact email, phone, location and social links (`site` in siteData.js).
Wording for the new pages is in `src/data/pages.js`; wording shared by Home/About/Services is in `src/data/siteData.js`.

## Deploying
Commit and push to GitHub; Netlify rebuilds automatically (netlify.toml is included).
