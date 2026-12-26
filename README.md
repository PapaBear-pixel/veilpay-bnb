# VeilPay — private payment links for BNB Chain

Built for the **BNB Privacy Hackathon** (HackQuest, 15 Dec 2026 – 15 Jan 2027,
$65,000 base prizes across nine partner tracks).

## Problem
Public-chain payments leak amount, counterparty and timing forever. Payroll and
supplier payments are exactly the payments teams least want broadcast.

## What it does
- Creates a private invoice receipt client-side: public view shows a
  **commitment** and a shortened recipient, not the amount or full address.
- Privacy score (hide amount / hide recipient / fresh address / no memo).
- Payroll batch summary: private total, public view fully redacted.
- Validation for BNB Chain (EVM) addresses and BNB/USDT/USDC amounts.

## Honest scope
Prototype, client-side only. **No wallet connection, no transaction sent, no
funds move, no contract deployed.** The commitment here is a demo hash
(FNV-1a in the tested logic module; production would use SHA-256/ZK commitments
and a partner-track privacy protocol on BNB Chain testnet, with wallet signing
done by the user). Do not describe this as a live privacy protocol.

## Run
Open `index.html` via any static server, e.g. `python3 -m http.server`.
Tests: `node --test tests/logic.test.mjs`

## Submission needs (HackQuest)
Codebase link (public repo), app website (deployed static page), X post
introducing the product (Peter approval required — X is drafts-only), and a
video pitch. Choose ONE partner track on the official page before submitting;
track choice was not verified in this build pass.
