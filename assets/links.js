/* need-taxi.com affiliate link slots.
 * Paste each APPROVED tracking URL into its slot after signup
 * (Uber/Lyft via Impact, KiwiTaxi via Travelpayouts, GO Airlink via CJ/direct).
 * Empty slot = plain partner homepage fallback (no commission, no breakage).
 * Never invent affiliate IDs. Tracking URLs are public by design. */
window.AFFILIATE_LINKS = {
  uber: "",
  lyft: "",
  kiwitaxi: "",
  travelpayouts: "",
  goairlink: ""
};
window.PARTNER_FALLBACKS = {
  uber: "https://www.uber.com/",
  lyft: "https://www.lyft.com/",
  kiwitaxi: "https://kiwitaxi.com/",
  travelpayouts: "https://www.travelpayouts.com/",
  goairlink: "https://goairlinkshuttle.com/"
};
