# Kavon Group — Project Operating Contract

## Product identity
- Product: **Kavon Group | Events & Experiences**, Botswana.
- Public proposition: event planning, production, hospitality and guest-experience coordination.
- Current catalogue categories: Planning & coordination; Event production; Décor & styling; Guest experience; Guest logistics; Event operations; Hospitality; Creative direction.
- Public voice: clear, confident, considered and service-led. Do not reintroduce the previous source-business identity, divisions, slogans or claims.
- Repository: `gatshaayanda/kavon`, branch `main`.
- This project inherited selected Business OS patterns. Internal compatibility identifiers may retain historical names where changing them would risk a working flow; they are not public identity.

## Design direction
Read `DESIGN.md` before visual changes. Kavon is an event and experience brand, not a generic business directory. Apply the approved forest-green / warm-neutral direction consistently across the public Store, customer Account, receipts and private owner workspace. Keep the public experience visual, compact and service-led; keep operational data readable and structured.

## Architecture
- Next.js App Router; public Store, customer journey and owner workspace are composed in `src/app/page.tsx`.
- Customer Account: `src/app/AccountWorkspace.tsx`.
- Catalogue seed and category definitions: `src/lib/prospec-catalogue.ts` (exports Kavon-named data; filename and compatibility exports are legacy implementation details).
- Firebase browser client: `src/lib/firebase/client.ts`.
- Firebase Admin SDK: `src/lib/firebase/admin.ts`; it rejects credentials for any project other than `kavon-c8233`.
- Customer API: `src/app/api/customer/enquiries/route.ts`.
- Owner session and workspace API: `src/app/api/admin/session/route.ts` and `src/app/api/admin/workspace/route.ts`.
- Owner media: UploadThing `adminMediaUploader`; preserve its owner-session check.
- PWA registration: `src/app/pwa-register.tsx`; service worker: `public/sw.js`; manifest: `src/app/manifest.ts` and `public/manifest.webmanifest`; iOS guide: `src/app/iphone-install/page.tsx`.

## Customer journey and data
- Intended journey: browse Kavon's published services → select and submit an enquiry → use Customer Account to follow its progress and messages.
- Customer Firebase identities use persistent Anonymous Auth and can be linked with Google for account recovery where configured. Do not describe anonymous identity alone as cross-device recovery.
- Customer records are stored in `kavonCustomers/{uid}`; enquiries in `kavonEnquiries/{id}`; public catalogue/storefront in `kavonPublic/storefront`.
- Customer API verifies Firebase ID tokens and scopes customer reads and message updates to the authenticated UID. Preserve these checks.
- Enquiry submissions are requests for review, not confirmed bookings, accepted work or payment. Preserve historical service/price snapshots.
- Customer Firestore persistence supports queued offline writes and reconnect. First-time authentication and UploadThing uploads require internet. Do not claim every action works offline.
- Do not invent availability, testimonials, completed client work, stock, urgency, payment confirmation or notification delivery.

## Owner workspace and persistence
- Owner authentication is validated server-side using `ADMIN_PASSWORD`; do not add a hard-coded fallback or expose the secret to the client.
- Owner session is an HttpOnly cookie. Preserve its signing, expiry, secure-cookie and idle-lock behavior.
- Owner workspace reads and writes shared data through the authenticated server API and Firebase Admin SDK. Do not bypass that boundary with client-side privileged writes.
- Store catalogue, availability, announcements, rewards, specials and receipt profile are persisted to `kavonPublic/storefront` through the protected workspace endpoint.
- Specials are separate from reward codes and announcements. Preserve server-side validation, lifecycle rules, eligibility and immutable enquiry snapshots.
- Owner catalogue/media edits are online-only. Do not imply owner changes queue offline or publish from a disconnected device.
- UploadThing is the approved upload provider. Keep customer/setup uploads and authenticated owner media uploads on their existing routes. Do not introduce Firebase Storage or storage rules by assumption.
- Manual payment records are owner acknowledgements, not bank-verified settlement. No payment gateway, payment capture, email delivery or push notifications should be claimed unless separately implemented and tested.

## Protected PWA / offline behavior
- Preserve early `beforeinstallprompt` capture, retained native event, direct click-triggered browser prompt, compact dismissible/collapsible bottom install card, iOS Safari Share → Add to Home Screen guidance, embedded-browser handoff and standalone-browser exclusion.
- Preserve service-worker registration/update lifecycle, network-first public navigation, cached shell, offline route and approved media cache strategy.
- Branding changes may update Kavon assets and isolated cache namespaces only. Do not fake a native prompt, add visit thresholds/cooldowns, duplicate listeners or rewrite the install lifecycle.
- Customer offline copy must distinguish locally queued writes from confirmed shared records. Uploads still need internet.

## Change discipline
- Inspect the exact flow and its protections before editing. Make the smallest change that fulfils the current request.
- Do not broadly rename legacy internal identifiers or compatibility exports just to remove historical strings; prove every import and persisted contract before changing them.
- Do not change Firebase project IDs, Firestore rules, credentials, UploadThing configuration, auth/session contracts, customer ownership, PWA lifecycle or chatbot behavior without explicit authorization and code evidence.
- Keep this document accurate when architecture or integrations change. Never copy secrets or another project's identifiers into this repository.

## Verification and acceptance
- `npm run lint`
- `npm run build` (runs identity, offline, typography and availability verification before Next.js production build)
- Review customer enquiry, account, owner CRUD, Specials and media flows for affected changes.
- Browser QA is still required for live Firebase persistence, customer ownership, uploads, offline/reconnect behavior, install/update lifecycle and mobile/desktop presentation.
- A passing CI build is not live Firebase or browser QA. A GitHub push is not a deployment.
- Do not claim production readiness until Firebase Authentication, Firestore rules/indexes, server credential configuration, owner authorization, UploadThing policy and required runtime flows are verified.
