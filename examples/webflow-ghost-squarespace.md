# CMS & Newsletter Installation Guide (Zero-Cookie Missed-Call ROI Widget)

Customize your vertical preset, starting numbers, and light/dark theme at [aireceptionists.cc/embed-calculator](https://aireceptionists.cc/embed-calculator).

## WordPress (Gutenberg or Elementor)

1. Add a **Custom HTML** block where you want the calculator to appear.
2. Paste:

```html
<div data-aireceptionists-roi data-vertical="hvac" data-theme="light" data-source="your-wordpress-site"></div>
<script src="https://aireceptionists.cc/widget/missed-call-roi.js" async></script>
```

Prefer a reusable shortcode? Copy `examples/wordpress/missed-call-roi-shortcode.php` into your site's Code Snippets plugin or `wp-content/mu-plugins/` and use `[missed_call_roi vertical="dental" theme="light"]`.

## Webflow, Ghost & Shopify

- **Webflow:** Drag a **Code Embed** element into your blog template or page and paste the 2-line script snippet above.
- **Ghost:** Type `/html` inside the post editor to insert an **HTML card** and paste the 2-line script snippet.
- **Shopify:** Add a **Custom Liquid** section to your page template and paste the 2-line script snippet.

## Squarespace, Wix & Notion (Zero-Script Iframe)

If your plan strips `<script>` tags, paste the standalone responsive iframe (sliders and vertical presets still work live inside the frame):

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

## Substack, Beehiiv, ConvertKit & Mailchimp Newsletters

Email clients strip interactive frames. Paste a live-calculated SVG benchmark card (see all 13 verticals in `examples/newsletter/substack-beehiiv-cards.html`):

```html
<a href="https://aireceptionists.cc/tools/missed-call-roi?vertical=medspa&utm_source=your-newsletter&utm_medium=newsletter_card" target="_blank" rel="noopener">
  <img src="https://aireceptionists.cc/embed/missed-call-roi.svg?vertical=medspa" alt="2027 Medspa Missed-Call ROI Benchmark" width="680" style="max-width:100%;height:auto;border:0;border-radius:12px" />
</a>
```
