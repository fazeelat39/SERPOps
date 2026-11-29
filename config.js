// Edit this file to set prices, payment links and where the onboarding form sends its data.
// Leave a value empty ("") until you have it; the site shows a sensible fallback.
window.SITE_CONFIG = {
  brand: "Rankify Agency Agent",
  contactEmail: "hello.rankifygrowth@gmail.com",

  // Prices shown on the packages table. Example: "$499 setup + $149/month"
  prices: {
    core: { doneForYou: "", installYourself: "" },
    pro:  { doneForYou: "", installYourself: "" }
  },

  // Checkout links from Gumroad, Lemon Squeezy, Paddle or Polar.
  // After payment, set the checkout's redirect URL to: https://<your-site>/onboarding.html?package=core&delivery=done-for-you
  checkout: {
    core: { doneForYou: "", installYourself: "" },
    pro:  { doneForYou: "", installYourself: "" }
  },

  // Where the onboarding form posts its data (for example an n8n webhook on your server).
  // While empty, the form opens a ready-to-send email to contactEmail instead.
  onboardingEndpoint: ""
};
