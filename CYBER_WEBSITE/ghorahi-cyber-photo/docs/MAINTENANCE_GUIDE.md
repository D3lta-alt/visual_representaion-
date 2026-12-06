# Maintenance guide

## Editing JSON files safely
Keep the quotes and commas exactly as they are. Every item in a list needs a comma after it except the last. If the site shows "Could not load site data", a JSON file probably has a typo. Paste the file into any online JSON checker to find it. Edit, upload the site again, and refresh the browser (data files are cached for about five minutes).

## Everyday changes
| I want to... | Do this |
|---|---|
| Change phone, WhatsApp, email, address, hours or map link | Edit `data/business.json`. Also update the same details in the business data block in `index.html` and in the contact paragraph of the Privacy Policy in `data/legal.json` |
| Edit a service, or add one | Edit or copy a block in `data/services.json`. Give a new service a unique `id` and an `order` number. Both languages are needed |
| Change service order | Change the `order` numbers. The home page shows the six lowest |
| Add a closing day | In `data/closed-days.json` add `{ "bs": "2083-08-10", "note": { "en": "...", "ne": "..." } }` to `specialDates` (BS date, note optional) |
| Close a different weekday | Change `weeklyClosed` (0 = Sunday ... 6 = Saturday) |
| Edit the FAQ | `data/faq.json` |
| Edit Privacy or Terms | `data/legal.json` |
| Change menu or button words | `i18n/en.json` and `i18n/ne.json` |
| Change what the chat knows | Nothing. It reads `services.json`, `business.json` and `closed-days.json` (updates within ten minutes) |
| Change how the chat behaves | Edit `ai-proxy/system-prompt.md` and run `npx wrangler deploy` |
| Switch AI provider or model | See `ai-proxy/README.md` |
| Add the logo | Put the file in `assets/images/logo/`. In `assets/js/main.js` replace the `GC` text inside `<span class="mark">` with an `<img>` of the logo. Update the colours in `assets/css/base.css`, the favicon and `og-image.png` |

## Yearly and regular tasks
1. **Extend the calendar.** Once the official BS calendar for a new year is published, add a row to `assets/js/bs-dates.js` with its 12 month lengths, raise `LAST`, and compare the result with two sources. Until then the calendar stops at 2084 BS (about April 2028).
2. **Check the Cloudflare model name** in `ai-proxy/wrangler.toml`. Models are retired from time to time and the chat then falls back to built-in answers.
3. **Review the Privacy Policy and Terms**, and update the "last updated" line.
4. Update `lastmod` dates in `sitemap.xml` after big changes.
5. Rotate AI keys if you ever suspect they leaked (`npx wrangler secret put ...`).

## Troubleshooting
| Problem | Likely cause and fix |
|---|---|
| Blank page or "Could not load site data" | Opened by double-click (use a server), or a JSON typo |
| A service popup does not open | The `id` in the link does not match `services.json` |
| Calendar will not move forward | It has reached the last supported year |
| Chat only gives short built-in answers | `endpoint` is empty, the Worker is down, the daily limit was reached, or the website address is missing from `ALLOWED_ORIGINS` |
| Changes do not appear | Hard refresh. Data is cached about five minutes, assets about a day |
| Icons or fonts look different | Google Fonts could not load. System fonts are used instead |
