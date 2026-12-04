# SERPOps website

A two-page site for selling SERPOps to SEO agencies.

- `index.html`: what the agent does, the Core, Pro and Enterprise packages, and the buy buttons
- `onboarding.html`: the setup form an agency fills in after paying
- `config.js`: the only file you need to edit (prices, payment links, contact email, form endpoint)

## Put it on GitHub Pages

1. Create a GitHub account and a new **public** repository, for example `serpops`.
2. Upload the four files (Add file > Upload files), then Commit.
3. Go to Settings > Pages. Under "Build and deployment", choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and Save.
4. After a minute the site is live at `https://<your-username>.github.io/serpops/`.
5. Optional: add your own domain under Settings > Pages > Custom domain.

## Add prices and payment links

1. Prices live in `config.js` under `plans`. Core and Pro each have a Done-for-you and an Install-yourself price: `once` (paid in full) and `split` (each of 3 monthly payments), plus `care` (the monthly Care price after the 3 included months). Enterprise has `setupFrom` and `careFrom`.
2. In your payment service (Gumroad, Lemon Squeezy, Paddle or Polar) create four products: Core Done-for-you, Core Install-yourself, Pro Done-for-you, Pro Install-yourself. In each, offer "pay once" and "3 payments". Create Care as a separate monthly subscription that starts after 3 months.
3. Set the redirect after payment to the setup form, for example:
   `https://<your-username>.github.io/serpops/onboarding.html?package=pro&delivery=done-for-you`
4. Paste the four checkout links into `checkout` in `config.js`, and a Calendly or Google Calendar booking page into `enterprise.bookingLink`.

Until a link is added, the button opens a ready email in Gmail instead.

## Booking link and demo video

- `bookingLink` in `config.js`: your free Cal.com or Calendly link for 15-minute calls. Every "Book a call" button uses it (hero, Core, Pro, Enterprise). While empty, the buttons open a ready email in Gmail.
- `demoVideo` in `config.js`: a Loom share link (`https://www.loom.com/share/...`) or a YouTube link. The "See it work in 2 minutes" section appears under the top of the page only when this is filled.

## Where the setup form goes

While `onboardingEndpoint` in `config.js` is empty, the form opens the buyer's email app with all their details, addressed to you.

When your n8n runs on a server with a public address, create a workflow that starts with a Webhook node (method POST), paste its production URL into `onboardingEndpoint`, and the form will send the details straight to n8n.
