# Elpida (ελπίδα)

*Hope, one gentle step at a time.* Elpida is Greek for hope.

A gentle help-and-resources site for people affected by eating disorders. Real sky photographs
crossfade from midnight to morning as you scroll.

Plain HTML, CSS and JavaScript — no build step. Open `index.html` or host it with GitHub Pages.

- `index.html` — page content
- `style.css` — design
- `script.js` — photo loading, scroll animation (GSAP + ScrollTrigger from cdnjs), breathing, helplines, notes
- `shared/helplines.js` — helpline numbers, quick exit and calm mode
- `shared/resources.js` — communities, books, podcasts, research and the nourishment data
- `shared/sound.js` — every sound effect and the calm music, generated live with the Web Audio API (no audio files)
- `shared/config.js` — **your settings**: the email sign-up form address, your PayPal.me name and an optional UPI ID. Empty values show "opening soon".
- `images/logos/` — twelve-step logos (from each fellowship's site) and podcast covers (from Spotify)
- `videos/` — ocean footage for "Ride the wave", from Mixkit (free licence, no attribution required)

## Privacy

Nothing loads from another server when someone visits: fonts (`fonts/`), scripts (`vendor/`), photos (`images/photos/`,
originally from Unsplash), book covers and videos are all stored here, and a Content-Security-Policy in `index.html`
tells browsers to block anything else. The only exceptions — YouTube thumbnails, and analytics if you ever add some in
`shared/config.js` — load only after a visitor agrees in the privacy card (`shared/consent.js`).
Email sign-up is for over-18s only. The policy is `privacy.html`; fill in `contactEmail` and `emailProvider` in config.

The page waits behind a loading screen until every photo is downloaded and decoded
(8 seconds maximum, with a skip link). Photos are free-licence images from Unsplash,
loaded from images.unsplash.com.

Re-check the helpline numbers in `shared/helplines.js` every few months.
