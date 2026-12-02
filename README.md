# latchan-ch.github.io

Personal academic website of Latchan Chhetri. Plain HTML, CSS and JavaScript, so there is no build step.

## Files

```
index.html              home page (name, tagline, short bio, links)
research.html           four research pillars
publications.html       paper list (from data.js), filter by type
cv.html                 experience, education, honors, reviewing + CV download
evineura.html           the lab
contact.html            email and profiles
assets/js/data.js       ← papers, experience, honors, service, education, CV link
assets/js/main.js       renders data.js, filters, theme toggle, scroll effects
assets/js/hero.js       home page canvas animation
assets/js/buddy.js      home page pixel mascot
assets/css/style.css    all styles (dark theme first, light theme below it)
assets/img/             favicon, social share image (og-image.png), apple icon
404.html, robots.txt, sitemap.xml, site.webmanifest, .nojekyll
```

Every page has the same menu and footer written into it. If you rename or add a page, update the menu in all six HTML files and add the page to `sitemap.xml`.

## Put it online (GitHub Pages)

1. On GitHub, create a **public** repository named exactly `latchan-ch.github.io` (it has to match your username, Latchan-Ch, in lower case).
2. Upload everything in this folder to the root of the repo, including the hidden `.nojekyll` file. Either:
   - drag the files into the repo page (**Add file → Upload files**), or
   - from a terminal:
     ```bash
     cd latchan-ch.github.io
     git init && git add . && git commit -m "Launch site"
     git branch -M main
     git remote add origin https://github.com/Latchan-Ch/latchan-ch.github.io.git
     git push -u origin main
     ```
3. In the repo, go to **Settings → Pages**, set **Source** to *Deploy from a branch*, branch `main`, folder `/ (root)`, then save.
4. After a minute or two the site is live at https://latchan-ch.github.io/

## Preview locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Common edits

- **Add a paper:** open `assets/js/data.js`, copy one block in `publications`, paste it at the top of the list for its type, and edit it. Change `lastUpdated` too.
- **New CV:** upload the new PDF to the same Google Drive file (in Drive: right-click → File information → Manage versions → Upload new version). The link stays the same, so nothing on the site changes. The file must stay shared as "Anyone with the link".
- **Colours:** change the variables at the top of `style.css` (`:root` for dark, `[data-theme="light"]` for light).

## SEO checklist after launch

1. Open [Google Search Console](https://search.google.com/search-console), add the property `https://latchan-ch.github.io/`, and verify it with the HTML-tag method (paste the `<meta name="google-site-verification" ...>` tag into the `<head>` of `index.html`).
2. In Search Console, submit `https://latchan-ch.github.io/sitemap.xml`.
3. Add the site URL to your Google Scholar profile ("Homepage"), ORCID ("Websites & social links"), GitHub profile, and LinkedIn. Links from those profiles are the strongest signal Google gets that this site is you.
4. Test the share card at https://www.opengraph.xyz/ and the structured data at https://search.google.com/test/rich-results

## When you buy a custom domain

1. Add a file named `CNAME` (no extension) to the repo root containing only your domain, e.g. `latchanchhetri.com`.
2. At your domain registrar, add DNS records for GitHub Pages: four `A` records for the apex domain pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`, and a `CNAME` record for `www` pointing to `latchan-ch.github.io`.
3. In **Settings → Pages**, enter the domain and turn on **Enforce HTTPS** once it is available.
4. Find and replace `https://latchan-ch.github.io/` with your new address in all six page `.html` files (canonical, Open Graph, Twitter and JSON-LD tags), `assets/js/main.js` (one `@id`), `robots.txt` and `sitemap.xml`. Then add the new domain as a property in Search Console.
