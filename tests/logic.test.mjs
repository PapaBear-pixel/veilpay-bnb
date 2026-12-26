import test from "node:test";
import assert from "node:assert/strict";
import { isEvmAddress, buildReceipt, payrollBatch, privacyScore, validatePayment } from "../logic.js";

const A = "0x1111111111111111111111111111111111111111";
const B = "0x2222222222222222222222222222222222222222";

test("address validation", () => {
  assert.equal(isEvmAddress(A), true);
  assert.equal(isEvmAddress("0x123"), false);
  assert.equal(isEvmAddress("hello"), false);
});
test("receipt hides amount and recipient, moves no funds", () => {
  const r = buildReceipt({ recipient: A, amount: 0.5, currency: "BNB", hideAmount: true, hideRecipient: true, useFreshAddress: true });
  assert.match(r.amountDisplay, /hidden/);
  assert.match(r.recipientDisplay, /…/);
  assert.match(r.status, /no funds moved/);
  assert.ok(r.commitment.startsWith("commit:"));
  assert.equal(r.privacyScore, 100);
});
test("invalid payment rejected", () => {
  assert.ok(validatePayment({ recipient: "x", amount: -1, currency: "DOGE" }).length >= 3);
  assert.throws(() => buildReceipt({ recipient: "x", amount: 1, currency: "BNB" }));
});
test("payroll batch redacts amounts, totals privately", () => {
  const b = payrollBatch([
    { name: "Ada", recipient: A, amount: 100 },
    { name: "Ben", recipient: B, amount: 250 },
    { name: "Bad", recipient: "nope", amount: 999 },
  ]);
  assert.equal(b.count, 2); assert.equal(b.rejected, 1); assert.equal(b.total, 350);
  assert.ok(b.publicView.every((r) => r.amount === "hidden"));
});
test("privacy score rewards hiding", () => {
  assert.ok(privacyScore({ hideAmount: true, hideRecipient: true, useFreshAddress: true }) >
            privacyScore({ hideAmount: false, hideRecipient: false, useFreshAddress: false, memo: "salary" }));
});
