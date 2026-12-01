# SERPOps website

A two-page site for selling SERPOps to SEO agencies.

- `index.html`: what the agent does, the Core and Pro packages, and the buy buttons
- `onboarding.html`: the setup form an agency fills in after paying
- `config.js`: the only file you need to edit (prices, payment links, contact email, form endpoint)

## Put it on GitHub Pages

1. Create a GitHub account and a new **public** repository, for example `serpops`.
2. Upload the four files (Add file > Upload files), then Commit.
3. Go to Settings > Pages. Under "Build and deployment", choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and Save.
4. After a minute the site is live at `https://<your-username>.github.io/serpops/`.
5. Optional: add your own domain under Settings > Pages > Custom domain.

## Add prices and payment links

1. Create four products in your payment service (Gumroad, Lemon Squeezy, Paddle or Polar): Core set up for you, Core install yourself, Pro set up for you, Pro install yourself.
2. In each product, set the redirect after payment to the setup form, for example:
   `https://<your-username>.github.io/serpops/onboarding.html?package=pro&delivery=done-for-you`
   (use `package=core` or `pro`, and `delivery=done-for-you` or `install-yourself`).
3. Paste the prices and checkout links into `config.js`, then upload it again. Enterprise has no checkout: put a booking page (Calendly or Google Calendar) in `enterprise.bookingLink`.

Until a link is added, the buy button opens an email to you instead.

## Where the setup form goes

While `onboardingEndpoint` in `config.js` is empty, the form opens the buyer's email app with all their details, addressed to you.

When your n8n runs on a server with a public address, create a workflow that starts with a Webhook node (method POST), paste its production URL into `onboardingEndpoint`, and the form will send the details straight to n8n.
