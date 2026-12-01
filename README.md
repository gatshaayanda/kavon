# Kavon Group — Events & Experiences

Kavon Group plans, produces and coordinates events and guest experiences in Botswana.

The current public service catalogue covers:
- Planning and coordination
- Event production
- Décor and styling
- Guest experience and VIP hospitality
- Guest logistics and transfers
- Event operations and execution
- Hospitality and mobile bars
- Creative direction and event concepts

## Seeded Store catalogue

The Store ships with a versioned Kavon event-services catalogue covering planning and coordination, event production, décor and styling, guest experience, guest logistics, event operations, hospitality, and creative direction. Launch items are enquiry-led; no unapproved fixed prices are published. The first owner Briefcase connection after this release performs a one-time migration of the shared `kavonPublic/storefront` document to the Kavon seed, removing the inherited multi-business catalogue and its unrelated specials, announcement and rewards settings. Customer profiles and enquiries are stored separately and are not changed by this migration. The seed version is recorded so the migration does not repeat on later owner sessions.

## Customer journey
1. Browse the published Kavon service catalogue.
2. Select one or more services and submit an enquiry with the requested date and project brief.
3. Continue through Customer Account to review the request, its status and messages.
4. Kavon reviews each enquiry and confirms next steps. A catalogue price is an estimate/request value, not a confirmed booking or payment.

## Owner Briefcase
The private owner workspace is opened from the Briefcase control. Owner access is validated server-side using the server-only `ADMIN_PASSWORD` variable. The HttpOnly owner session expires after 12 hours; the workspace applies a 30-minute inactivity lock.

The workspace supports enquiry handling, catalogue and Store management, announcements, specials, rewards, receipts, finance records, notes and performance views. Manual payment records are owner-entered acknowledgements, not bank-verified settlement.

## Application architecture and data
- Next.js App Router with the main Store, Account and Briefcase experience in `src/app/page.tsx`.
- Customer Account UI in `src/app/AccountWorkspace.tsx`.
- Firebase project: `kavon-c8233`.
- Public Store content: `kavonPublic/storefront`.
- Customer profiles: `kavonCustomers/{uid}`.
- Customer enquiries: `kavonEnquiries/{id}`.
- Customer API verifies Firebase ID tokens and scopes customer records to the authenticated UID.
- Owner workspace reads and writes through the protected server API and Firebase Admin SDK.
- Firebase browser persistence uses IndexedDB with multi-tab support. Supported customer writes can queue offline and sync after reconnection. First-time authentication and file uploads require internet.
- UploadThing is used for approved customer and owner media uploads. Owner media credentials are issued only after the owner-session check.
- Customer identities use persistent Firebase Anonymous Auth and may be linked with Google where configured. Anonymous identity by itself is device/browser scoped.
- Owner notes and selected activity/performance data remain browser-local where indicated in the UI; do not describe them as shared across devices.
- Email delivery, push notifications and payment-gateway capture are not implemented.

## Required deployment configuration
Before production customer use:

1. Enable Anonymous and Google sign-in providers in Firebase Authentication as required by the customer account flow.
2. Publish `firestore.rules` and `firestore.indexes.json` to Firebase project `kavon-c8233`.
3. Set server-only `ADMIN_PASSWORD`.
4. Set server-only `FIREBASE_ADMIN_KEY` using a service-account JSON key from the same Firebase project. Never prefix it with `NEXT_PUBLIC_` or commit the JSON.
5. Set `UPLOADTHING_TOKEN` for media uploads and `NEXT_PUBLIC_BASE_URL` for canonical metadata.
6. Verify customer ownership, owner authorization, offline queue/reconnect, enquiry and message flows, attachment upload and owner CRUD on the deployed build.

The Firebase web configuration in `src/lib/firebase/client.ts` is public application configuration, not a private credential. Do not create a replacement Firebase project or add Firebase Storage rules by assumption.

## Development

```bash
npm ci
npm run dev
npm run lint
npm run build
```

The production build runs identity, offline, typography and availability verification before the Next.js build.

## Protected behavior
Preserve customer identity and Google linking, UID-scoped records, customer offline cache and queued-write acknowledgement, owner server-session authorization, protected workspace persistence, UploadThing owner media authorization, Specials lifecycle and immutable enquiry snapshots.

The compact PWA install card, retained native `beforeinstallprompt` event, iOS Safari installation guidance, embedded-browser handoff, service-worker lifecycle, offline shell and update behavior are protected. Branding and isolated cache identity may be updated; installation mechanics must not be rewritten.

A passing CI build is not live Firebase or browser QA. A GitHub push is not a deployment. Do not claim production readiness until required Firebase, UploadThing, authorization and runtime flows have been verified.
