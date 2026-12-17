// Settings you fill in yourself. Leave a value empty and that feature politely says "coming soon".
window.BLOOM_CONFIG = {
  // Email check-ins: the "action" address of a sign-up form from your email service,
  // e.g. "https://buttondown.com/api/emails/embed-subscribe/YOURNAME" or "https://formspree.io/f/abcdwxyz".
  emailFormAction: "",
  // When you fill it in, also add that service's address to "form-action" in the
  // Content-Security-Policy line near the top of index.html, e.g. form-action 'self' https://buttondown.com;

  // Donations through PayPal. Fill in ONE of these — never your email address, which would be public here.
  // Both only send donors to PayPal's own secure page; neither gives anyone access to your account.
  //   paypalMe: your PayPal.me name, the part after paypal.me/ (e.g. "elpidahope").
  //   paypalDonateButtonId: the ID PayPal gives you when you create a Donate button (e.g. "ABC123XYZ").
  paypalMe: "", // paused 17 Dec 2026: the personal PayPal.me showed the owner's real name. Add a Ko-fi or PayPal Business link instead.
  paypalDonateButtonId: "",

  // Optional, for India: your UPI ID (e.g. "name@okaxis") and the name people will see in their UPI app.
  upiId: "",
  upiName: "Elpida",

  // How people reach you about their data, donations or anything else. Shown in the privacy policy.
  contactEmail: "elpida.wellness@gmail.com",

  // The email service you use for check-ins (shown in the privacy policy), e.g. "Buttondown".
  emailProvider: "",

  // Analytics: leave empty. If you ever add some, use a privacy-friendly service, put its script address here,
  // and add its domain to the Content-Security-Policy line in index.html. It only loads after a visitor agrees.
  analyticsSrc: "",
};
