/* Sample card: no back office. Quiz answers are not saved anywhere; the quiz still
   builds the WhatsApp message with the results. */
window.CB_CONFIG = { slug: "sample", owners: [] };
window.cbRpc = function () { return Promise.resolve({ ok: true }); };
