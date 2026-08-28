/**
 * Financial configuration intentionally does not live in the browser.
 *
 * The legacy project used client-side Firestore writes for balances and
 * withdrawals, which is not safe for a real-income product. Put public web
 * configuration in your build environment, and keep all wallet mutations,
 * payout credentials, and provider secrets in server-side functions only.
 * See docs/LAUNCH_CHECKLIST.md.
 */
export const clientFinancialWritesDisabled = true;
