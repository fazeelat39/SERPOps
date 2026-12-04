// Edit this file to set prices, payment links and where the onboarding form sends its data.
// Leave a value empty ("") until you have it; the site shows a sensible fallback.
window.SITE_CONFIG = {
  brand: "SERPOps",
  contactEmail: "hello.rankifygrowth@gmail.com",

  // Your free Cal.com or Calendly link for 15-minute calls. Used by every "Book a call" button.
  // While empty, those buttons open a ready email in Gmail instead.
  bookingLink: "farzana-allah-ditta-15mzas",

  // A 2-minute demo video: paste a Loom share link (https://www.loom.com/share/...) or a YouTube link.
  // While empty, the demo section stays hidden.
  demoVideo: "",

  // One-time prices in USD. "once" = paid in full; "split" = each of 3 monthly payments.
  // "care" = monthly Care price after the 3 included months (updates, API fixes, support).
  plans: {
    core: {
      doneForYou:     { once: 997, split: 333 },
      installYourself:{ once: 497, split: 166 },
      care: 79
    },
    pro: {
      doneForYou:     { once: 1497, split: 499 },
      installYourself:{ once: 797,  split: 266 },
      care: 129
    },
    enterprise: { setupFrom: 4997, careFrom: 499 }
  },

  // Checkout links from Gumroad, Lemon Squeezy, Paddle or Polar: one product per plan and setup type.
  // Inside each product, offer "pay once" and "3 payments" as two options.
  // After payment, set the checkout's redirect URL to:
  //   https://<your-site>/onboarding.html?package=core&delivery=done-for-you   (or install-yourself)
  // While a link is empty, the button opens a ready email in Gmail instead.
  checkout: {
    core: { doneForYou: "", installYourself: "" },
    pro:  { doneForYou: "", installYourself: "" }
  },

  // Optional: a different booking page just for Enterprise calls. Leave empty to use bookingLink above.
  enterprise: { bookingLink: "" },

  // Line shown under the cards.
  costNote: "Prices are for SERPOps itself. Your own tools are paid directly by you: server and n8n, your AI provider, Apify for leads and, for Pro, video rendering.",

  // Where the onboarding form posts its data (for example an n8n webhook on your server).
  // While empty, the form opens a ready-to-send email to contactEmail instead.
  onboardingEndpoint: ""
};
