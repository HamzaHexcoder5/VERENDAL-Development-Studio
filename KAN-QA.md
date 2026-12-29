# Agency site QA for KAN-1 through KAN-7

Local Windows checkout at main 3915fbc plus working changes. Run npm.cmd run build from the root.
For isolated backend checks install @electric-sql/pglite in a temporary npm prefix,
set NODE_PATH to its node_modules directory and run node server/inquiry.test.cjs.
The test uses in-memory PostgreSQL and a stub transport. No seed is needed.

## Browser checks

Served the production build on loopback with Express, the real submissions router,
bundled content, PGlite and simulated mail. External browser requests were blocked.

- At 390x844 and 1440x900 open Home, Services, all six linked service details,
  Industries, Case Studies, Technology, About, Privacy, Terms, /bad-route and Contact.
  All rendered headings and expected titles with zero document width overflow.
  The unknown path showed the 404 page. Checked tel:+923256636057 and
  https://wa.me/923256636057 on every route without activating them.
- At 390x844 and reduced-motion 360x740 focus the menu toggle, press Enter,
  verify focus on Close, press Escape and verify focus returns. Passed.
- At 390x844 submit synthetic contact details with project type and consent,
  leaving budget empty. Invalid phone was rejected. With a valid phone, a 200 HTML
  response and then a simulated mail outage each showed unconfirmed delivery.
  Retrying unchanged after recovery showed success with one stored row, the phone
  in storage and notification, and the same provider key on both mail attempts.
- Open Home at 1440x900. The original title sizing placed the orb at x=1240
  with width 518. After reserving room it starts at x=818 with unchanged width.
  Scroll to 0.5 and 1.6 viewport heights and back twice, open Services then go Back.
  Resting orb bounds returned consistently at 390x844, 1440x900, 900x650
  and reduced-motion 360x740. Shrink now starts earlier during the handoff.
  No permanent disappearance reproduced. Exact reported device remains unknown.

## Release dependencies and limits

- Build with VITE_LINKEDIN_URL, VITE_FACEBOOK_URL, VITE_YOUTUBE_URL and
  VITE_INSTAGRAM_URL only after profile approval. Unconfigured icons stay hidden.
  No approved destinations were found. Live destinations remain untested.
- Apply server/src/db/inquiry.sql once to the intended existing database before
  enabling the new API. Keep RESEND_API_KEY, INQUIRY_FROM (verified sender)
  and INQUIRY_TO (approved recipient) on the server only. Never run the seed for this.
- Serve client/dist through Express behind a same-origin HTTPS proxy, or set
  VITE_API_ORIGIN to the HTTPS Express origin without a trailing slash at build
  time for a separate static site. The static SPA fallback alone cannot handle POST.
  Configure abuse limits at the public proxy before exposing mail delivery.
- Success means database storage and provider acceptance. Confirm real inbox
  receipt and production routing separately. Review contacts with request_id
  present and notification_id missing. Retries are manual, tied to unchanged
  details in the mounted form and limited to 23 hours for unconfirmed mail.
  A reload or edit can start a separate request. No background worker runs.
- Chromium emulation only. Physical devices, other browsers, every link target,
  full keyboard traversal, newsletter delivery and shared infrastructure remain unverified.
