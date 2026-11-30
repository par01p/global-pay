<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="X-Content-Type-Options" content="nosniff" />
  <title>GLOBAL PAY — Easy Direct-to-Bank Global Gateway</title>
  <style>
    * { box-sizing: border-box; font-family: system-ui, -apple-system, sans-serif; }
    body { margin: 0; background: #060c18; color: #f8fafc; line-height: 1.45; }
    main { max-width: 1060px; margin: auto; padding: 14px; }
    nav { display: flex; justify-content: space-between; align-items: center; padding: 12px 0; border-bottom: 1px solid #1e293b; gap: 8px; flex-wrap: wrap; }
    .logo { font-size: 20px; font-weight: 800; color: #fff; }
    .nav-right { display: flex; gap: 8px; align-items: center; }
    select.lang-pick { width: auto; padding: 6px 10px; font-size: 13px; background: #0f172a; border: 1px solid #334155; color: #38bdf8; border-radius: 8px; font-weight: 600; }
    .hero { padding: 26px 0 18px; }
    h1 { font-size: clamp(24px, 4.5vw, 38px); margin: 0 0 8px; line-height: 1.15; }
    h1 span { color: #38bdf8; }
    .hero p { color: #94a3b8; font-size: 15px; margin: 0; }
    .tabs { display: flex; gap: 8px; margin: 16px 0; overflow-x: auto; }
    .tab-btn { padding: 10px 16px; border-radius: 10px; border: 1px solid #334155; background: #0f172a; color: #cbd5e1; font-size: 14px; font-weight: 700; cursor: pointer; white-space: nowrap; }
    .tab-btn.active { background: #2563eb; border-color: #2563eb; color: #fff; }
    .card { background: #0f172a; border: 1px solid #1e293b; border-radius: 14px; padding: 18px; margin-bottom: 16px; }
    h2 { margin: 0 0 12px; font-size: 17px; display: flex; justify-content: space-between; align-items: center; }
    label { display: block; margin: 12px 0 5px; color: #cbd5e1; font-size: 13px; font-weight: 600; }
    input, select { width: 100%; padding: 12px; border-radius: 10px; border: 1px solid #334155; background: #060c18; color: #fff; font-size: 15px; }
    .row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
    .btn-pay { width: 100%; padding: 15px; margin-top: 16px; background: #16a34a; color: #fff; border: none; border-radius: 10px; font-size: 16px; font-weight: 800; cursor: pointer; }
    .btn-pay:hover { background: #15803d; }
    .btn-sec { width: 100%; padding: 12px; margin-top: 10px; background: #1e293b; color: #38bdf8; border: 1px solid #334155; border-radius: 10px; font-size: 14px; font-weight: 700; cursor: pointer; }
    .link-box { background: #060c18; border: 1px dashed #38bdf8; padding: 12px; border-radius: 10px; margin-top: 12px; font-size: 13px; word-break: break-all; color: #7dd3fc; display: none; }
    pre { background: #060c18; border: 1px solid #1e293b; padding: 12px; border-radius: 10px; overflow-x: auto; font-size: 12px; color: #7dd3fc; }
    .tx-row { display: flex; justify-content: space-between; align-items: center; padding: 11px 0; border-bottom: 1px solid #1e293b; font-size: 13px; gap: 10px; }
    .tx-row:last-child { border-bottom: none; }
    .badge { background: #052e16; color: #4ade80; border: 1px solid #166534; padding: 2px 7px; border-radius: 5px; font-size: 10px; font-weight: 700; }
    .share-btn { background: #1e293b; color: #fff; border: none; padding: 6px 10px; border-radius: 6px; font-size: 11px; cursor: pointer; margin-top: 4px; }
    @media(max-width: 700px) { .row-2 { grid-template-columns: 1fr; } }
  </style>
</head>
<body>
  <main>
    <nav>
      <div class="logo">🌐 GLOBAL PAY</div>
      <div class="nav-right">
        <select id="langSelect" class="lang-pick" onchange="applyLanguage()" aria-label="Language">
          <option value="en">🌐 English</option>
          <option value="hi">🇮🇳 हिंदी (Hindi)</option>
          <option value="ar">🇦🇪 العربية (Arabic)</option>
          <option value="es">🇪🇸 Español</option>
          <option value="fr">🇫🇷 Français</option>
          <option value="pt">🇧🇷 Português</option>
        </select>
        <a href="docs.html" style="color:#38bdf8;text-decoration:none;font-size:13px;font-weight:700;">Docs</a>
      </div>
    </nav>

    <div class="hero">
      <h1 id="t-title">Accept Global <span>UPI & Cards</span> Directly to Your Bank</h1>
      <p id="t-sub">Zero-hang, ultra-easy payment gateway for local shops, mobile apps, and global enterprises.</p>
    </div>

    <!-- Simple 3-Tab Navigation -->
    <div class="tabs">
      <button class="tab-btn active" onclick="showTab('pay', this)" id="tab-pay">💳 1. Quick Pay & Link</button>
      <button class="tab-btn" onclick="showTab('bank', this)" id="tab-bank">🏦 2. Bank Setup (30s)</button>
      <button class="tab-btn" onclick="showTab('dev', this)" id="tab-dev">⚡ 3. Website / App Code</button>
    </div>

    <!-- TAB 1: Ultra-Easy Payment & No-Code Payment Link -->
    <div id="panel-pay" class="card">
      <div class="row-2">
        <div>
          <label id="t-lbl-biz">Shop / Business Name</label>
          <input type="text" id="bizName" value="Dubai & India Mart" maxlength="45" />
        </div>
        <div>
          <label id="t-lbl-curr">Country & Currency</label>
          <select id="currencySelect">
            <option value="AED">🇦🇪 UAE (AED) — Aani QR + Cards</option>
            <option value="INR">🇮🇳 India (INR) — UPI QR + Cards</option>
            <option value="USD">🇺🇸 USA (USD) — Instant Pay + Cards</option>
            <option value="GBP">🇬🇧 UK (GBP) — Open Banking + Cards</option>
            <option value="EUR">🇪🇺 Europe (EUR) — SEPA + Cards</option>
            <option value="BRL">🇧🇷 Brazil (BRL) — Pix QR + Cards</option>
            <option value="SGD">🇸🇬 Singapore (SGD) — PayNow + Cards</option>
          </select>
        </div>
      </div>

      <div class="row-2">
        <div>
          <label id="t-lbl-amt">Amount</label>
          <input type="number" id="payAmount" value="150.00" min="1" max="1000000" step="0.01" />
        </div>
        <div>
          <label id="t-lbl-color">Brand Color (White-Label)</label>
          <input type="color" id="brandColor" value="#0f172a" style="height:46px;padding:4px;" />
        </div>
      </div>

      <button class="btn-pay" id="btnPayNow" onclick="triggerPay()">Pay Now (UPI / Card)</button>
      <button class="btn-sec" id="btnGenLink" onclick="generateNoCodeLink()">🔗 Create Shareable Payment Link (WhatsApp / QR)</button>
      <div id="shareLinkBox" class="link-box"></div>
    </div>

    <!-- TAB 2: 30-Second Merchant Bank Routing Setup -->
    <div id="panel-bank" class="card" style="display:none;">
      <h2>Direct-to-Bank Settlement Setup</h2>
      <p style="color:#94a3b8;font-size:13px;">GlobalPay never holds your money. Connect your licensed provider so customer payments settle 100% directly into your real bank account:</p>
      <label>Settlement Rail / Licensed Provider</label>
      <select id="providerSelect">
        <option value="razorpay_direct">Razorpay Route (India Real Bank Settlement)</option>
        <option value="stripe_connect">Stripe Connect (Global 45+ Countries Bank Settlement)</option>
        <option value="paytabs_mena">PayTabs / Network (UAE & Middle East IBAN Settlement)</option>
      </select>
      <label>Merchant Bank / Provider Account ID</label>
      <input type="text" id="bankAcctId" placeholder="e.g., acct_1P9xGlobalBankReal" value="acct_direct_bank_9912" />
      <button class="btn-pay" onclick="alert('✅ Direct-to-Bank Routing Active! Funds settle straight to your bank.')">Save Bank Routing</button>
    </div>

    <!-- TAB 3: Developer Code -->
    <div id="panel-dev" class="card" style="display:none;">
      <h2>Add to Any Website or Mobile App (3 Lines)</h2>
      <pre id="sdkSnippet"></pre>
    </div>

    <!-- Lightweight Last 7 Verified Ledger -->
    <div class="card">
      <h2>
        <span id="t-ledger-title">Verified Receipts (Last 7 Only — Zero Load)</span>
        <span style="font-size:12px;color:#94a3b8;" id="txCount">0 / 7</span>
      </h2>
      <div id="ledgerList">
        <p style="color:#94a3b8;font-size:13px;margin:0;" id="t-empty">No payments yet. Tap "Pay Now" above.</p>
      </div>
    </div>
  </main>

  <script src="sdk.js"></script>
  <script>
    const UI_LANG = {
      en: { dir: "ltr", title: "Accept Global <span>UPI & Cards</span> Directly to Your Bank", sub: "Zero-hang, ultra-easy payment gateway for local shops, mobile apps, and global enterprises.", pay: "Pay Now (UPI / Card)", link: "🔗 Create Shareable Payment Link (WhatsApp / QR)", ledger: "Verified Receipts (Last 7 Only — Zero Load)", empty: "No payments yet. Tap Pay Now above." },
      hi: { dir: "ltr", title: "दुनिया भर से <span>UPI और कार्ड</span> पेमेंट सीधे अपने बैंक में लें", sub: "दुकानदारों, मोबाइल ऐप्स और कंपनियों के लिए सबसे आसान और तेज़ पेमेंट गेटवे।", pay: "अभी पेमेंट करें (UPI / कार्ड)", link: "🔗 पेमेंट लिंक बनाएं (WhatsApp / QR के लिए)", ledger: "वेरिफाइड रसीदें (केवल आखिरी 7 — बिना लोड)", empty: "अभी कोई पेमेंट नहीं हुआ है।" },
      ar: { dir: "rtl", title: "اقبل مدفوعات <span>UPI والبطاقات</span> مباشرة إلى حسابك البنكي", sub: "بوابة دفع فائقة السهولة والسرعة للمتاجر والتطبيقات والشركات العالمية.", pay: "ادفع الآن (UPI / بطاقة)", link: "🔗 إنشاء رابط دفع للمشاركة (واتساب / QR)", ledger: "الإيصالات الموثقة (آخر 7 عمليات فقط)", empty: "لا توجد مدفوعات حتى الآن." },
      es: { dir: "ltr", title: "Acepta <span>UPI y Tarjetas</span> Directo a tu Banco", sub: "Pasarela de pagos ultra fácil y rápida para tiendas, apps y empresas.", pay: "Pagar Ahora (UPI / Tarjeta)", link: "🔗 Crear Enlace de Pago (WhatsApp / QR)", ledger: "Recibos Verificados (Últimos 7)", empty: "Aún no hay pagos." },
