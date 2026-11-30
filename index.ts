<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>GLOBAL PAY v0.1.0 — Payment Orchestration Sandbox</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <main>
    <nav>
      <b>GLOBAL PAY</b>
      <span>SANDBOX v0.1.0</span>
    </nav>

    <header>
      <small>OPEN-SOURCE ORCHESTRATION STARTER</small>
      <h1>Global payments, <em>simulated</em> safely.</h1>
      <p>Test country-aware checkout flows, payment intents, and QR payloads without real bank connections or card data.</p>
    </header>

    <div class="layout">
      <!-- Checkout Form -->
      <article>
        <h2>Create Sandbox Payment</h2>

        <label for="country">Country & Currency</label>
        <select id="country" onchange="updateMethods()">
          <option value="IN" data-currency="INR" data-symbol="₹">India (INR ₹)</option>
          <option value="AE" data-currency="AED" data-symbol="AED ">United Arab Emirates (AED)</option>
          <option value="US" data-currency="USD" data-symbol="$">United States (USD $)</option>
          <option value="GB" data-currency="GBP" data-symbol="£">United Kingdom (GBP £)</option>
          <option value="BR" data-currency="BRL" data-symbol="R$">Brazil (BRL R$)</option>
          <option value="SG" data-currency="SGD" data-symbol="S$">Singapore (SGD S$)</option>
        </select>

        <label for="amount">Amount</label>
        <input type="number" id="amount" value="125.00" min="1" step="0.01" />

        <label>Payment Method</label>
        <div class="methods" id="methods-container"></div>

        <button class="primary" onclick="createPaymentIntent()">Generate Payment Intent</button>

        <div id="result-box" class="result" style="display: none;">
          <small id="intent-status">STATUS: SUCCEEDED (SANDBOX)</small>
          <h2 id="intent-amount">₹125.00</h2>
          <div class="qr">
            <span>QR</span>
            <small>DEMO ONLY</small>
          </div>
          <p class="warning">⚠️ Demo payload only. Do not scan with real banking apps.</p>
          <code id="intent-payload"></code>
        </div>
      </article>

      <!-- Supported Countries -->
      <aside>
        <h2>Supported Regions</h2>
        <p>Active demo routing rules per jurisdiction:</p>
        <div class="country"><b>India (IN)</b><span>UPI, NetBanking, Cards</span></div>
        <div class="country"><b>UAE (AE)</b><span>Apple Pay, Cards, Bank Transfer</span></div>
        <div class="country"><b>USA (US)</b><span>ACH, Cards, Apple Pay</span></div>
        <div class="country"><b>UK (GB)</b><span>Faster Payments, Open Banking</span></div>
        <div class="country"><b>Brazil (BR)</b><span>Pix, Boleto, Cards</span></div>
        <div class="country"><b>Singapore (SG)</b><span>PayNow, GrabPay, Cards</span></div>
      </aside>
    </div>

    <!-- Transaction History -->
    <section class="history">
      <h2>Recent Sandbox Intents</h2>
      <div id="history-list">
        <p>No test payments created yet. Generate one above.</p>
      </div>
    </section>

    <footer>
      SAFETY NOTICE: This is a sandbox UI demo. No real money, KYC, or card numbers (PAN/CVV) are processed.
    </footer>
  </main>

  <script>
    const countryMethods = {
      IN: ["UPI", "NetBanking", "RuPay / Card", "Wallet"],
      AE: ["Card (Visa/MC)", "Apple Pay", "UAEFTS Transfer", "Tabby Demo"],
      US: ["Card", "ACH Direct Debit", "Apple Pay", "Cash App Pay"],
      GB: ["Open Banking", "Faster Payments", "Card", "Apple Pay"],
      BR: ["Pix", "Boleto", "Local Card", "PicPay"],
      SG: ["PayNow", "GrabPay", "Card", "SGQR Demo"]
    };

    let selectedMethod = "UPI";
    const historyData = [];

    function updateMethods() {
      const country = document.getElementById("country").value;
      const methods = countryMethods[country];
      selectedMethod = methods[0];
      const container = document.getElementById("methods-container");
      container.innerHTML = "";

      methods.forEach((method, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = method;
        if (idx === 0) btn.classList.add("chosen");
        btn.onclick = () => {
          document.querySelectorAll(".methods button").forEach(b => b.classList.remove("chosen"));
          btn.classList.add("chosen");
          selectedMethod = method;
        };
        container.appendChild(btn);
      });
    }

    function createPaymentIntent() {
      const countrySelect = document.getElementById("country");
      const country = countrySelect.value;
      const option = countrySelect.options[countrySelect.selectedIndex];
      const currency = option.getAttribute("data-currency");
      const symbol = option.getAttribute("data-symbol");
      const rawAmount = parseFloat(document.getElementById("amount").value) || 100;
      const minorUnits = Math.round(rawAmount * 100);
      const intentId = "pi_demo_" + Math.random().toString(36).substring(2, 10);

      const payload = {
        id: intentId,
        merchantId: "demo_merchant",
        amount: minorUnits,
        currency: currency,
        country: country,
        method: selectedMethod.toLowerCase(),
        status: "succeeded_sandbox",
        timestamp: new Date().toISOString()
      };

      document.getElementById("result-box").style.display = "block";
      document.getElementById("intent-amount").textContent = `${symbol}${rawAmount.toFixed(2)}`;
      document.getElementById("intent-payload").textContent = JSON.stringify(payload);

      historyData.unshift(payload);
      renderHistory(symbol, rawAmount);
    }

    function renderHistory(symbol, rawAmount) {
      const list = document.getElementById("history-list");
      list.innerHTML = historyData.map(item => `
        <div class="country">
          <div>
            <b>${item.id}</b> · ${item.country} (${item.method.toUpperCase()})
          </div>
          <span>${symbol}${(item.amount / 100).toFixed(2)} — SUCCEEDED</span>
        </div>
      `).join("");
    }

    updateMethods();
  </script>
</body>
</html>
