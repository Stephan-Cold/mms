/* Shared site settings: edit here once, used by every page. */
window.MMS_CONFIG = {
  // WhatsApp: number in international format, no + or spaces (South Africa = 27, drop the leading 0).
  whatsapp: {
    number: "27613191038",
    message: "Hi Moment Maker Studios, I'd like to book a shoot."   // pre-filled message; set to "" for none
  },
  social: {
    Instagram: "https://www.instagram.com/moment_maker_studios__",
    TikTok: "https://www.tiktok.com/@momentmakerstudios",
    Facebook: "https://www.facebook.com/p/Moment-Maker-Studios-100070628839239"
  }
};

/* Points every WhatsApp link/button (anything with a data-whatsapp attribute) at the number above. */
(function () {
  var c = window.MMS_CONFIG.whatsapp || {};
  var url = "https://wa.me/" + c.number + (c.message ? "?text=" + encodeURIComponent(c.message) : "");
  function apply() {
    var links = document.querySelectorAll("[data-whatsapp]");
    for (var i = 0; i < links.length; i++) {
      links[i].href = url; links[i].target = "_blank"; links[i].rel = "noopener";
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply); else apply();
})();
