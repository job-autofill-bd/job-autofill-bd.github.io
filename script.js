/**
 * Universal Job Autofiller (UJA) — Interactive Scripts, Download & Free License Request
 */

const UJA_DOWNLOAD_CONFIG = {
  installerUrl: "https://drive.google.com/file/d/1wRJF6GFSB4QO_WZNCIfENmhchub3WmMl/view?usp=sharing",
  portableUrl: "",
  version: "v1.0.0 (RC3)",
};

const UJA_CONTACT_CONFIG = {
  whatsappDigits: "8801714796566",
  whatsappDisplay: "+880 1714-796566",
  email: "youngsunsonsignup@gmail.com",
};

const I18N = {
  en: {
    badge: "Windows 10/11 (64-bit) • 3-Day Free Trial • Offline AES-256-GCM",
    heroTitle: 'Auto-Fill <span class="gradient-text">TeleTalk, Bank &amp; Career</span> Forms in Seconds',
    heroLead:
      "Stop re-typing long application forms repeatedly. Universal Job Autofiller imports your PDF CV or Applicant Copy, checks circular age & degree eligibility, and fills TeleTalk, Bangladesh Bank, Private Bank, BDJobs, Google Forms, and offline PDFs safely before you review and submit.",
    heroBtnDownload: "Download for Windows (Google Drive)",
    heroBtnGuide: "View Plans (From ৳100)",
    portalsTitle: "Supported Job Portals & Offline Forms",
    featuresTitle: "Built for Real Job Applicants in Bangladesh & Beyond",
    screenshotsTitle: "Inside Universal Job Autofiller (Software Preview)",
    stepsTitle: "From PDF Import to Ready-to-Submit in 4 Steps",
    downloadTitle: "Download Universal Job Autofiller v1.0.0",
    pricingTitle: "3-Day Free Trial & Offline License Plans",
    faqTitle: "Frequently Asked Questions (FAQ)",
  },
  bn: {
    badge: "Windows 10/11 (64-bit) • ৩ দিন ফ্রি ট্রায়াল • লোকাল AES-256-GCM",
    heroTitle: 'টেলিটক, বাংলাদেশ ব্যাংক ও চাকরির ফরম পূরণ করুন <span class="gradient-text">কয়েক সেকেন্ডে</span>',
    heroLead:
      "বারবার দীর্ঘ চাকরির আবেদন ফরম টাইপ করার ঝামেলা শেষ। পূর্ববর্তী টেলিটক Applicant Copy বা CV PDF থেকে এক ক্লিকে প্রোফাইল তৈরি করে TeleTalk, Bangladesh Bank, DBBL, BRAC Taleo, BDJobs, Google Forms এবং অফলাইন PDF ফরম নির্ভুলভাবে পূরণ করুন—আর নিজে যাচাই করে নিরাপদে Submit দিন।",
    heroBtnDownload: "উইন্ডোজ ডাউনলোড (Google Drive)",
    heroBtnGuide: "লাইসেন্স প্ল্যান দেখুন (৳১০০ থেকে)",
    portalsTitle: "সমর্থিত চাকরির পোর্টাল ও অফলাইন পিডিএফ ফর্ম",
    featuresTitle: "কেন Universal Job Autofiller ব্যবহার করবেন?",
    screenshotsTitle: "সফটওয়্যার ইন্টারফেস প্রিভিউ (স্ক্রিনশট)",
    stepsTitle: "মাত্র ৪ ধাপে ফর্ম পূরণের সম্পূর্ণ প্রক্রিয়া",
    downloadTitle: "ডাউনলোড করুন — Universal Job Autofiller v1.0.0",
    pricingTitle: "৩ দিনের ফ্রি ট্রায়াল ও অফলাইন লাইসেন্স প্ল্যান",
    faqTitle: "সচরাচর জিজ্ঞাসিত প্রশ্নোত্তর (FAQ)",
  },
};

function showToast(msg) {
  const el = document.getElementById("ujaToast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(window.__ujaToastTimer);
  window.__ujaToastTimer = setTimeout(() => el.classList.remove("show"), 4500);
}

function initTheme() {
  const root = document.documentElement;
  const btn = document.getElementById("themeToggle");
  const saved = localStorage.getItem("uja_site_theme") || "dark";
  root.setAttribute("data-theme", saved);
  if (btn) {
    btn.textContent = saved === "light" ? "🌙 Dark" : "☀️ Light";
    btn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      localStorage.setItem("uja_site_theme", next);
      btn.textContent = next === "light" ? "🌙 Dark" : "☀️ Light";
    });
  }
}

function initLanguage() {
  const btn = document.getElementById("langToggle");
  let cur = localStorage.getItem("uja_site_lang") || "en";

  function applyLang(lang) {
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang === "bn" ? "bn" : "en";
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (dict[key]) {
        node.innerHTML = dict[key];
      }
    });
    if (btn) {
      btn.textContent = lang === "en" ? "বাংলা" : "English";
    }
    localStorage.setItem("uja_site_lang", lang);
  }

  applyLang(cur);
  if (btn) {
    btn.addEventListener("click", () => {
      cur = cur === "en" ? "bn" : "en";
      applyLang(cur);
    });
  }
}

function initPortalFilter() {
  const btns = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".portal-card");
  if (!btns.length) return;
  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      btns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.getAttribute("data-filter");
      cards.forEach((card) => {
        const cat = card.getAttribute("data-category");
        card.classList.toggle("hidden", filter !== "all" && cat !== filter);
      });
    });
  });
}

function initFaq() {
  document.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const isOpen = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(isOpen));
    });
  });
}

function initChecksumsAndDownloads() {
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const val = btn.getAttribute("data-copy") || "";
      try {
        await navigator.clipboard.writeText(val);
        showToast("SHA-256 checksum copied to clipboard.");
      } catch {
        showToast("Copy failed — select checksum text manually.");
      }
    });
  });

  const bindDownload = (id, url, label) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (url && url.startsWith("http")) {
      el.href = url;
      el.target = "_blank";
      el.rel = "noopener noreferrer";
    } else {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        showToast(`${label}: Google Drive link will be added right after upload.`);
      });
    }
  };

  bindDownload("btnDownloadInstaller", UJA_DOWNLOAD_CONFIG.installerUrl, "Installer EXE");
  bindDownload("btnDownloadPortable", UJA_DOWNLOAD_CONFIG.portableUrl, "Portable ZIP");
}

function initLicenseRequest() {
  const cards = document.querySelectorAll(".price-card[data-plan]");
  const planSelect = document.getElementById("reqPlan");
  const nameInput = document.getElementById("reqName");
  const emailInput = document.getElementById("reqEmail");
  const noteInput = document.getElementById("reqNote");
  const waBtn = document.getElementById("btnReqWhatsApp");
  const mailBtn = document.getElementById("btnReqEmail");
  const copyBtn = document.getElementById("btnReqCopy");

  if (!planSelect || !waBtn || !mailBtn || !copyBtn) return;

  const selectPlan = (planVal) => {
    planSelect.value = planVal;
    cards.forEach((c) => c.classList.toggle("selected", c.getAttribute("data-plan") === planVal));
  };

  cards.forEach((card) => {
    card.addEventListener("click", () => selectPlan(card.getAttribute("data-plan")));
  });

  planSelect.addEventListener("change", () => selectPlan(planSelect.value));

  const buildMessage = () => {
    const name = (nameInput?.value || "").trim();
    const email = (emailInput?.value || "").trim();
    const plan = planSelect.value;
    const note = (noteInput?.value || "").trim();

    if (!name) {
      nameInput?.focus();
      showToast("দয়া করে আপনার পুরো নাম (Full Name) লিখুন।");
      return null;
    }
    if (!email || !email.includes("@")) {
      emailInput?.focus();
      showToast("দয়া করে সঠিক Email ঠিকানা লিখুন।");
      return null;
    }

    const lines = [
      "Hello, I want to request an offline license key for Universal Job Autofiller (UJA).",
      `Plan: ${plan}`,
      `Name: ${name}`,
      `Email: ${email}`,
    ];
    if (note) lines.push(`Payment / Note: ${note}`);
    return {
      subject: `UJA License Request — ${plan} (${name})`,
      body: lines.join("\n"),
    };
  };

  waBtn.addEventListener("click", () => {
    const payload = buildMessage();
    if (!payload) return;
    const url = `https://wa.me/${UJA_CONTACT_CONFIG.whatsappDigits}?text=${encodeURIComponent(payload.body)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });

  mailBtn.addEventListener("click", () => {
    const payload = buildMessage();
    if (!payload) return;
    const url = `mailto:${UJA_CONTACT_CONFIG.email}?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(payload.body)}`;
    window.location.href = url;
  });

  copyBtn.addEventListener("click", async () => {
    const payload = buildMessage();
    if (!payload) return;
    try {
      await navigator.clipboard.writeText(payload.body);
      showToast("License request message copied! Send via WhatsApp or Email.");
    } catch {
      showToast("Copy failed — please send directly via WhatsApp or Email.");
    }
  });
}

function initMobileNav() {
  const menuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  if (!menuBtn || !navLinks) return;
  menuBtn.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  navLinks.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => navLinks.classList.remove("open"));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initLanguage();
  initPortalFilter();
  initFaq();
  initChecksumsAndDownloads();
  initLicenseRequest();
  initMobileNav();
});
