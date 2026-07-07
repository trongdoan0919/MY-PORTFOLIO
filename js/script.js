/* ==================================================================
   ⚙️ JAVASCRIPT – PORTFOLIO LOGIC
   Toàn bộ logic tương tác viết bằng Vanilla JS.
   ================================================================== */

document.addEventListener("DOMContentLoaded", () => {

  /* ──────────────────────────────────────────────
     1. NAVBAR – Đổi style khi cuộn & Active link
     ────────────────────────────────────────────── */
  const navbar = document.getElementById("mainNav");
  const navLinks = document.querySelectorAll(
    ".navbar-nav .nav-link:not(.btn-gradient)"
  );
  const sections = document.querySelectorAll("section[id]");

  // Thêm class "scrolled" khi cuộn xuống để tăng bóng đổ Navbar
  const handleNavScroll = () => {
    navbar.classList.toggle("scrolled", window.scrollY > 50);
  };

  // Highlight link tương ứng section đang hiển thị trên viewport
  const highlightActiveNav = () => {
    const scrollPos = window.scrollY + 120;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      const id = section.getAttribute("id");

      navLinks.forEach((link) => {
        if (link.getAttribute("href") === "#" + id) {
          link.classList.toggle("active", scrollPos >= top && scrollPos < bottom);
        }
      });
    });
  };

  window.addEventListener("scroll", () => {
    handleNavScroll();
    highlightActiveNav();
  });

  // Đóng menu mobile (collapse) sau khi bấm link
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const navCollapse = document.getElementById("navMenu");
      const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
      if (bsCollapse) bsCollapse.hide();
    });
  });

  /* ──────────────────────────────────────────────
     2. PROJECT FILTER – Bộ lọc dự án
     Thuộc tính data-filter trên nút khớp với
     data-category trên mỗi card dự án.
     ────────────────────────────────────────────── */
  const filterBtns = document.querySelectorAll("#filterBtns .filter-btn");
  const projectCols = document.querySelectorAll(".project-col");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Cập nhật trạng thái active
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filterValue = btn.getAttribute("data-filter");

      projectCols.forEach((col) => {
        const category = col.getAttribute("data-category");

        if (filterValue === "all" || category === filterValue) {
          col.classList.remove("hidden");
          col.classList.add("visible");
        } else {
          col.classList.remove("visible");
          col.classList.add("hidden");
        }
      });
    });
  });

  /* ──────────────────────────────────────────────
     3. CONTACT FORM – Xử lý sự kiện submit
     Ngăn reload trang, hiển thị Alert thành công.
     ────────────────────────────────────────────── */
  const contactForm = document.getElementById("contactForm");
  const successAlert = document.getElementById("successAlert");

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Kiểm tra validation HTML5 trước
    if (!contactForm.checkValidity()) {
      contactForm.classList.add("was-validated");
      return;
    }

    // Hiện thông báo thành công
    successAlert.classList.remove("d-none");
    successAlert.scrollIntoView({ behavior: "smooth", block: "center" });

    // Reset form
    contactForm.reset();
    contactForm.classList.remove("was-validated");

    // Tự ẩn alert sau 5 giây
    setTimeout(() => {
      successAlert.classList.add("d-none");
    }, 5000);
  });

  /* ──────────────────────────────────────────────
     4. SCROLL ANIMATIONS – Fade-In khi cuộn
     Sử dụng IntersectionObserver API.
     ────────────────────────────────────────────── */
  const fadeEls = document.querySelectorAll(".fade-up");

  const fadeObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          fadeObserver.unobserve(entry.target); // Chỉ chạy 1 lần
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -50px 0px" }
  );

  fadeEls.forEach((el) => fadeObserver.observe(el));

  /* ──────────────────────────────────────────────
     5. BACK TO TOP – Nút cuộn lên đầu trang
     ────────────────────────────────────────────── */
  const backToTopBtn = document.getElementById("backToTop");

  window.addEventListener("scroll", () => {
    backToTopBtn.classList.toggle("show", window.scrollY > 400);
  });

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ──────────────────────────────────────────────
     6. TYPING EFFECT – Hiệu ứng gõ chữ ở Hero
     🔧 Thay đổi các chức danh xoay vòng tại mảng
     `titles` bên dưới.
     ────────────────────────────────────────────── */
  const heroTitle = document.querySelector(".typing-cursor");
  const titles = [
    "Full-Stack Developer & Software Engineer",
    "DevOps Enthusiast & System Architect",
    "Passionate About Clean Architecture",
  ];
  let titleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 80;

  function typeEffect() {
    const current = titles[titleIndex];

    if (isDeleting) {
      heroTitle.textContent = current.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 40;
    } else {
      heroTitle.textContent = current.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 80;
    }

    if (!isDeleting && charIndex === current.length) {
      typingSpeed = 2000; // Dừng 2 giây khi gõ xong câu
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      titleIndex = (titleIndex + 1) % titles.length;
      typingSpeed = 500; // Đợi 0.5 giây trước câu mới
    }

    setTimeout(typeEffect, typingSpeed);
  }

  typeEffect();

}); // End DOMContentLoaded
