/* ==========================================================
   Ali Evin Portfolyo - Ana JavaScript Dosyası
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {
  setActiveNavLink();
  initMobileMenu();
  initThemeToggle();
  initHeaderShadowAndBackToTop();
  setFooterYear();
  initTypingEffect();
  initRevealOnScroll();
  initCounters();
  initSkillBars();
  initProjectFilters();
  initProjectDetails();
  initCvButton();
  initContactForm();
});

/* ---------- 1. Aktif sayfanın menüde işaretlenmesi ---------- */
function setActiveNavLink() {
  const current = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((link) => {
    if (link.getAttribute("href") === current) {
      link.classList.add("active");
    }
  });
}

/* ---------- 2. Mobil hamburger menü ---------- */
function initMobileMenu() {
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  if (!toggle || !links) return;

  toggle.addEventListener("click", () => {
    const isOpen = links.classList.toggle("open");
    toggle.classList.toggle("open");
    toggle.setAttribute("aria-expanded", isOpen);
  });
}

/* ---------- 3. Açık / koyu tema (tercih hatırlanır) ---------- */
function initThemeToggle() {
  const btn = document.getElementById("themeToggle");
  if (!btn) return;

  let saved = null;
  try {
    saved = localStorage.getItem("theme");
  } catch (e) {
    /* localStorage kullanılamıyorsa varsayılan tema */
  }

  // Varsayılan tema koyu; kullanıcı açık temayı seçtiyse onu uygula
  btn.textContent = "☀️";
  if (saved === "light") {
    document.body.classList.add("light");
    btn.textContent = "🌙";
  }

  btn.addEventListener("click", () => {
    const isLight = document.body.classList.toggle("light");
    btn.textContent = isLight ? "🌙" : "☀️";
    try {
      localStorage.setItem("theme", isLight ? "light" : "dark");
    } catch (e) {
      /* yoksay */
    }
  });
}

/* ---------- 4. Kaydırınca header gölgesi + yukarı çık butonu ---------- */
function initHeaderShadowAndBackToTop() {
  const header = document.querySelector(".site-header");
  const backBtn = document.getElementById("backToTop");

  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    if (header) header.classList.toggle("scrolled", y > 10);
    if (backBtn) backBtn.classList.toggle("show", y > 400);
  });

  if (backBtn) {
    backBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

/* ---------- 5. Footer'da güncel yıl ---------- */
function setFooterYear() {
  document.querySelectorAll(".year").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
}

/* ---------- 6. Ana sayfada yazı yazma efekti ---------- */
function initTypingEffect() {
  const target = document.getElementById("typingText");
  if (!target) return;

  const words = ["Bilgisayar Mühendisi", "Full-Stack Web Geliştirici", "Restoran Teknolojileri"];
  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tick() {
    const word = words[wordIndex];
    target.textContent = word.substring(0, charIndex);

    if (!deleting && charIndex < word.length) {
      charIndex++;
      setTimeout(tick, 90);
    } else if (deleting && charIndex > 0) {
      charIndex--;
      setTimeout(tick, 45);
    } else {
      deleting = !deleting;
      if (!deleting) wordIndex = (wordIndex + 1) % words.length;
      setTimeout(tick, deleting ? 1600 : 300);
    }
  }
  tick();
}

/* ---------- 7. Kaydırınca beliren kartlar ---------- */
function initRevealOnScroll() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 },
  );

  items.forEach((item) => observer.observe(item));
}

/* ---------- 8. Sayaç animasyonu (Ana sayfa) ---------- */
function initCounters() {
  const counters = document.querySelectorAll(".stat-number");
  if (!counters.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.target);
        const step = Math.max(1, Math.ceil(target / 60));
        let value = 0;

        const timer = setInterval(() => {
          value += step;
          if (value >= target) {
            value = target;
            clearInterval(timer);
          }
          el.textContent = value + "+";
        }, 25);

        observer.unobserve(el);
      });
    },
    { threshold: 0.5 },
  );

  counters.forEach((c) => observer.observe(c));
}

/* ---------- 9. Yetenek çubukları (Hakkımda) ---------- */
function initSkillBars() {
  const bars = document.querySelectorAll(".skill-fill");
  if (!bars.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.width = entry.target.dataset.level + "%";
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 },
  );

  bars.forEach((bar) => observer.observe(bar));
}

/* ---------- 10. Proje filtreleme ---------- */
function initProjectFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project-card");
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      cards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hide", !match);
      });
    });
  });
}

/* ---------- 11. Proje detaylarını aç / kapat ---------- */
function initProjectDetails() {
  document.querySelectorAll(".details-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const details = btn.nextElementSibling;
      const isOpen = details.classList.toggle("open");
      btn.textContent = isOpen ? "Detayları Gizle" : "Detayları Göster";
    });
  });
}

/* ---------- 12. CV butonu (örnek bilgilendirme) ---------- */
function initCvButton() {
  const btn = document.getElementById("cvButton");
  if (!btn) return;
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    btn.textContent = "CV yakında eklenecek 🙂";
    setTimeout(() => (btn.textContent = "Özgeçmişi İndir (PDF)"), 2000);
  });
}

/* ---------- 13. İletişim formu doğrulama ---------- */
function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const alertBox = document.getElementById("formAlert");
  const fields = {
    name: document.getElementById("name"),
    email: document.getElementById("email"),
    subject: document.getElementById("subject"),
    message: document.getElementById("message"),
  };

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setError(input, message) {
    const group = input.parentElement;
    group.classList.add("error");
    group.classList.remove("success");
    group.querySelector(".error-msg").textContent = message;
  }

  function setSuccess(input) {
    const group = input.parentElement;
    group.classList.remove("error");
    group.classList.add("success");
    group.querySelector(".error-msg").textContent = "";
  }

  function validateField(key) {
    const input = fields[key];
    const value = input.value.trim();

    if (value === "") {
      setError(input, "Bu alan boş bırakılamaz.");
      return false;
    }
    if (key === "name" && value.length < 3) {
      setError(input, "Ad soyad en az 3 karakter olmalıdır.");
      return false;
    }
    if (key === "email" && !emailPattern.test(value)) {
      setError(input, "Lütfen geçerli bir e-posta adresi girin (ör. ad@mail.com).");
      return false;
    }
    if (key === "message" && value.length < 10) {
      setError(input, "Mesaj en az 10 karakter olmalıdır.");
      return false;
    }
    setSuccess(input);
    return true;
  }

  function showAlert(type, text) {
    alertBox.className =
      "form-alert show " + (type === "success" ? "alert-success" : "alert-error");
    alertBox.textContent = text;
  }

  // Kullanıcı yazarken anlık kontrol
  Object.keys(fields).forEach((key) => {
    const evt = fields[key].tagName === "SELECT" ? "change" : "input";
    fields[key].addEventListener(evt, () => {
      if (fields[key].parentElement.classList.contains("error")) validateField(key);
    });
    fields[key].addEventListener("blur", () => validateField(key));
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const results = Object.keys(fields).map(validateField);
    const allValid = results.every(Boolean);

    if (!allValid) {
      showAlert("error", "⚠️ Lütfen hatalı veya boş alanları düzeltin.");
      alert("Form gönderilemedi! Lütfen tüm alanları doğru şekilde doldurun.");
      return;
    }

    const name = fields.name.value.trim();
    showAlert("success", `✅ Teşekkürler ${name}! Mesajınız başarıyla gönderildi.`);

    // Formu sıfırla
    form.reset();
    form.querySelectorAll(".form-group").forEach((g) => g.classList.remove("success", "error"));

    setTimeout(() => {
      alertBox.className = "form-alert";
      alertBox.textContent = "";
    }, 5000);
  });
}
