# 🔍 TechStack Detector

Et omfattende JavaScript-script til at identificere teknologier, CMS, frameworks og tredjepartsservices på enhver hjemmeside direkte fra browserens developer console.

## 🚀 Hurtig Start

1. Åbn den hjemmeside du vil analysere
2. Åbn browserens Developer Console:
   - **Windows/Linux**: `F12` eller `Ctrl + Shift + I`
   - **Mac**: `Cmd + Option + I`
3. Naviger til **Console**-fanen
4. Kopier hele indholdet fra `tech-stack-detector.js`
5. Paste det i konsollen og tryk **Enter**

## 📊 Hvad detekteres?

### 🏗️ Content Management Systems (CMS)
- WordPress
- Drupal
- Joomla
- Statamic
- Umbraco
- Shopify
- Wix
- Squarespace
- Webflow
- Magento
- Ghost
- Contentful (Headless CMS)

### ⚛️ Frontend Frameworks
- React
- Vue.js
- Angular / AngularJS
- jQuery (med version)
- Next.js
- Nuxt.js
- Svelte

### 📚 Libraries & UI Frameworks
- Bootstrap
- Tailwind CSS
- Font Awesome
- Google Fonts

### 📊 Analytics & Tracking
- Google Analytics (Universal Analytics)
- Google Analytics 4 (gtag.js)
- Google Tag Manager
- Hotjar
- Mixpanel
- Segment
- Matomo / Piwik

### 🎯 Marketing & Conversion Tools
- Facebook Pixel
- LinkedIn Insight Tag
- Twitter Pixel
- TikTok Pixel
- Google Ads
- Cookiebot (Cookie Consent)
- OneTrust (Cookie Consent)
- CookieYes (Cookie Consent)
- Intercom (Chat/Support)
- Drift (Chat)
- Zendesk (Support)
- HubSpot

### 🔧 Andre Teknologier
- **CDN/Security**: Cloudflare
- **Payment**: Stripe, PayPal
- **Video**: YouTube, Vimeo Player
- **Maps**: Google Maps, Mapbox
- **Security**: Google reCAPTCHA

### 🏷️ Metadata
- Meta generator tags
- Open Graph tags (social media)
- Twitter Card tags

### 💬 HTML Analyse
- Interessante HTML kommentarer
- CDN scripts
- HTTP headers (hvis CORS tillader det)

## 📖 Output Eksempel

Scriptet viser en farvekodet, struktureret rapport i konsollen:

```
═══════════════════════════════════════════════════════
📋 TECHSTACK DETECTOR - RAPPORT
═══════════════════════════════════════════════════════
🌐 URL: https://example.com
⏰ Tidspunkt: 23.11.2025 14:30:00
═══════════════════════════════════════════════════════

🏗️  CONTENT MANAGEMENT SYSTEM (CMS)
───────────────────────────────────────────────────────
✓ WordPress
  Confidence: Høj
  Indikatorer: wp-content, wp-includes, eller meta generator tag

⚛️  FRONTEND FRAMEWORKS
───────────────────────────────────────────────────────
✓ React
  Confidence: Høj
  Indikatorer: window.React, data-react attributes, eller react div

✓ jQuery v3.6.0
  Confidence: Høj
  Indikatorer: window.jQuery eller window.$

📊 ANALYTICS & TRACKING
───────────────────────────────────────────────────────
✓ Google Analytics 4 (gtag.js)
  Confidence: Høj
  Indikatorer: window.gtag eller gtag.js script

...
```

## 💡 Avanceret Brug

Efter scriptet kører, er alle data gemt i `window.techStackFindings`:

```javascript
// Få alle data som JSON
console.log(JSON.stringify(window.techStackFindings, null, 2));

// Få kun CMS information
console.log(window.techStackFindings.cms);

// Få kun analytics tools
console.log(window.techStackFindings.analytics);

// Gem resultatet til fil (copy-paste fra konsollen)
copy(JSON.stringify(window.techStackFindings, null, 2));
```

## 🔒 Privacy & Sikkerhed

Dette script:
- Kører kun lokalt i din browser
- Sender ingen data til eksterne servere
- Læser kun offentligt tilgængelig information fra hjemmesiden
- Modificerer ikke hjemmesidens indhold

## ⚠️ Begrænsninger

1. **HTTP Headers**: På grund af CORS-restriktioner kan mange HTTP headers ikke læses via JavaScript. Scriptet vil vise en advarsel hvis headers er blokeret.

2. **Tailwind CSS**: Detektering af Tailwind CSS er baseret på utility-klasser og kan give falske positiver, da andre frameworks bruger lignende navngivning.

3. **Dynamisk indhold**: Nogle teknologier der loader asynkront kan ikke detekteres hvis de ikke er loadet når scriptet kører.

## 🛠️ Teknisk Information

- **Sprog**: Vanilla JavaScript (ES6+)
- **Dependencies**: Ingen - kører i alle moderne browsere
- **Størrelse**: ~30 KB (fuldt kommenteret)
- **Performance**: Hurtig analyse (<1 sekund for de fleste sites)

## 📝 Brugssituationer

Perfekt til:
- Konkurrentanalyse (hvilke teknologier bruger de?)
- Website audits
- Tech stack research
- Teknisk due diligence
- Læring (hvordan er populære sites bygget?)
- SEO analyse (tracking scripts, meta tags, etc.)

## 🤝 Bidrag

Dette er et open-source værktøj. Forslag til forbedringer eller nye detektioner er velkomne!

### Tilføj ny teknologi-detektion:

1. Find en unik indikator (window-variabel, script URL, HTML pattern, etc.)
2. Tilføj check i den relevante funktion
3. Test på et site der bruger teknologien

## 📄 Licens

Dette projekt er frit tilgængeligt til brug.

---

**Made with ❤️ for web developers**
