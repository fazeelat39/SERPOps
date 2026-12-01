// Edit this file to set prices, payment links and where the onboarding form sends its data.
// Leave a value empty ("") until you have it; the site shows a sensible fallback.
window.SITE_CONFIG = {
  brand: "SERPOps",
  contactEmail: "hello.rankifygrowth@gmail.com",

  // Prices shown on the packages table for Core and Pro.
  prices: {
    core: { doneForYou: "$997", installYourself: "$497" },
    pro:  { doneForYou: "$1,497", installYourself: "$797" }
  },

  // Checkout links from Gumroad, Lemon Squeezy, Paddle or Polar.
  // After payment, set the checkout's redirect URL to: https://<your-site>/onboarding.html?package=core&delivery=done-for-you
  // While a link is empty, the button opens an email to contactEmail instead.
  checkout: {
    core: { doneForYou: "", installYourself: "" },
    pro:  { doneForYou: "", installYourself: "" }
  },

  // Enterprise is always sold after a call. bookingLink can be a Calendly or Google Calendar booking page.
  enterprise: {
    price: "From $10,000",
    note: "Custom quote after a call; 30-day pilot from $1,500",
    bookingLink: ""
  },

  // Line shown under the packages table.
  carePlan: "Optional SERPOps Care for Core and Pro: $79 per month for updates, fixes and support. Your own tool costs (server, AI, Apify, video) are separate.",

  // Where the onboarding form posts its data (for example an n8n webhook on your server).
  // While empty, the form opens a ready-to-send email to contactEmail instead.
  onboardingEndpoint: ""
};
