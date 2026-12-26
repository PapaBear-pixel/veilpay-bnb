# VeilPay — BNB Privacy Hackathon submission pack

Status 26 Dec 2026: **deployed, not yet submitted on HackQuest.**
Deadline: 15 Jan 2027 23:59 UTC. Peter registered on HackQuest 17 Dec 2026.

## Links (verified live 26 Dec 2026)
- Codebase: https://github.com/PapaBear-pixel/veilpay-bnb (public)
- App website: https://papabear-pixel.github.io/veilpay-bnb/ (HTTP 200 verified)
- Tests: 5/5 pass (`node --test tests/logic.test.mjs`)
- HackQuest page: https://www.hackquest.io/hackathons/BNB-Privacy-Hackathon

## Track recommendation
**AnomaPay — "Onchain Privacy Made Easy" ($10,000)** — accepts technical and
LLM-assisted builds; VeilPay's angle is making private payments understandable
(redacted receipts, privacy score). Honest caveat: VeilPay does not yet
integrate AnomaPay's protocol; say so in the submission and frame integration
as next step. Alternatives: Hinkal ($2,500, private transactions/payroll) or
Privacy Pools ($2,500, private payments) — closer use-case fit, smaller pool,
also expect protocol integration.

## Project name / tagline
VeilPay — private payment links & payroll batches for BNB Chain

## Description (paste-ready)
Public-chain payments leak amount, counterparty and timing forever — payroll
and supplier payments are exactly the payments teams least want broadcast.

VeilPay creates a private invoice receipt client-side: the public view shows a
commitment and a shortened recipient, never the amount or full address. It
scores the privacy of each payment (hide amount / hide recipient / fresh
address / no memo), validates BNB Chain addresses and BNB/USDT/USDC amounts,
and summarises payroll batches with a private total and a fully redacted
public view.

Honest scope: this is a working prototype of the privacy UX layer. It is
client-side only — no wallet connection, no transaction sent, no funds move,
no contract deployed. The commitment is a demo hash; production would use
SHA-256/ZK commitments with a partner-track privacy protocol on BNB Chain
testnet, with wallet signing done by the user.

## Still needed before HackQuest submit (parent/Peter)
1. X post introducing VeilPay — REQUIRED by hackathon rules. X is
   drafts-only: Peter must explicitly approve this one post. Draft below.
2. Video pitch link — demo video + script in this folder; upload (YouTube)
   needs Peter's channel/approval, or Peter records his own voiceover.
3. HackQuest sign-in + project creation in live browser (parent), pick track,
   paste fields above, submit, verify submitted state.
4. No wallet connect/sign, no fees — none required by this hackathon.

## X post draft (needs Peter approval — do not post without it)
Built VeilPay for the @BNBCHAIN Privacy Hackathon: private payment links for
BNB Chain. Public view shows a commitment, not your amount or full recipient —
payroll without broadcasting salaries.
Demo: https://papabear-pixel.github.io/veilpay-bnb/
Code: https://github.com/PapaBear-pixel/veilpay-bnb
Prototype, client-side only — no funds move. #BNBChain #privacy

## Video pitch script (~60s, Peter voice or captions)
0:00 "Every salary payment on a public chain reveals amount, counterparty and
timing — forever."
0:10 "VeilPay makes private payment links for BNB Chain. Enter recipient and
amount, choose what to hide."
0:25 "The public receipt shows only a commitment and a shortened address.
Privacy score: 100."
0:40 "Payroll batches: private total for you, fully redacted public view."
0:50 "Prototype today — client-side, no funds move. Next: ZK commitments with
a privacy protocol on BNB Chain testnet."
