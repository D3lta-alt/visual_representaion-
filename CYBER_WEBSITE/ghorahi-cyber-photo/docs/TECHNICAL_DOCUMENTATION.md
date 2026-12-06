# Technical documentation

## Architecture
A static site: HTML pages, CSS, and JavaScript modules that read JSON files and draw the content in the browser. There is no database and no build step. The only server code is the optional chat Worker in `ai-proxy/`.

## How a page loads
Each page has a header placeholder, its own content, a footer placeholder and one script, `assets/js/main.js`. That script:
1. restores the saved theme, loads the chosen language file from `i18n/`;
2. fetches `data/business.json`, `services.json`, `closed-days.json`, `chat.json`, plus `faq.json` or `legal.json` when the page needs them;
3. draws the header and footer, creates the chat, then fills the page (services, contact, calendar, FAQ or legal text);
4. listens for clicks on service cards, taps (water ripple), and address `#` changes (service links).
Switching language reloads the strings and redraws the page without a refresh.

## Modules (`assets/js/`)
| File | Job |
|---|---|
| `main.js` | Starts everything, header/footer, events |
| `i18n.js` | Language choice, translation lookup, text escaping |
| `theme.js` | Light and dark mode |
| `services.js` | Service cards |
| `popup.js` | Service popup, keyboard handling, page scroll lock, `#service-id` links |
| `contact.js` | WhatsApp, call and email links; the Contact page choices |
| `calendar.js` | The closing-days calendar |
| `bs-dates.js` | Nepali (BS) and English (AD) date conversion table |
| `pages.js` | FAQ and legal pages |
| `chat.js` | Chat window, built-in answers, calls the proxy |

## Dates
`bs-dates.js` stores the number of days in each BS month for **2078 to 2084**, with 1 Baisakh 2078 = 14 April 2021 as the starting point. The table was checked against two independent date libraries for every day in that range, and against the shop's reference calendar. Later years were left out because the two libraries disagree about them. "Today" uses Nepal time.

## Storage in the browser, and its limits
The site saves only two things in `localStorage`: `lang` and `theme`. Limits to remember: it lives on one device and one browser only; it is not shared between devices; visitors or browsers can clear it at any time; it is readable by any script on the page; and it is not suitable for anything private. That is why nothing sensitive, no keys and no customer data is stored there. Chat messages are kept only in memory and vanish when the page closes.

## Content safety
All text from data files is escaped before it is inserted into a page, and the chat shows messages as plain text. The data files are trusted content that the owner controls.

## Security headers (`_headers`)
Works on Cloudflare Pages and Netlify (not GitHub Pages). It sets a content security policy (scripts only from the site itself, styles and fonts only from the site and Google Fonts, no framing, no plugins, requests only to the site and `*.workers.dev`), no content sniffing, a strict referrer policy, a restrictive permissions policy and HTTPS-only. It also sets cache times: assets one day, data files five minutes. If the chat Worker moves to your own domain, update `connect-src`.

## SEO
Unique titles and descriptions, canonical links without `.html` (Cloudflare serves `/services` for `services.html`), Open Graph and Twitter tags, business data for Google in `index.html`, `sitemap.xml` and `robots.txt`. The phone, email and hours also appear in the home page business data, so update them there too.

## Chat
**Browser side (`chat.js`):** sends the last six messages to the endpoint in `data/chat.json`. If the endpoint is empty, it fails, times out (20 seconds) or hits a limit, it answers from the site's own data using keyword rules in English, Nepali and Roman Nepali. A message that looks like a passport or ID number is blocked before sending.
**Worker side (`ai-proxy/worker.js`):** accepts only POST requests from the allowed website address; limits message size and count; builds the shop knowledge from the website's own data files (cached ten minutes); calls the chosen provider (`cloudflare`, `gemini` or `claude`); trims the reply; and applies daily limits per visitor (hashed) and overall when the optional `LIMITS` store is set up. API keys live only as Worker secrets. `system-prompt.md` sets the rules: reply in the customer's language, only talk about the shop, never guess prices, never ask for ID numbers.
The shop knowledge sent with every question is about 11,000 characters (roughly 3,000 tokens, an estimate), which is why a prompt cache or a smaller prompt can lower cost if the paid options are used.

## Known limits
No tests on Safari, Firefox or real phones; the real AI replies and Nepali quality are untested; the calendar covers 2078 to 2084 BS; the Cloudflare model name can be retired and must be checked at deployment; Google Fonts is an outside dependency.
