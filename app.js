(function () {
  const nav = document.getElementById("mainNav");
  const menuToggle = document.getElementById("menuToggle");

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 捲動時更新上方導覽列亮起狀態
  const sections = ["home", "about", "services", "knowledge", "faq", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const navLinks = Array.from(document.querySelectorAll(".main-nav .nav-link"));

  function updateActiveNav() {
    const pos = window.scrollY + 130;
    let currentId = "home";
    for (const sec of sections) {
      if (sec.offsetTop <= pos) {
        currentId = sec.id;
      }
    }
    navLinks.forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === `#${currentId}`);
    });
  }
  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  // 首頁三大情境卡點選後，跳轉並高亮對應的服務 01、02、05
  document.querySelectorAll(".situation-card[data-target-service]").forEach((card) => {
    card.addEventListener("click", () => {
      const targetId = card.dataset.targetService;
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;
      document.querySelectorAll(".service-card.highlighted").forEach((el) => el.classList.remove("highlighted"));
      targetEl.classList.add("highlighted");
      setTimeout(() => targetEl.classList.remove("highlighted"), 2600);
    });
  });

  // 稅務知識庫分類篩選
  const kbTabs = document.querySelectorAll("#kbTabs .kb-tab");
  const kbCards = document.querySelectorAll("#kbGrid .kb-card");
  kbTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const cat = tab.dataset.kbCat;
      kbTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      kbCards.forEach((card) => {
        const show = cat === "all" || card.dataset.kbCat === cat;
        card.style.display = show ? "flex" : "none";
      });
    });
  });

  // 常見問題手風琴開合
  document.querySelectorAll("#faqList .faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const isOpen = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(isOpen));
      btn.querySelector(".faq-icon").textContent = isOpen ? "−" : "+";
    });
  });

  // 證書燈箱放大檢視
  const lightbox = document.getElementById("certLightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const closeLightboxBtn = document.getElementById("closeLightbox");

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    lightboxImg.src = "";
  }

  document.querySelectorAll(".cert-zoom-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      lightboxTitle.textContent = btn.dataset.certTitle || "專業證書";
      lightboxImg.src = btn.dataset.certSrc;
      lightboxImg.alt = btn.dataset.certTitle || "專業證書";
      lightbox.hidden = false;
    });
  });

  if (closeLightboxBtn) closeLightboxBtn.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  // Toast 提示與一鍵複製（Line ID / 詢問範本）
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove("show"), 2500);
  }

  const copyLineBtn = document.getElementById("copyLineBtn");
  if (copyLineBtn) {
    copyLineBtn.addEventListener("click", () => {
      navigator.clipboard.writeText("@better0320").then(() => showToast("已複製 Line ID：@better0320"));
    });
  }

  const copySampleBtn = document.getElementById("copySampleBtn");
  if (copySampleBtn) {
    copySampleBtn.addEventListener("click", () => {
      const text = "您好，我在岡山經營便當店，每月大約有 80 張單據，另外還有外送平台的收入。想從下個月開始委託記帳，請問要準備哪些資料？";
      navigator.clipboard.writeText(text).then(() => showToast("已複製詢問範本，可直接貼上 Line 傳送！"));
    });
  }
})();
