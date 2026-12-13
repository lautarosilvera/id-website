const CHAIN_ID = "0x61";
const RPC = "https://bsc-testnet.publicnode.com";
const PROGRAMS_URL = "https://nexq.45.94.82.81.sslip.io/programs";
const NAME = /^[a-z0-9](?:[a-z0-9-]{0,30}[a-z0-9])?$/;
const SEL = {
  available: "0x0c3f3cfb",
  register: "0x3ffbd47f",
  claim: "0x4e71d92d",
  approve: "0x095ea7b3",
  balanceOf: "0x70a08231",
  allowance: "0xdd62ed3e",
  price: "0xa035b1fe",
  claimed: "0xc884ef83",
};

const app = document.getElementById("app");
const status = document.getElementById("status");
const footer = document.getElementById("footer");

let account = null;

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[ch]));
}

function provider() {
  return window.ethereum || null;
}

async function rpc(method, params) {
  const res = await fetch(RPC, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
  });
  const data = await res.json();
  if (data.error) throw new Error(data.error.message || "RPC error");
  return data.result;
}

function bnb(weiHex) {
  const wei = BigInt(weiHex);
  const whole = wei / 10n ** 18n;
  const frac = (wei % 10n ** 18n).toString().padStart(18, "0").slice(0, 4);
  return `${whole}.${frac}`;
}

async function chainId() {
  const eth = provider();
  if (!eth) return null;
  return eth.request({ method: "eth_chainId" });
}

async function connect() {
  const eth = provider();
  if (!eth) {
    account = null;
    return;
  }
  const accounts = await eth.request({ method: "eth_requestAccounts" });
  account = accounts[0] || null;
  const current = await chainId();
  if (current !== CHAIN_ID) await switchChain();
}

async function switchChain() {
  const eth = provider();
  if (!eth) return;
  try {
    await eth.request({ method: "wallet_switchEthereumChain", params: [{ chainId: CHAIN_ID }] });
  } catch (error) {
    if (error.code !== 4902) throw error;
    await eth.request({
      method: "wallet_addEthereumChain",
      params: [{
        chainId: CHAIN_ID,
        chainName: "BNB Smart Chain Testnet",
        nativeCurrency: { name: "tBNB", symbol: "tBNB", decimals: 18 },
        rpcUrls: [RPC],
        blockExplorerUrls: ["https://testnet.bscscan.com"],
      }],
    });
  }
}

function word(value) {
  return BigInt(value).toString(16).padStart(64, "0");
}

function encodeString(text) {
  const bytes = new TextEncoder().encode(text);
  const chunks = Math.ceil(bytes.length / 32) || 1;
  let hex = "";
  for (const byte of bytes) hex += byte.toString(16).padStart(2, "0");
  return word(bytes.length) + hex.padEnd(chunks * 64, "0");
}

function encodeTwoStrings(left, right) {
  const a = encodeString(left);
  const b = encodeString(right);
  const offA = 64;
  const offB = 64 + a.length / 2;
  return word(offA) + word(offB) + a + b;
}

function nameState(raw) {
  const name = raw.trim().toLowerCase().replace(/\.(quantum|pqc)$/, "");
  if (!name) return { ok: false, text: "Type a name." };
  if (!NAME.test(name)) return { ok: false, text: "Use a–z, 0–9 and hyphens. No hyphen at either end. 32 characters max." };
  return { ok: true, name, text: `${name}.quantum` };
}

async function programs() {
  const res = await fetch(PROGRAMS_URL, { cache: "no-store" });
  if (!res.ok) throw new Error("The contract registry did not answer.");
  const data = await res.json();
  const byKey = Object.fromEntries((data.programs || []).map((row) => [row.key, row.address]));
  return byKey;
}

async function sendTx(to, data) {
  const eth = provider();
  const hash = await eth.request({
    method: "eth_sendTransaction",
    params: [{ from: account, to, data }],
  });
  for (let i = 0; i < 40; i += 1) {
    const receipt = await rpc("eth_getTransactionReceipt", [hash]);
    if (receipt) {
      if (Number(receipt.status) !== 1) throw new Error("The transaction reverted.");
      return hash;
    }
    await new Promise((resolve) => setTimeout(resolve, 1500));
  }
  return hash;
}

async function paint() {
  const eth = provider();
  const current = eth && account ? await chainId() : null;
  const onBsc = current === CHAIN_ID;
  let balance = null;
  let registry = {};
  if (account && onBsc) {
    try {
      balance = bnb(await rpc("eth_getBalance", [account, "latest"]));
    } catch {
      balance = "unavailable";
    }
  }
  try {
    registry = await programs();
  } catch {
    registry = {};
  }
  const names = registry.names;
  const token = registry.token;
  const drip = registry.drip;
  const live = Boolean(names && token && drip);

  status.innerHTML = account
    ? `<span class="nexq-badge ${onBsc ? "nexq-badge--success" : "nexq-badge--neutral"}">${onBsc ? "BSC testnet" : "Wrong network"}</span>`
    : `<span class="nexq-badge nexq-badge--neutral">Wallet</span>`;

  app.innerHTML = `<section class="pq-hero">
      <p class="nexq-eyebrow">BNB Smart Chain testnet · chain id 97</p>
      <h1>A .quantum name, on BSC.</h1>
      <p class="pq-lede">${live
        ? `Registration calls the name contract. It costs 1 NEXQ. Claim 10 NEXQ from the testnet drip first. An ML-DSA-44 account still cannot sign here until precompile <code>0x71</code> has code.`
        : `The name contract is not in the registry yet, so this page will not send a registration.`}</p>
    </section>
    <section class="nexq-panel pq-card">
      <div class="pq-card-head">
        <div>
          <p class="nexq-eyebrow">Wallet</p>
          <h2>${account ? esc(account) : "No wallet connected"}</h2>
        </div>
        <button class="nexq-button nexq-button--primary" id="connect" type="button">${account ? (onBsc ? "Connected" : "Switch to BSC testnet") : "Connect wallet"}</button>
      </div>
      <p>${eth ? "" : "This browser has no injected wallet. Install one that speaks EIP-1193, then connect."}</p>
      <dl class="ex-rows">
        <div class="nexq-data-row"><dt>Network</dt><dd>${onBsc ? "BNB Smart Chain testnet" : account ? `Chain ${esc(current)}` : "Not connected"}</dd></div>
        <div class="nexq-data-row"><dt>Balance</dt><dd class="num">${balance === null ? "—" : `${esc(balance)} tBNB`}</dd></div>
        <div class="nexq-data-row"><dt>Name contract</dt><dd class="mono">${names ? esc(names) : "Not deployed"}</dd></div>
        <div class="nexq-data-row"><dt>$NEXQ</dt><dd class="mono">${token ? esc(token) : "Not deployed"}</dd></div>
      </dl>
    </section>
    <section class="nexq-panel pq-card">
      <div class="pq-card-head"><div><p class="nexq-eyebrow">Name</p><h2>Check a label</h2></div></div>
      <form class="pq-form" id="name-form">
        <label class="nexq-field">Name
          <span class="pq-name-input">
            <input class="nexq-input" id="name" name="name" autocomplete="off" spellcheck="false" placeholder="alice">
            <span>.quantum</span>
          </span>
        </label>
        <p class="nexq-field-hint" id="name-hint">Letters, numbers and hyphens.</p>
        <button class="nexq-button nexq-button--secondary" type="submit">${live ? "Check and register" : "Check name"}</button>
      </form>
    </section>
    <section class="pq-links">
      <a href="https://flap.sh" target="_blank" rel="noopener">Flap ↗</a>
      <a href="https://four.meme" target="_blank" rel="noopener">Four.meme ↗</a>
      <a href="https://www.pinksale.finance" target="_blank" rel="noopener">PinkSale lock ↗</a>
      <a href="https://testnet.bscscan.com" target="_blank" rel="noopener">BscScan testnet ↗</a>
    </section>`;

  document.getElementById("connect").addEventListener("click", async () => {
    try {
      if (!account) await connect();
      else if ((await chainId()) !== CHAIN_ID) await switchChain();
      await paint();
    } catch (error) {
      status.innerHTML = `<span class="nexq-badge nexq-badge--neutral">Wallet error</span>`;
      document.getElementById("name-hint").textContent = error.message || "The wallet rejected the request.";
    }
  });

  document.getElementById("name-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const hint = document.getElementById("name-hint");
    const result = nameState(document.getElementById("name").value);
    if (!result.ok) {
      hint.textContent = result.text;
      hint.className = "nexq-field-error";
      return;
    }
    if (!live || !onBsc || !account) {
      hint.textContent = live ? "Connect a wallet on BSC testnet before registering." : `${result.text} is a valid label. The name contract is not deployed.`;
      hint.className = "nexq-field-hint";
      return;
    }
    hint.className = "nexq-field-hint";
    hint.textContent = "Checking the registry…";
    try {
      const data = SEL.available + encodeTwoStrings(result.name, "quantum");
      const available = await rpc("eth_call", [{ to: names, data }, "latest"]);
      if (BigInt(available) === 0n) {
        hint.textContent = `${result.name}.quantum is already registered.`;
        hint.className = "nexq-field-error";
        return;
      }
      const who = word(account);
      const already = await rpc("eth_call", [{ to: drip, data: SEL.claimed + who }, "latest"]);
      if (BigInt(already) === 0n) {
        hint.textContent = "Claiming 10 NEXQ from the drip…";
        await sendTx(drip, SEL.claim);
      }
      const price = BigInt(await rpc("eth_call", [{ to: names, data: SEL.price }, "latest"]));
      const allowed = BigInt(await rpc("eth_call", [{ to: token, data: SEL.allowance + who + word(names) }, "latest"]));
      if (allowed < price) {
        hint.textContent = "Approving 1 NEXQ…";
        await sendTx(token, SEL.approve + word(names) + word(price));
      }
      hint.textContent = "Registering the name…";
      const hash = await sendTx(names, SEL.register + encodeTwoStrings(result.name, "quantum"));
      hint.textContent = `${result.name}.quantum is registered. ${hash}`;
    } catch (error) {
      hint.textContent = error.message || "The registration failed.";
      hint.className = "nexq-field-error";
    }
  });
}

footer.innerHTML = `<p>Quantum IDs on BNB Smart Chain testnet. Registration spends 1 NEXQ. The ML-DSA-44 precompile has no code on the public testnet yet, so a post-quantum account cannot sign. $NEXQ launches on Flap and Four.meme, with liquidity locked on PinkSale.</p>`;

if (provider()) {
  provider().on?.("accountsChanged", (accounts) => {
    account = accounts[0] || null;
    paint();
  });
  provider().on?.("chainChanged", () => paint());
}

paint();
