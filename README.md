# Quantum IDs

The Quantum ID app. Mint and manage `.quantum` names, Falcon-512 keys, and the ID wallets.

Live target: [id.bb84.live](https://id.bb84.live). Chain calls go to `/api` on this site, and Vercel forwards them to `https://bb84.fun/api`. That API only allows a browser to call it directly from `https://id.bb84.sh`, so the proxy is what lets this copy run on your own domain.

```bash
npm install
npm run dev
```

Opens at http://localhost:5176.

```bash
npm run build
```

Deploy the `dist` folder on Vercel, then point `id.bb84.live` at that project. Client-side routes (`/home`, `/name/...`) fall back to `index.html`.
