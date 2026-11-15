# Ryse landing site

Public marketing + policy site for **myryse.in** (the app lives separately at app.myryse.in).

Static HTML — deploys to Azure Static Web App from the `beyondraahul/ryselanding` GitHub repo.

## Deploy config (Azure Static Web App)
- App location: `/`
- Api location: (empty)
- Output location: (empty)

## Pages
`index.html` · `about.html` · `contact.html` · `privacy.html` · `terms.html` · `refund.html`
Shared: `styles.css`, `staticwebapp.config.json`

## Business details baked in
- Name: Ryse Technologies
- Address: Siddharthpooram Phase 1, Gidhauli, Mughalsarai, Chandauli, Uttar Pradesh 232101, India
- Udyam Registration No.: UDYAM-UP-19-0047002
- Phone: +91 98384 83048, +91 99194 83048
- Email: support@myryse.in

> If you operate under a registered legal/GST entity name (Pvt Ltd / proprietorship),
> add that exact name alongside "Ryse" in about.html, privacy.html, terms.html and
> refund.html before submitting to the payment gateway for review.

## Update flow
Edit files → commit to `main` → GitHub Actions redeploys automatically (~1–2 min).
