/* ==========================================================================
   HG Roof Repair — Interactive Roof Anatomy & Bexar County Dispatch Logic
   Zero dependencies, progressive enhancement, accessible keyboard controls.
   ========================================================================== */

(() => {
  "use strict";

  const ROOF_ZONES = {
    shingles: {
      code: "ZONE 01 / 04 · ARCHITECTURAL & 3-TAB",
      title: "Wind-Damaged Shingles & Ridge Caps",
      price: "$350 – $850+",
      symptoms:
        "Missing or creased tabs after Texas wind gusts, exposed nail heads, lifted ridge caps, and localized granule washout along eaves.",
      method:
        "Color-matched architectural or 3-tab shingle lace-in, renailing loose decking transitions, and tight mastic seam sealing without stripping intact slopes.",
      vs:
        "Storm chasers quote $12,000–$18,000 for a whole-roof replacement when 90% of the field shingles still have years of life left.",
      issue: "Missing Shingles",
    },
    valley: {
      code: "ZONE 02 / 04 · VALLEYS, FLASHING & BOOTS",
      title: "Valley Seams, Chimney Flashing & Pipe Boots",
      price: "$350 – $850+",
      symptoms:
        "Ceiling stains appearing near interior walls, closets, or bathrooms during heavy rain — often driven by cracked neoprene pipe collars or open valley seams.",
      method:
        "Trace the actual moisture path in the attic, replace dried-out vent pipe boots, reset step and valley flashing, and seal transitions watertight.",
      vs:
        "A split $25 rubber pipe collar or lifted valley flashing never justifies a $12,000–$18,000 tear-off.",
      issue: "Active Ceiling Leak",
    },
    tile: {
      code: "ZONE 03 / 04 · CLAY & TERRACOTTA COURSES",
      title: "Cracked or Slipped Terracotta & Clay Tiles",
      price: "$350 – $850+",
      symptoms:
        "Broken barrel or flat tiles from foot traffic or falling oak limbs, slipped lower-eave courses, and crumbled ridge mortar exposing underlayment.",
      method:
        "Source matching terracotta or clay profiles, lift and repair localized underlayment beneath the break, reset slipped courses, and repoint mortar.",
      vs:
        "Clay and terracotta tiles are built to last decades; targeted tile and underlayment repair preserves the original San Antonio roofline.",
      issue: "Terracotta / Tile",
    },
    flat: {
      code: "ZONE 04 / 04 · LOW-SLOPE & ROLL ROOFING",
      title: "Flat Membrane Seams & Drainage Ponding",
      price: "$350 – $850+",
      symptoms:
        "Standing water after storms, blistered or open roll-roofing lap seams, cracked parapet flashing, and slow drips inside older homes or commercial bays.",
      method:
        "Dry and prep the low-slope membrane, torch or seal open seams, reinforce perimeter flashing, and clear or level localized drainage ponding spots.",
      vs:
        "Targeted flat-roof patchwork stops active ponding leaks quickly at a fraction of a full commercial or residential membrane replacement.",
      issue: "Flat Roof Ponding",
    },
  };

  const ZONE_ORDER = ["shingles", "valley", "tile", "flat"];

  // ------------------------------------------------------------------------
  // 1. Interactive Roof Cross-Section & Synchronized Zone Tabs
  // ------------------------------------------------------------------------
  const hotspots = Array.from(document.querySelectorAll(".svg-hotspot[data-zone]"));
  const zoneHighlights = Array.from(document.querySelectorAll(".roof-zone[data-zone-highlight]"));
  const tabs = Array.from(document.querySelectorAll(".zone-tab[data-zone]"));

  const diagCode = document.getElementById("diag-code");
  const diagTitle = document.getElementById("diag-title");
  const diagPrice = document.getElementById("diag-price");
  const diagSymptoms = document.getElementById("diag-symptoms");
  const diagMethod = document.getElementById("diag-method");
  const diagVs = document.getElementById("diag-vs");
  const diagQuoteBtn = document.getElementById("diag-quote-btn");

  function setActiveZone(zoneKey, focusTab = false) {
    const data = ROOF_ZONES[zoneKey];
    if (!data) return;

    hotspots.forEach((spot) => {
      const active = spot.dataset.zone === zoneKey;
      spot.classList.toggle("is-active", active);
      spot.setAttribute("aria-pressed", String(active));
    });

    zoneHighlights.forEach((layer) => {
      layer.classList.toggle("is-active", layer.dataset.zoneHighlight === zoneKey);
    });

    tabs.forEach((tab) => {
      const active = tab.dataset.zone === zoneKey;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
      if (active && focusTab) {
        tab.focus();
      }
    });

    if (diagCode) diagCode.textContent = data.code;
    if (diagTitle) diagTitle.textContent = data.title;
    if (diagPrice) diagPrice.textContent = data.price;
    if (diagSymptoms) diagSymptoms.textContent = data.symptoms;
    if (diagMethod) diagMethod.textContent = data.method;
    if (diagVs) diagVs.textContent = data.vs;
    if (diagQuoteBtn) diagQuoteBtn.dataset.issuePrefill = data.issue;
  }

  hotspots.forEach((spot) => {
    spot.addEventListener("click", () => {
      setActiveZone(spot.dataset.zone);
    });

    spot.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        setActiveZone(spot.dataset.zone);
      } else if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        const nextIndex = (ZONE_ORDER.indexOf(spot.dataset.zone) + 1) % ZONE_ORDER.length;
        const nextKey = ZONE_ORDER[nextIndex];
        setActiveZone(nextKey);
        const nextSpot = hotspots.find((h) => h.dataset.zone === nextKey);
        if (nextSpot) nextSpot.focus();
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        const prevIndex =
          (ZONE_ORDER.indexOf(spot.dataset.zone) - 1 + ZONE_ORDER.length) % ZONE_ORDER.length;
        const prevKey = ZONE_ORDER[prevIndex];
        setActiveZone(prevKey);
        const prevSpot = hotspots.find((h) => h.dataset.zone === prevKey);
        if (prevSpot) prevSpot.focus();
      }
    });
  });

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      setActiveZone(tab.dataset.zone);
    });

    tab.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        const nextIndex = (ZONE_ORDER.indexOf(tab.dataset.zone) + 1) % ZONE_ORDER.length;
        setActiveZone(ZONE_ORDER[nextIndex], true);
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        const prevIndex =
          (ZONE_ORDER.indexOf(tab.dataset.zone) - 1 + ZONE_ORDER.length) % ZONE_ORDER.length;
        setActiveZone(ZONE_ORDER[prevIndex], true);
      }
    });
  });

  // ------------------------------------------------------------------------
  // 2. Bexar County Area Pills, Issue Selector & Quote Form
  // ------------------------------------------------------------------------
  const areaButtons = Array.from(document.querySelectorAll(".pill-btn[data-area]"));
  const issueButtons = Array.from(document.querySelectorAll(".pill-btn[data-issue]"));
  const areaSelect = document.getElementById("quote-area");
  const issueSelect = document.getElementById("quote-issue");
  const quotePanel = document.getElementById("quote");
  const nameInput = document.getElementById("quote-name");
  const phoneInput = document.getElementById("quote-phone");
  const notesInput = document.getElementById("quote-notes");
  const quoteForm = document.getElementById("quote-form");
  const formError = document.getElementById("form-error");
  const quoteToast = document.getElementById("quote-toast");
  const toastTitle = document.getElementById("toast-title");
  const toastPreview = document.getElementById("toast-preview");
  const toastCopyAgain = document.getElementById("toast-copy-again");
  const toastMailto = document.getElementById("toast-mailto");

  let lastFormattedSummary = "";

  function selectArea(areaValue) {
    areaButtons.forEach((btn) => {
      const selected = btn.dataset.area === areaValue;
      btn.classList.toggle("is-selected", selected);
      btn.setAttribute("aria-pressed", String(selected));
    });
    if (areaSelect && areaSelect.value !== areaValue) {
      areaSelect.value = areaValue;
    }
  }

  function selectIssue(issueValue) {
    issueButtons.forEach((btn) => {
      const selected = btn.dataset.issue === issueValue;
      btn.classList.toggle("is-selected", selected);
      btn.setAttribute("aria-pressed", String(selected));
    });
    if (issueSelect && issueSelect.value !== issueValue) {
      issueSelect.value = issueValue;
    }
  }

  areaButtons.forEach((btn) => {
    btn.addEventListener("click", () => selectArea(btn.dataset.area));
  });

  issueButtons.forEach((btn) => {
    btn.addEventListener("click", () => selectIssue(btn.dataset.issue));
  });

  if (areaSelect) {
    areaSelect.addEventListener("change", () => selectArea(areaSelect.value));
  }

  if (issueSelect) {
    issueSelect.addEventListener("change", () => selectIssue(issueSelect.value));
  }

  // Prefill triggers from diagnostic card & 01–05 service ledger rows
  const prefillTriggers = Array.from(document.querySelectorAll("[data-issue-prefill]"));
  prefillTriggers.forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      const issue = trigger.dataset.issuePrefill;
      if (issue) {
        selectIssue(issue);
      }
      if (trigger.tagName === "BUTTON" && quotePanel) {
        event.preventDefault();
        quotePanel.scrollIntoView({ behavior: "smooth", block: "start" });
        if (nameInput) {
          window.setTimeout(() => nameInput.focus({ preventScroll: true }), 260);
        }
      }
    });
  });

  async function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Fall through to textarea fallback
      }
    }
    try {
      const helper = document.createElement("textarea");
      helper.value = text;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.select();
      const copied = document.execCommand("copy");
      document.body.removeChild(helper);
      return copied;
    } catch {
      return false;
    }
  }

  if (quoteForm) {
    quoteForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      const area = areaSelect ? areaSelect.value : "San Antonio";
      const issue = issueSelect ? issueSelect.value : "Roof Repair";
      const name = nameInput ? nameInput.value.trim() : "";
      const phone = phoneInput ? phoneInput.value.trim() : "";
      const notes = notesInput ? notesInput.value.trim() : "";
      const urgencyChecked = quoteForm.querySelector('input[name="urgency"]:checked');
      const urgency = urgencyChecked ? urgencyChecked.value : "Same-Day / Standard Repair Estimate";

      if (!name || !phone) {
        if (formError) {
          formError.textContent =
            "Please enter your name and callback phone number so Hugo can reach you.";
          formError.hidden = false;
        }
        if (!name && nameInput) {
          nameInput.focus();
        } else if (phoneInput) {
          phoneInput.focus();
        }
        return;
      }

      if (formError) {
        formError.hidden = true;
        formError.textContent = "";
      }

      const subject = `HG Roof Repair Request: ${issue} (${area})`;
      const summaryLines = [
        "HG Roof Repair — Estimate Request",
        "---------------------------------",
        `Homeowner: ${name}`,
        `Callback Phone: ${phone}`,
        `Area: ${area}`,
        `Repair Scope: ${issue}`,
        `Urgency: ${urgency}`,
        `Details: ${notes || "None provided"}`,
        "",
        "Direct Dispatch: (210) 396-0922 | hugoroofer8888@gmail.com",
      ];
      lastFormattedSummary = summaryLines.join("\n");

      const mailtoHref = `mailto:hugoroofer8888@gmail.com?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(lastFormattedSummary)}`;

      const copied = await copyToClipboard(lastFormattedSummary);

      if (toastPreview) toastPreview.textContent = lastFormattedSummary;
      if (toastMailto) toastMailto.href = mailtoHref;
      if (toastTitle) {
        toastTitle.textContent = copied
          ? "Repair summary copied & email drafted."
          : "Email drafted — copy the summary below or call directly.";
      }
      if (quoteToast) quoteToast.hidden = false;

      // Trigger mailto cleanly after rendering the confirmation state
      window.location.href = mailtoHref;
    });
  }

  if (toastCopyAgain) {
    toastCopyAgain.addEventListener("click", async () => {
      if (!lastFormattedSummary) return;
      const copied = await copyToClipboard(lastFormattedSummary);
      toastCopyAgain.textContent = copied ? "Copied" : "Copy failed";
      window.setTimeout(() => {
        toastCopyAgain.textContent = "Copy again";
      }, 2000);
    });
  }
})();
