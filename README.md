# Kreative Korner website (React)

React + Vite + React Router. The original design and pages (Home, About, Services, Academy,
Journal, Contact) are kept, and new pages from the Kreative Korner blueprint are linked in.

## Run it on your laptop
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # production build into dist/ (Netlify does this for you)

## Pages
Original: Home `/`, About `/about`, Services `/services`, Academy `/academy`,
Journal `/blog` and `/blog/:slug`, Contact `/contact`.
New: Create `/create`, Build `/build`, Learn `/learn`, Connect `/connect`,
Who We Serve `/who-we-serve`, Values & Beliefs `/values`.

## Where things live
- src/pages/*.jsx          original pages (Home, About, Services, Academy, Blog, Contact)
- src/data/pages.js        wording and layout of the NEW pages, plus the link sections shown on Home, Services and About
- src/data/siteData.js     name, contact details, menu (navItems), team, FAQs, posts, testimonials
- src/components/Sections.jsx  how the new pages' sections are drawn
- src/styles.css           all styling

## Replace before presenting
Contact email, phone, location and social links (siteData.js `site`), the "Add Name" team cards,
the testimonials and the stat numbers are placeholders.
The top banner text is in siteData.js (`announcement`).

## Deploying
Commit and push to GitHub; Netlify rebuilds automatically (netlify.toml included).
