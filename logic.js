// VeilPay logic — pure, testable, no network, no wallet, no funds move.
export const BNB_CHAIN_ID = 56;
export const BNB_TESTNET_CHAIN_ID = 97;

export function isEvmAddress(a) {
  return typeof a === "string" && /^0x[0-9a-fA-F]{40}$/.test(a.trim());
}
export function shortAddress(a) {
  if (!isEvmAddress(a)) return "invalid address";
  const t = a.trim();
  return `${t.slice(0, 6)}…${t.slice(-4)}`;
}
// Deterministic non-cryptographic hash for demo IDs/commitments in tests.
// Browser UI upgrades commitments with SHA-256 (SubtleCrypto) when available.
export function fnv1a(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, "0");
}
export function makeInvoiceId(seed) {
  return `VP-${fnv1a(String(seed)).toUpperCase()}-${fnv1a(String(seed) + ":2").slice(0, 4).toUpperCase()}`;
}
export function commitmentFor({ recipient, amount, currency, salt }) {
  // Amount + recipient stay off the public receipt; only this commitment is shared.
  return `commit:${fnv1a([recipient.toLowerCase(), amount, currency, salt].join("|"))}${fnv1a(salt + amount)}`;
}
export function validatePayment({ recipient, amount, currency }) {
  const errors = [];
  if (!isEvmAddress(recipient)) errors.push("Recipient must be a 0x… 40-hex BNB Chain address.");
  const n = Number(amount);
  if (!Number.isFinite(n) || n <= 0) errors.push("Amount must be greater than zero.");
  if (!["BNB", "USDT", "USDC"].includes(currency)) errors.push("Currency must be BNB, USDT or USDC.");
  return errors;
}
export function privacyScore({ hideAmount, hideRecipient, useFreshAddress, memo }) {
  let s = 20;
  if (hideAmount) s += 30;
  if (hideRecipient) s += 25;
  if (useFreshAddress) s += 20;
  if (!memo) s += 5;
  return Math.min(100, s);
}
export function buildReceipt(input, salt = "demo-salt") {
  const errors = validatePayment(input);
  if (errors.length) throw new Error(errors.join(" "));
  const invoiceId = makeInvoiceId(`${input.recipient}|${input.amount}|${salt}`);
  return {
    invoiceId,
    chain: "BNB Chain (testnet-ready prototype)",
    chainId: BNB_TESTNET_CHAIN_ID,
    currency: input.currency,
    recipientDisplay: input.hideRecipient ? shortAddress(input.recipient) : input.recipient,
    amountDisplay: input.hideAmount ? "hidden — commitment only" : `${input.amount} ${input.currency}`,
    commitment: commitmentFor({ ...input, salt }),
    privacyScore: privacyScore(input),
    status: "DRAFT — no transaction sent, no funds moved",
    createdAt: new Date().toISOString(),
  };
}
export function payrollBatch(rows) {
  // rows: [{name, recipient, amount}] -> redacted batch summary, totals only.
  const valid = rows.filter((r) => isEvmAddress(r.recipient) && Number(r.amount) > 0);
  const total = valid.reduce((a, r) => a + Number(r.amount), 0);
  return {
    count: valid.length,
    rejected: rows.length - valid.length,
    total: Math.round(total * 1e6) / 1e6,
    batchId: makeInvoiceId(valid.map((r) => r.recipient).join(",")),
    publicView: valid.map((r) => ({ payee: shortAddress(r.recipient), amount: "hidden" })),
  };
}
