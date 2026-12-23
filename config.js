// Edit these lines, then redeploy. Leave a value empty and the site keeps its "opening soon" behavior.

// Donations ("Enable Mike" button on the home page): a Stripe Payment Link with
// "Let customers choose what to pay" turned on. Any payment URL works (Ko-fi, Fourthwall tips).
window.AIA_DONATE_URL = "";
window.AIA_RAISED = 0;        // dollars raised so far, for the Million Dollar Day thermometer

// Swag shop (shop.html). AIA_SHOP_URL is the store's home page; setting it opens the shop.
// Each product listed in AIA_SHOP_LINKS gets a "Buy" button to its store page. Products not
// listed keep "Notify me" and the waitlist. Keys are the product names exactly as on shop.html.
window.AIA_SHOP_URL = "";
window.AIA_SHOP_LINKS = {
  // "\"I'm an AIdict\" tee, white": "https://aiholics-shop.fourthwall.com/products/...",
};
// Last day to promise US delivery by Christmas (Fourthwall's holiday guidance, Dec 2026).
window.AIA_XMAS_CUTOFF = "2026-12-09";

// The site is served by GitHub Pages, which has no forms, so they post to Netlify, where they are registered.
// Forms (stories, waitlist, email list) submit only on the real site; previews show a toast instead.
window.AIA_LIVE = /(^|\.)aiholics\.org$|(^|\.)aicoholics\.org$|(^|\.)ainonymous\.netlify\.app$|^aiholics\.pages\.mike-wolf\.com$/.test(location.hostname);
