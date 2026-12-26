/**
 * AIreceptionists.cc Free Interactive Missed-Call Revenue-Loss & AI Receptionist ROI Calculator Loader
 * License: MIT | Zero cookies | Auto-resizing responsive iframe
 *
 * Usage:
 *   <div data-aireceptionists-roi data-vertical="hvac" data-theme="light" data-source="your-site"></div>
 *   <script src="https://aireceptionists.cc/widget/missed-call-roi.js" async></script>
 *
 * Optional attributes:
 *   data-vertical : hvac | dental | law-firms | medspa | plumbing | roofing | auto-repair | veterinary | real-estate | chiro-pt | accounting | insurance | salons
 *   data-missed   : initial missed calls per week (2..60)
 *   data-ticket   : initial average job / patient / case value in USD (100..5000)
 *   data-close    : initial close rate % (10..70)
 *   data-calls    : initial monthly inbound calls (50..1000)
 *   data-rows     : matched AI receptionists shown (1..5, default 3)
 *   data-theme    : light | dark | auto (default light)
 *   data-source   : your blog, newsletter, or agency slug for attribution
 *   data-lock     : "1" to hide the vertical switcher and keep one fixed industry preset
 */
(function () {
  "use strict";

  var scriptEl = document.currentScript;
  var origin = "https://aireceptionists.cc";
  if (scriptEl && scriptEl.src) {
    try {
      origin = new URL(scriptEl.src).origin;
    } catch (_) {
      origin = "https://aireceptionists.cc";
    }
  }

  var framesById = {};
  var seq = 0;

  function cleanSource(raw) {
    if (!raw) {
      try {
        return (window.location.hostname || "embed").replace(/^www\./, "").replace(/[^a-z0-9.-]/gi, "").slice(0, 48);
      } catch (_) {
        return "embed";
      }
    }
    return String(raw).toLowerCase().replace(/[^a-z0-9._-]/g, "").slice(0, 48) || "embed";
  }

  function mount(host) {
    if (!host || host.getAttribute("data-aireceptionists-mounted") === "1") return;
    host.setAttribute("data-aireceptionists-mounted", "1");

    var frameId = "rcroi_" + (++seq) + "_" + Math.random().toString(36).slice(2, 7);
    var qs = new URLSearchParams();
    var attrs = [
      ["vertical", host.getAttribute("data-vertical") || host.getAttribute("vertical") || "hvac"],
      ["missed", host.getAttribute("data-missed") || host.getAttribute("missed")],
      ["ticket", host.getAttribute("data-ticket") || host.getAttribute("ticket")],
      ["close", host.getAttribute("data-close") || host.getAttribute("close")],
      ["calls", host.getAttribute("data-calls") || host.getAttribute("calls")],
      ["rows", host.getAttribute("data-rows") || host.getAttribute("rows") || "3"],
      ["theme", host.getAttribute("data-theme") || host.getAttribute("theme") || "light"],
      ["source", cleanSource(host.getAttribute("data-source") || host.getAttribute("source"))],
      ["lock", host.getAttribute("data-lock") || host.getAttribute("lock")],
      ["frameId", frameId]
    ];
    for (var i = 0; i < attrs.length; i++) {
      if (attrs[i][1]) qs.set(attrs[i][0], attrs[i][1]);
    }

    var iframe = document.createElement("iframe");
    iframe.src = origin + "/embed/missed-call-roi?" + qs.toString();
    iframe.title = "Interactive Missed-Call Revenue Loss & AI Receptionist ROI Calculator";
    iframe.loading = "lazy";
    iframe.style.width = "100%";
    iframe.style.minHeight = "560px";
    iframe.style.height = "620px";
    iframe.style.border = "1px solid #e2e8e5";
    iframe.style.borderRadius = "12px";
    iframe.style.display = "block";
    iframe.style.background = "transparent";
    iframe.setAttribute("allowtransparency", "true");

    framesById[frameId] = iframe;
    host.innerHTML = "";
    host.appendChild(iframe);
  }

  function mountAll() {
    var nodes = document.querySelectorAll("[data-aireceptionists-roi], missed-call-roi-calculator");
    for (var i = 0; i < nodes.length; i++) mount(nodes[i]);
  }

  window.addEventListener("message", function (ev) {
    if (!ev || ev.origin !== origin || !ev.data || ev.data.type !== "aireceptionists-roi-height") return;
    var iframe = framesById[ev.data.id];
    var h = Number(ev.data.height);
    if (iframe && isFinite(h) && h >= 320 && h <= 1600) {
      iframe.style.height = Math.ceil(h + 2) + "px";
    }
  });

  if (typeof window.customElements !== "undefined" && !window.customElements.get("missed-call-roi-calculator")) {
    try {
      var El = function () {
        return Reflect.construct(HTMLElement, [], El);
      };
      El.prototype = Object.create(HTMLElement.prototype);
      El.prototype.connectedCallback = function () {
        mount(this);
      };
      window.customElements.define("missed-call-roi-calculator", El);
    } catch (_) {
      // Custom element optional; data-attribute mounting handles all browsers.
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountAll);
  } else {
    mountAll();
  }
})();
