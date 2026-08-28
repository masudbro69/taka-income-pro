# TakaWorks live-launch checklist

> **Do not treat the static browser preview as a payments app.** It demonstrates product flows only. A real income marketplace needs a trusted backend, licensed/approved payout partners, and operational controls before it handles a user’s money or identity information.

## 1. Non-negotiable product rules

- Never promise guaranteed income. Workers earn only after a client-funded task is completed and approved.
- Keep signing up and browsing free. Do not require a deposit, a spin, ad clicks, recruitment, or a pay-to-unlock fee in order to withdraw earnings.
- Show the worker net amount, platform fee, dispute path, payout minimum, and estimated payout window before the worker accepts work.
- Collect the platform’s 10% fee only on approved delivery. Do not fabricate wallet balances to make a marketplace appear funded.
- Do not expose admin controls through a static `admin.html` in production. The included operator screen is a visual preview only.

## 2. Required server-side architecture

Use a real API/service layer (for example, a protected Cloud Run / Cloud Functions / Node API) and a transactional database or a carefully designed Firestore backend.

### Suggested server-owned entities

| Entity | Critical fields | Who may write it |
| --- | --- | --- |
| `users` | auth ID, country, KYC state, role, payout eligibility | Auth service / verified server workflow |
| `projects` | client ID, scope, funded amount, currency, state | Client API after server validation |
| `proposals` | worker ID, project ID, immutable submission time | Authenticated worker API |
| `milestones` | project ID, approved amount, evidence, approval state | Worker/client API with project authorization |
| `ledgerEntries` | idempotency key, credit/debit, currency, source, timestamps | **Server only** |
| `wallets` | available, pending, reserved | **Server only** |
| `payoutRequests` | verified destination token, amount, risk state, provider reference | **Server only** |
| `roles` | operator / support / reviewer permissions | **Server only** |
| `auditLogs` | actor, action, old/new state, IP/request ID | **Server only** |

### Safe money state transitions

Use database transactions and idempotency keys for every financial transition.

```text
client authorizes payment
  → provider webhook validates authorization
  → project = funded
  → worker submits milestone
  → client approves OR dispute is resolved
  → server transaction writes:
       worker pending/available credit
       platform fee credit (10%)
       immutable ledger entries for both
  → worker creates payout request
  → funds move from available → reserved
  → KYC + fraud review
  → payout-provider API call using idempotency key
  → provider webhook marks paid / failed
  → failed payout returns reserved amount safely to available
```

Never let a browser decide an available balance, reduce a balance, approve a milestone, or mark a payout as paid.

## 3. Authentication, access control, and security

- Use a managed identity provider (Firebase Auth, Auth0, Clerk, Cognito, etc.) with verified email, password policy, rate limits, recovery, MFA for operators, and optional passkeys.
- Validate every request at the API boundary: authenticated user, object ownership, role, input schema, amount/currency, state transition, and rate limit.
- Keep payment-provider credentials, webhook secrets, KYC tokens, and admin service credentials in a server-side secret manager. Never place them in HTML, browser JavaScript, a public repo, or a mobile client.
- Use RBAC/ABAC for support, reviewer, finance, and super-admin roles. Require a separate privileged session and MFA for staff.
- Write append-only audit records for project releases, manual adjustments, KYC changes, payout decisions, and staff actions.
- Use webhook signature verification, replay protection, idempotency keys, and reconciliation jobs. Provider webhooks are the payment source of truth.
- Encrypt personally identifiable information at rest; mask payout destinations in UI and logs. Define a retention/deletion policy.
- Add bot defense, velocity controls, duplicate-account controls, device/IP risk signals, content moderation, abuse reporting, dispute handling, backups, alerting, and incident response.
- Perform independent security testing before launch. The sample [`../firestore.rules`](../firestore.rules) denies browser wallet and payout writes but is not a substitute for server code and tests.

## 4. Payments and withdrawal operations

1. Choose payment partners that are legally available for the customer, payout country, and business model.
2. For Bangladesh, obtain the necessary merchant/disbursement agreement before offering bKash, Nagad, or bank payout. Do not collect raw account credentials in your database if the provider offers destination tokens.
3. For international payouts, verify country availability, currency conversion, settlement, tax reporting, and prohibited-business policies with the selected provider. Do not assume a provider is available in every country.
4. Reconcile provider settlement reports with the immutable internal ledger daily.
5. Show a clear payout status: `requested`, `KYC review`, `risk review`, `sent to provider`, `paid`, or `failed`. “Paid” must only be set by a validated provider webhook/reconciliation process.
6. Maintain reserve and dispute policies so workers are not promised money that has not been funded by a client.

## 5. Legal, compliance, and policy work

Before going live, obtain qualified advice for every launch country, including Bangladesh. Depending on the model and geography, this can include:

- business registration, payment/marketplace agreements, money-transmission or payment-facilitator obligations;
- KYC/AML/sanctions screening and suspicious-activity operations;
- tax onboarding, reporting, invoices, VAT/GST, and worker classification;
- privacy notice, consent, data processing agreements, retention/deletion, and cross-border transfers;
- terms of service, acceptable use, prohibited work, refund/dispute policy, fee schedule, intellectual-property terms, and age requirements;
- consumer-protection, accessibility, and local-language disclosure requirements.

This document is an engineering checklist, not legal or financial advice.

## 6. Production acceptance tests

Block launch until these are demonstrated in a staging environment:

- [ ] A user cannot modify their own wallet, ledger, KYC status, platform fee, or payout state using browser devtools/API replay.
- [ ] A payout request reserves funds exactly once even with concurrent requests/retries.
- [ ] A duplicate or forged provider webhook cannot make a payment appear complete.
- [ ] A failed payout returns funds once and only once.
- [ ] Project release creates balanced, auditable worker/platform ledger entries.
- [ ] A non-operator cannot view or execute operator actions.
- [ ] Staff actions are MFA-protected and produce audit logs.
- [ ] A client cannot access another client’s project data; a worker cannot access another worker’s payout information.
- [ ] KYC, sanctions, country eligibility, payout minimum, and fraud hold rules are enforced by the server.
- [ ] Dispute, refund, chargeback, support, and reconciliation procedures have named owners.
- [ ] Monitoring alerts on payout failures, webhook failures, ledger imbalance, suspicious activity, and unusual fee variance.
- [ ] Terms, privacy policy, support channels, and user-facing fee/payout disclosures are published and reviewed.

## 7. Recommended implementation order

1. Build production auth, user profile, role model, task/project API, and moderation.
2. Add client payment authorization and server-side project funding webhooks.
3. Implement milestone approval, dispute states, append-only ledger, and reconciliation tests.
4. Complete KYC/AML/country eligibility and secure payout destination onboarding.
5. Integrate a single approved payout partner in a sandbox, then conduct security, compliance, and operational review.
6. Pilot with a small verified client and worker cohort before expanding to more countries or payment methods.

The visual app can be deployed as a product prototype now; financial operations should remain disabled until every applicable requirement above is complete.
