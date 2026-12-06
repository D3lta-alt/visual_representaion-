# Project requirements

## Purpose
A professional website for **Ghorahi Cyber and Photo** that tells clients and employers what the shop does, what documents each service needs, how long it takes, when the shop is open, and how to reach it. The shop prepares documents and fills online forms for customers.

## Audience
Clients and employers, mostly in and around Ghorahi, using phones more than computers.

## Decisions made
- **Technology:** plain HTML, CSS, JavaScript. No traditional database.
- **Languages:** English and Nepali with a switch. The shop owner supplied the text for both for all ten services.
- **Design:** "Trusted Office" (navy and gold), chosen from seven options. Light and dark mode. Screen-flexible.
- **Contact:** WhatsApp, phone call and email shown as equal choices. The customer decides.
- **Services:** ten, each opens in a popup with full details and contact buttons. Each has its own link, for example `#labour-permit`.
- **Calendar:** Nepali (BS) calendar, English dates small, Saturday closed, closing days editable in a data file. No tithi and no festival marks.
- **Hover effect:** a water-fill animation on cards, buttons and menu links. Touch screens get a ripple. Reduced-motion users get a plain colour change.
- **AI chat:** real AI through a small Cloudflare Worker, switchable between Cloudflare, Gemini and Claude, starting free on Cloudflare. It must understand English, Nepali and Roman Nepali. Built-in answers take over when the AI is unavailable.
- **Hosting:** Cloudflare Pages (recommended and chosen by the developer assistant at the owner's request).
- **Domain:** ghorahicyber.com, to be registered by the owner.

## Business facts
- Phone and WhatsApp: +977-9857832805. Email: ghorahicyber@gmail.com.
- Address: Shahid Gate, Ghorahi. Hours: 8:30 am to 7:00 pm. Closed Saturdays.

## Rules followed
No unfinished buttons, no secret keys in the website, no invented services or prices, user data kept out of the site, accessible and keyboard friendly, and existing features kept working with each change.

## Still needed from the owner
The logo, a check of all Nepali wording, confirmation of the Privacy Policy and Terms, the registered domain, and a Cloudflare account.
