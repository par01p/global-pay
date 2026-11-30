# GLOBAL PAY v0.1.0

Open-source, global-ready payment orchestration **sandbox starter**.

> SAFETY: This release does not process real payments, connect to banks, create payable QR codes, or collect card details. The QR payload is a demo string only. Live payments require licensed/approved provider accounts, provider-hosted checkout, verified webhooks, security review, and applicable regulatory approvals.

## Features
- Country-aware demo method catalogue: India, UAE, USA, UK, Brazil, Singapore.
- Sandbox payment-intent API and simulated success/failure.
- Merchant demo checkout UI and transaction list.
- PostgreSQL starter schema and Docker Compose.
- No card number or CVV fields are collected.

## Requirements
Node.js 20+, npm 10+. Docker is optional for PostgreSQL.

## Run
```bash
cp .env.example .env
npm install
npm run dev
```
Web: http://localhost:3000 · API: http://localhost:4000 · API endpoint index: http://localhost:4000/docs

Start PostgreSQL separately with `npm run db:up`. The demo API currently stores test intents in memory; restart clears them. SQL schema is in `database/schema.sql`.

## Create a sandbox payment
```bash
curl -X POST http://localhost:4000/v1/payment-intents \
 -H 'Content-Type: application/json' \
 -d '{"merchantId":"demo_merchant","amount":12500,"currency":"INR","country":"IN","method":"upi"}'
```
Amounts are integer minor units (INR 125.00 = 12500 paise). Simulated status is not evidence of a real payment.

## GitHub launch
1. Create a **public** repository named `global-pay`.
2. Upload the contents of this folder to the repository root.
3. Commit to `main`. Never upload `.env` or credentials.
4. Suggested description: `Open-source global payment orchestration sandbox`.

## Before production
Implement durable persistence, merchant authentication/KYC, provider-specific adapters, webhook signature verification, idempotency, reconciliation, refunds/disputes, monitoring, threat modelling, penetration testing, and legal/compliance review. Use provider-hosted/tokenized card collection; never store PAN/CVV. Merchant funds must be processed and settled through appropriately licensed providers and approved merchant accounts.

## Roadmap
- [x] Sandbox country/method catalogue
- [x] Mock payment-intent API
- [x] Demo checkout
- [x] Initial PostgreSQL schema
- [ ] Durable DB integration and authentication
- [ ] Licensed provider adapters
- [ ] Signed webhooks and reconciliation
- [ ] Independent security/compliance review

MIT License. Third-party provider names and services remain subject to their own terms.
