# Ghorahi Cyber and Photo website

A fast, bilingual (English and Nepali) website for Ghorahi Cyber and Photo, Shahid Gate, Ghorahi. It shows the shop's ten services, hours, a closing-days calendar, an FAQ and an AI chat assistant. It is plain HTML, CSS and JavaScript with **no database**. All content you edit lives in the `data/` and `i18n/` folders.

## Run it on your computer
The pages read their data files, so they must be opened through a small web server. Double-clicking `index.html` will not work.
1. Open a terminal in this folder.
2. Run `python3 -m http.server 8000` (or use the VS Code "Live Server" extension).
3. Open http://localhost:8000 in your browser.

## What is where
| Folder or file | What it is |
|---|---|
| `index.html`, `services.html`, `contact.html`, `faq.html`, `privacy.html`, `terms.html`, `404.html` | The pages |
| `data/` | Your content: `business.json`, `services.json`, `closed-days.json`, `faq.json`, `legal.json`, `chat.json` |
| `i18n/` | Menu, button and heading words in English (`en.json`) and Nepali (`ne.json`) |
| `assets/css`, `assets/js` | Design and behaviour |
| `assets/images` | Favicon, share image, and a `logo/` folder for your logo |
| `ai-proxy/` | The chat server function (deployed separately, see its README) |
| `_headers`, `robots.txt`, `sitemap.xml` | Security rules and search engine files |
| `docs/` | All the guides listed below |

## Guides
- `docs/PROJECT_REQUIREMENTS.md` what the site must do and every decision made
- `docs/WEBSITE_STRUCTURE.md` pages and folders
- `docs/FEATURES.md` features and future ideas
- `docs/DESIGN_GUIDELINES.md` colours, fonts, components
- `docs/TECHNICAL_DOCUMENTATION.md` how it works inside
- `docs/DEPLOYMENT_GUIDE.md` putting it online with Cloudflare
- `docs/MAINTENANCE_GUIDE.md` everyday changes and yearly tasks
- `docs/TESTING_CHECKLIST.md` what to check before and after launch

## Status and honest limits
- Tested in desktop Chrome (headless): pages, popups, calendar, chat fallback, language switch, accessibility checker, and screen widths from 320 to 1280 pixels.
- **Not yet tested:** Safari, Firefox, a real phone, and the chat with a real AI (no AI account was available during the build).
- The closing-days calendar works for **2078 to 2084 BS**. It must be extended once the official calendar for later years is published.
- The Nepali wording of the hero text, menu, chat and legal pages was written by the developer assistant and should be checked by a Nepali reader.
- Privacy Policy and Terms are drafts and must be confirmed by the shop owner. They are not legal advice.
- The logo, favicon and share image are placeholders until the real logo is added.
