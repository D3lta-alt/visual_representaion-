# Chat proxy (Cloudflare Worker)

This small server function lets the website's chat talk to an AI without putting any secret key in the website.
It reads your services, hours and closing days from the website's own `data/` files, so when you edit
`services.json` the chat knows within about 10 minutes.

## Deploy
1. Make a free Cloudflare account and install Node.js.
2. In this folder run: `npx wrangler login`
3. Open `wrangler.toml` and check `SITE_URL` and `ALLOWED_ORIGINS` (your real domain).
4. Recommended daily limits: `npx wrangler kv namespace create LIMITS`, paste the id into `wrangler.toml` and remove the `#` signs.
5. Run: `npx wrangler deploy`. It prints a URL like `https://ghorahi-chat.<name>.workers.dev`.
6. Put that URL in `data/chat.json` as `"endpoint"`, then redeploy the website.

## Choose the AI (`PROVIDER` in wrangler.toml)
- `cloudflare` (default): free daily allowance, no key. Set `CF_MODEL` to a current model from the Cloudflare catalog.
- `gemini`: run `npx wrangler secret put GEMINI_API_KEY`, set `PROVIDER = "gemini"` (and `GEMINI_MODEL` if you want).
- `claude`: run `npx wrangler secret put ANTHROPIC_API_KEY`, set `PROVIDER = "claude"` (default model `claude-haiku-5-5`).
After changing the provider run `npx wrangler deploy` again.

## Compare the AIs
`node test-chat.mjs <worker-url>` sends 20 English, Nepali and Roman Nepali questions and prints the answers. Run it for each provider and keep the best.

## Safety built in
Only your domain can call it, messages are capped at 500 characters, replies at 1,200, and daily limits stop abuse.
If the AI fails or the limit is reached, the website shows built-in answers instead. Nothing is stored except a daily counter per visitor, kept as a short hash.
