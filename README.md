# TakaWorks — transparent work marketplace

TakaWorks is a professional bilingual (বাংলা / English) interface for a **real-work marketplace**: workers earn by completing client-funded digital work, and the platform earns a clear service fee only after approved delivery.

This rebuild intentionally retires the old coin, spin, quiz, and ad-reward pattern. Those mechanics cannot responsibly represent real income. The product now focuses on meaningful paid tasks, transparent balances, verification, and a sustainable operator model.

## Included

- Responsive Bangladesh-first, international-ready dashboard
- বাংলা / English language switch
- Client-funded task marketplace with search, category filters, task details, saved work, and proposals
- Project-posting flow with transparent 10% approved-work service fee disclosure
- Wallet, payment-method selection, payout-request UX, CSV statement download, and an operator-console preview
- Profile editing, verification state, safety policy, and mobile navigation
- All legacy reward routes redirect to the marketplace or wallet instead of presenting chance-based income claims

## Run locally

No package install is required.

```bash
python3 -m http.server 4173 --bind 0.0.0.0
```

Then open `http://localhost:4173`.

## Important: preview versus live financial product

The browser app is an interactive **preview**. Its data is kept in `localStorage` so the task, proposal, and payout-request flows can be tried safely. It does **not** authenticate a real account, store a password, hold funds, or send a payout.

A web page must never be allowed to increase balances or call a payout provider directly. Before accepting real users or money, implement the backend, compliance, and payment safeguards in [`docs/LAUNCH_CHECKLIST.md`](docs/LAUNCH_CHECKLIST.md). The included [`firestore.rules`](firestore.rules) is a deny-by-default starting point for a Firebase implementation; server-side functions still need to own every wallet and payout mutation.

## Sustainable revenue model

| Party | What happens |
| --- | --- |
| Worker | Joins and browses work for free; earns only for work approved by a paying client. |
| Client | Funds an agreed project through an approved payment workflow. |
| Platform owner | Collects a disclosed **10% service fee only when approved work is released**. |

This model avoids deposits, random rewards, pay-to-unlock features, and misleading promises of guaranteed income. Actual earnings depend on the availability of client-funded work and completed delivery.

## Core product flow for production

1. A verified client creates a project and authorizes payment through the server.
2. A worker submits a proposal and completes an accepted scope/milestone.
3. The client approves delivery or a dispute workflow resolves it.
4. A trusted server writes immutable ledger entries: worker net amount, platform fee, and payout availability.
5. A KYC-eligible worker requests withdrawal; the server performs risk checks and sends a provider request.
6. Provider webhooks, not browser claims, finalize the payout status.

See the launch checklist for architecture, security, legal/compliance, payment, and operational acceptance criteria.
