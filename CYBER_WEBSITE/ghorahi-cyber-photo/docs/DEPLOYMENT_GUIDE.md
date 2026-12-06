# Deployment guide (Cloudflare)

Menu names in Cloudflare can change a little. If a step looks different, look for the same idea.

## 1. Before you start
- Fill in or check every file in `data/` (phone, email, hours, services, closing days).
- Read the Privacy Policy and Terms, and have the Nepali text checked.
- Add the logo if you have it (see the maintenance guide).
- Make a free Cloudflare account.

## 2. Domain
Register `ghorahicyber.com` with Cloudflare or any other registrar (if you use another one, point its name servers to Cloudflare). Availability and payment options from Nepal are not verified, so check this first.

## 3. Put the website online
**Option A, easiest (upload):** In Cloudflare go to Workers & Pages, create a Pages project, choose Direct Upload, name it, and upload the whole `ghorahi-cyber-photo` folder (the folder contents must include `index.html` and `_headers` at the top level).
**Option B (automatic updates):** put the folder in a GitHub repository and connect it to Pages. Use no build command and `/` as the output folder. Every change you push goes live.
Then open the project, choose Custom domains, and add `ghorahicyber.com` and `www.ghorahicyber.com`. Cloudflare sets the DNS and HTTPS automatically.

## 4. Turn on the AI chat
Follow `ai-proxy/README.md`:
1. `npx wrangler login`, check `wrangler.toml` (`SITE_URL`, `ALLOWED_ORIGINS`, model name), create the `LIMITS` store, then `npx wrangler deploy`.
2. Copy the Worker address into `data/chat.json` as `"endpoint"` and upload the site again.
3. Run `node ai-proxy/test-chat.mjs <worker-address>` and read the answers, especially the Roman Nepali ones.
4. To try Gemini or Claude, set the secret and `PROVIDER` as described there, deploy again and re-run the test.
The site works without this step; the chat just uses its built-in answers.

## 5. After going live, check
- `https://ghorahicyber.com` loads over HTTPS and `www` redirects as you expect.
- Every page, every popup, the language switch, dark mode, the calendar and the chat.
- On a real phone and in at least Chrome and Safari.
- The security headers (an online header checker will show them).
- `https://ghorahicyber.com/robots.txt` and `/sitemap.xml` open.
Then add the site in **Google Search Console** and submit the sitemap. Create a **Google Business Profile** for the shop.

## 6. Going back
Cloudflare Pages keeps earlier deployments. If a change breaks something, redeploy the previous one from the project's deployments list.

## 7. Costs
Pages and the Worker's free allowances are meant to cover a small site. The free AI allowance resets daily. Gemini and Claude options are described in the AI proxy README. Prices and limits change, so check Cloudflare's current plan page.
