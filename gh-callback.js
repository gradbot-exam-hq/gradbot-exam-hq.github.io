// GitHub App callback (first callback URL of the app, see scripts/github-app-setup.mjs).
// GitHub's install/OAuth ?code must never share a URL with Supabase Auth's ?code, so this
// static page moves GitHub's query into the app's hash route, where src/auth/boot.ts
// stashes it and continues on /onboarding/github/complete. Only the four values GitHub
// sends are forwarded; anything else in the query is dropped.
;(function () {
  var keep = ['code', 'installation_id', 'setup_action', 'state']
  var from = new URLSearchParams(location.search)
  var to = new URLSearchParams()
  keep.forEach(function (k) {
    var v = from.get(k)
    if (v !== null) to.set(k, v)
  })
  var q = to.toString()
  location.replace('./#/github/callback' + (q ? '?' + q : ''))
})()
