# Missed-Call Revenue-Loss & AI-Receptionist ROI Calculator Widget

[![2027 HVAC Missed-Call ROI](https://aireceptionists.cc/embed/missed-call-roi.svg?vertical=hvac)](https://aireceptionists.cc/embed-calculator?vertical=hvac)

A free, zero-cookie, interactive **Missed-Call Revenue-Loss & AI-Receptionist ROI Calculator** embed widget designed for trade blogs, SMB newsletters, marketing agencies, WordPress sites, and open-source repositories.

- **Live interactive demo & configurator:** [aireceptionists.cc/embed-calculator](https://aireceptionists.cc/embed-calculator)
- **GitHub Pages live sandbox:** [founden-bot.github.io/missed-call-roi-widget](https://founden-bot.github.io/missed-call-roi-widget/)
- **Architecture & implementation walkthrough (DEV.to):** [Free Zero-Cookie Interactive Missed-Call ROI Calculator Widget](https://dev.to/aireceptionists/free-zero-cookie-interactive-missed-call-roi-calculator-widget-for-trade-blogs-smb-sites-mit-2329)
- **Interactive Hugging Face Space:** [huggingface.co/spaces/aireceptionists/missed-call-roi-widget](https://huggingface.co/spaces/aireceptionists/missed-call-roi-widget)
- **Internet Archive software mirror (v1.0.0):** [archive.org/details/aireceptionists-missed-call-roi-widget-v1](https://archive.org/details/aireceptionists-missed-call-roi-widget-v1)
- **CMS & vertical embed guide (Hashnode):** [How to Embed a Zero-Cookie Interactive Missed-Call ROI Calculator](https://aireceptionists.hashnode.dev/how-to-embed-a-zero-cookie-interactive-missed-call-roi-calculator-on-hvac-dental-legal-medspa-sites-mit)
- **Underlying open 2027 pricing dataset (CC BY 4.0):** [aireceptionists.cc/data](https://aireceptionists.cc/data) & [founden-bot/ai-receptionist-pricing](https://github.com/founden-bot/ai-receptionist-pricing)

## Quick Start

### 1. Auto-resizing HTML embed (WordPress, Webflow, Ghost, Shopify, plain HTML)

```html
<div data-aireceptionists-roi data-vertical="hvac" data-theme="light" data-source="your-site"></div>
<script src="https://aireceptionists.cc/widget/missed-call-roi.js" async></script>
```


Pinned immutable jsDelivr CDN mirror (v1.0.0):

```html
<div data-aireceptionists-roi data-vertical="hvac" data-theme="light" data-source="your-site"></div>
<script src="https://cdn.jsdelivr.net/gh/founden-bot/missed-call-roi-widget@v1.0.0/widget/missed-call-roi.js" async></script>
```

Also registers a native custom element:

```html
<missed-call-roi-calculator vertical="dental" theme="auto" source="your-dental-blog"></missed-call-roi-calculator>
<script src="https://aireceptionists.cc/widget/missed-call-roi.js" async></script>
```

### 2. Zero-script standalone iframe (Squarespace, Wix, Notion)

```html
<iframe
  src="https://aireceptionists.cc/embed/missed-call-roi?vertical=law-firms&theme=light&source=your-site"
  title="Missed-Call ROI Calculator: Law Firms"
  width="100%"
  height="580"
  loading="lazy"
  style="border:1px solid #e2e8e5;border-radius:12px"
></iframe>
```

### 3. Live SVG benchmark card for email newsletters (Substack, Beehiiv, ConvertKit) & Markdown

Email clients strip iframes and scripts. Embed a live-calculated SVG card that links straight into the pre-filled interactive calculator:

```html
<a href="https://aireceptionists.cc/tools/missed-call-roi?vertical=medspa&utm_source=your-newsletter&utm_medium=newsletter_card" target="_blank" rel="noopener">
  <img src="https://aireceptionists.cc/embed/missed-call-roi.svg?vertical=medspa" alt="2027 Medspa Missed-Call ROI Benchmark" width="680" style="max-width:100%;height:auto;border:0;border-radius:12px" />
</a>
```

### 4. React / Next.js & WordPress Shortcode

- **React / Next.js:** copy [`examples/react/MissedCallRoiWidget.tsx`](./examples/react/MissedCallRoiWidget.tsx)
- **WordPress shortcode:** copy [`examples/wordpress/missed-call-roi-shortcode.php`](./examples/wordpress/missed-call-roi-shortcode.php) and use `[missed_call_roi vertical="hvac" theme="light"]`

## High-Spend Vertical Presets (13 SMB Trades)

Visitors can switch industries and adjust all four sliders (missed calls/week, average job/patient/case value, close rate %, and monthly inbound calls) live inside the widget. Healthcare verticals automatically prioritize plans that state a signed HIPAA BAA.

| Vertical | `data-vertical` | Default Missed / Wk | Default Avg Value | Default Calls / Mo | Standalone Embed |
|---|---|---:|---:|---:|---|
| **HVAC** | `hvac` | 12 | $600 | 350 | [Live HVAC widget](https://aireceptionists.cc/embed/missed-call-roi?vertical=hvac) |
| **Dental (HIPAA BAA)** | `dental` | 12 | $500 | 400 | [Live Dental widget](https://aireceptionists.cc/embed/missed-call-roi?vertical=dental) |
| **Law Firms** | `law-firms` | 8 | $2,500 | 250 | [Live Law Firm widget](https://aireceptionists.cc/embed/missed-call-roi?vertical=law-firms) |
| **Medspas (HIPAA BAA)** | `medspa` | 10 | $450 | 300 | [Live Medspa widget](https://aireceptionists.cc/embed/missed-call-roi?vertical=medspa) |
| **Plumbing** | `plumbing` | 10 | $450 | 300 | [Live Plumbing widget](https://aireceptionists.cc/embed/missed-call-roi?vertical=plumbing) |
| **Roofing** | `roofing` | 8 | $1,500 | 250 | [Live Roofing widget](https://aireceptionists.cc/embed/missed-call-roi?vertical=roofing) |
| **Auto Repair** | `auto-repair` | 12 | $550 | 350 | [Live Auto Repair widget](https://aireceptionists.cc/embed/missed-call-roi?vertical=auto-repair) |
| **Veterinary** | `veterinary` | 12 | $250 | 400 | [Live Veterinary widget](https://aireceptionists.cc/embed/missed-call-roi?vertical=veterinary) |
| **Real Estate** | `real-estate` | 8 | $3,000 | 250 | [Live Real Estate widget](https://aireceptionists.cc/embed/missed-call-roi?vertical=real-estate) |
| **Chiropractic & PT (HIPAA BAA)** | `chiro-pt` | 8 | $450 | 250 | [Live Chiro widget](https://aireceptionists.cc/embed/missed-call-roi?vertical=chiro-pt) |
| **Accounting & CPA** | `accounting` | 8 | $1,800 | 250 | [Live Accounting widget](https://aireceptionists.cc/embed/missed-call-roi?vertical=accounting) |
| **Insurance** | `insurance` | 10 | $1,200 | 300 | [Live Insurance widget](https://aireceptionists.cc/embed/missed-call-roi?vertical=insurance) |
| **Salons & Spas** | `salons` | 12 | $150 | 300 | [Live Salon widget](https://aireceptionists.cc/embed/missed-call-roi?vertical=salons) |


### Standalone Vertical Demo Pages (Copy-Paste Ready)

- **HVAC:** [presets/hvac.html](./presets/hvac.html) ([Live demo](https://founden-bot.github.io/missed-call-roi-widget/presets/hvac.html))
- **Dental (HIPAA BAA):** [presets/dental.html](./presets/dental.html) ([Live demo](https://founden-bot.github.io/missed-call-roi-widget/presets/dental.html))
- **Law Firms:** [presets/law-firms.html](./presets/law-firms.html) ([Live demo](https://founden-bot.github.io/missed-call-roi-widget/presets/law-firms.html))
- **Medspas (HIPAA BAA):** [presets/medspa.html](./presets/medspa.html) ([Live demo](https://founden-bot.github.io/missed-call-roi-widget/presets/medspa.html))

## Configuration Attributes

| Attribute / Query Param | Values | Default | Notes |
|---|---|---|---|
| `data-vertical` / `vertical` | Any slug above | `hvac` | Loads editable starting inputs and industry-matched AI plans |
| `data-missed` / `missed` | `2..60` | Preset default | Initial missed calls per week |
| `data-ticket` / `ticket` | `100..5000` | Preset default | Initial average job, patient, or case value (USD) |
| `data-close` / `close` | `10..70` | Preset default | Initial booking or close rate on answered calls (%) |
| `data-calls` / `calls` | `50..1000` | Preset default | Initial total monthly inbound calls |
| `data-rows` / `rows` | `1..5` | `3` | Number of matched AI receptionists shown |
| `data-theme` / `theme` | `light`, `dark`, `auto` | `light` | `auto` follows `prefers-color-scheme` |
| `data-lock` / `lock` | `1` | off | Hides the vertical switcher so readers stay in one industry |
| `data-source` / `source` | slug | Host domain | Attribution tag carried into outbound comparison links |

## Security, Privacy & Licensing

- **Zero cookies & zero third-party trackers:** the embedded frame enforces `default-src 'none'; script-src 'self'; form-action 'none'; frame-ancestors *`. All slider calculations happen locally in the browser.
- **License:** Widget code is **MIT**; underlying 2027 published AI receptionist pricing dataset is **CC BY 4.0** ([AIreceptionists.cc/data](https://aireceptionists.cc/data)).

## Related Open Data & AI-Assistant Tools (CC BY 4.0)

- **268-Vendor Pricing, HIPAA BAA & CRM Dataset (449 Q&As, 14 CSVs):** [github.com/founden-bot/ai-receptionist-pricing](https://github.com/founden-bot/ai-receptionist-pricing) · [Zenodo DOI 10.5281/zenodo.25645997](https://doi.org/10.5281/zenodo.25645997)
- **Interactive CRM & HIPAA BAA Finder (Hugging Face Space):** [aireceptionists/ai-receptionist-crm-hipaa-finder](https://huggingface.co/spaces/aireceptionists/ai-receptionist-crm-hipaa-finder)
- **Free Zero-Auth MCP Server (31 tools for Claude, Cursor, ChatGPT):** `https://aireceptionists.cc/api/mcp` ([OpenAPI 3.1](https://aireceptionists.cc/openapi.json) · [llms.txt](https://aireceptionists.cc/llms.txt))

## Companion Free PBX Audio Converter

Setting up phone greetings or holiday prompts alongside your AI receptionist? Use our offline MIT converter for 24 PBX systems (8 kHz PCM, G.711 u-law/A-law WAV, 16 kHz WAV, Asterisk `.ulaw`/`.alaw`/`.sln16`): [Firefox Add-on (Mozilla Add-ons)](https://addons.mozilla.org/addon/pbx-audio-converter-24-system/) | [Browser Converter](https://aireceptionists.cc/phone-audio-converter?utm_source=github&utm_medium=readme&utm_campaign=missed_call_roi_widget) | [founden-bot/pbx-prompt-converter](https://github.com/founden-bot/pbx-prompt-converter).
