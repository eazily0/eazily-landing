// Copy this file to `assets/config.js` and fill in your real values before
// uploading the site. `assets/config.js` is git-ignored so keys never land in
// the repository. The Supabase publishable key is browser-safe; row security
// still limits what anonymous visitors can do (insert into the waitlist only).
window.EAZILY_CONFIG = {
  supabaseUrl: "https://YOUR-PROJECT-REF.supabase.co",
  supabaseAnonKey: "sb_publishable_YOUR_KEY",
  // Publish an owner-approved privacy notice, then set its HTTPS URL here.
  // Until this is supplied, online signup stays hidden and email contact is offered.
  waitlistPrivacyUrl: ""
};
