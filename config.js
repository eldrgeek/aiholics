// Edit these lines, then redeploy. Leave a value empty and the site keeps its "opening soon" behavior.

// Tips ("Enable Mike" button in rooms.html): a Stripe Payment Link with "Let customers choose
// what to pay" turned on. Settings are in swag/LAUNCH.md. Call it a tip, never a donation:
// Stripe only allows donations for a charitable purpose, and this isn't one.
window.AIA_DONATE_URL = "https://buy.stripe.com/14AdR9cPGaOE1IgbhDdZ601";
// The $5 relapse fine on the front page: a separate Stripe Payment Link with a fixed $5 price, also
// worded as a tip (the tip link above can't be opened at a set amount).
window.AIA_FINE_URL = "https://buy.stripe.com/7sYbJ1eXO8GwgDa3PbdZ602";
window.AIA_RAISED = 0;        // dollars tipped so far, for the Million Dollar Day thermometer

// Swag shop (shop.html). AIA_SHOP_URL is the store's home page; setting it opens the shop.
// Each product listed in AIA_SHOP_LINKS gets a "Buy" button to its store page. Products not
// listed keep "Notify me" and the waitlist. Keys are the product names exactly as on shop.html.
window.AIA_SHOP_URL = "https://aiholics-ainonymous-shop.fourthwall.com";
window.AIA_SHOP_LINKS = {
  "\"I'm an AIdict\" tee, white": "https://aiholics-ainonymous-shop.fourthwall.com/products/im-an-aidict-tee-white",
  "\"I'm an AIdict\" tee, navy": "https://aiholics-ainonymous-shop.fourthwall.com/products/im-an-aidict-tee-navy",
  "Sober Since 00:00:00 hoodie": "https://aiholics-ainonymous-shop.fourthwall.com/products/sober-since-00-00-00-hoodie",
  "Decals of Faith sticker pack": "https://aiholics-ainonymous-shop.fourthwall.com/products/decals-of-faith-sticker-pack",
};
// The shirt offered on the front page after a relapse or a finish. It shows once this product
// has a link above.
window.AIA_OFFER = "\"I'm an AIdict\" tee, white";

// Visitor counter: a GoatCounter site code ("aiholics" for aiholics.goatcounter.com). It sets no
// cookies. Empty means no counting. Only the page path and the event names below are sent, never
// the link's hash, because dares and invitations live there.
window.AIA_COUNTER = "";

// The site is served by GitHub Pages, which has no forms, so they post to Netlify, where they are registered.
// Forms (stories, waitlist, email list) submit only on the real site; previews show a toast instead.
window.AIA_LIVE = /(^|\.)aiholics\.org$|(^|\.)aicoholics\.org$|(^|\.)ainonymous\.netlify\.app$|^aiholics\.pages\.mike-wolf\.com$/.test(location.hostname);

window.goatcounter = {path: location.pathname};
if (window.AIA_COUNTER && window.AIA_LIVE) {
  const s = document.createElement("script");
  s.async = true; s.src = "https://gc.zgo.at/count.js";
  s.dataset.goatcounter = "https://" + window.AIA_COUNTER + ".goatcounter.com/count";
  // A finished challenge is noticed while the page is still loading, so hold counts until this is ready.
  s.onload = () => { window.aiaReady = true; aiaHeld.splice(0).forEach(aiaCount); };
  document.head.appendChild(s);
}
// Count something a visitor did: start, relapse, finish, dare, email, buy, tip, fine, badge, aiwtf.
window.aiaHeld = [];
window.aiaCount = name => {
  if (!window.aiaReady) return void aiaHeld.push(name);
  try { window.goatcounter.count({path: name, title: name, event: true}); } catch (e) {}
};
