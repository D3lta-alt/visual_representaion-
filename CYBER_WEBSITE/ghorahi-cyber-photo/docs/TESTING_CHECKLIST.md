# Testing checklist

Tick each line on the live site (and on a real phone) before announcing it.

## Pages and links
- [ ] Home, Services, Contact, FAQ, Privacy, Terms open from the menu and footer
- [ ] A wrong address shows the 404 page, and its buttons work
- [ ] WhatsApp opens WhatsApp with the right number and a ready message
- [ ] Call dials +977-9857832805, Email opens ghorahicyber@gmail.com
- [ ] The map button opens the shop location

## Services and popup
- [ ] All ten services open a popup with the right text
- [ ] Close with the X, with Escape, and by tapping outside
- [ ] The page behind does not scroll while a popup is open, and no scroll bar shows in the popup
- [ ] A link like `/services#labour-permit` opens that service
- [ ] The popup's WhatsApp message names the service

## Language, theme, design
- [ ] English and Nepali both show everywhere, including the calendar numerals
- [ ] The Nepali wording has been read by a Nepali speaker
- [ ] Light and dark mode both look right and the choice is remembered
- [ ] Water hover effect on cards, buttons and menu links; ripple on tap; plain change with "reduce motion" on
- [ ] No sideways scrolling on a small phone

## Calendar
- [ ] The current month and today are correct for Nepal
- [ ] Saturdays are red; a test special date shows red and in the list
- [ ] Next, previous and Today buttons work

## Chat
- [ ] The chat button is on every page and opens and closes (including with Escape)
- [ ] Quick questions and typed questions get sensible answers in English, Nepali and Roman Nepali
- [ ] With the AI off, built-in answers appear
- [ ] A passport-style number is refused
- [ ] After deploying the Worker, `test-chat.mjs` answers look right and the limit works

## Forms and safety
- [ ] No page shows an error in the browser console
- [ ] The security headers are present on the live site
- [ ] HTTPS works and nothing says "not secure"

## Search and sharing
- [ ] Sharing the link on WhatsApp shows the title and image
- [ ] `robots.txt` and `sitemap.xml` open; sitemap submitted to Google Search Console

## Browsers
- [ ] Chrome, Safari, Firefox, and a phone browser (Android and iPhone if possible)
