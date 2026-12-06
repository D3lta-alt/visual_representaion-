# Website structure

## Pages
| Page | Address | Contents |
|---|---|---|
| Home | `/` | Hero with WhatsApp, Call and Email buttons; first six services; opening hours |
| Services | `/services` | All ten services as cards. Clicking one opens a popup |
| Contact | `/contact` | Three contact choices, address, hours, closed days, map button, closing-days calendar |
| FAQ | `/faq` | Ten questions that open and close |
| Privacy | `/privacy` | Privacy Policy |
| Terms | `/terms` | Terms and Conditions |
| 404 | any wrong address | Friendly "page not found" with links home |

Every page has the same header (logo box, menu, dark-mode button, language switch), the same footer (phone, email, legal links) and the chat button.

## Folders
```
ghorahi-cyber-photo/
  index.html services.html contact.html faq.html privacy.html terms.html 404.html
  robots.txt  sitemap.xml  _headers  README.md
  data/        business.json services.json closed-days.json faq.json legal.json chat.json
  i18n/        en.json ne.json
  assets/
    css/       base.css layout.css components.css
    js/        main.js i18n.js theme.js services.js popup.js contact.js
               calendar.js bs-dates.js pages.js chat.js
    images/    og-image.png  icons/ (favicon.svg, apple-touch-icon.png)  logo/ (empty)
  ai-proxy/    worker.js wrangler.toml system-prompt.md test-chat.mjs README.md
  docs/        these guides
```
`pages.js` (FAQ and legal rendering) was added to the original plan, and so was `docs/TESTING_CHECKLIST.md`.
