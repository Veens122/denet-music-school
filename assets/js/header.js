function initMobileMenu() {
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileCloseBtn = document.getElementById("mobileCloseBtn");
  const mainNav = document.getElementById("mainNav");

  if (!mobileMenuBtn || !mainNav) {
    console.error("Mobile menu elements not found");
    return;
  }

  // Toggle menu
  mobileMenuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    mainNav.classList.toggle("active");
    document.body.style.overflow = mainNav.classList.contains("active")
      ? "hidden"
      : "";
  });

  // Close button
  if (mobileCloseBtn) {
    mobileCloseBtn.addEventListener("click", () => {
      mainNav.classList.remove("active");
      document.body.style.overflow = "";
    });
  }

  // Close on link click
  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("active");
      document.body.style.overflow = "";
    });
  });

  // Close on outside click
  document.addEventListener("click", (e) => {
    if (
      mainNav.classList.contains("active") &&
      !mainNav.contains(e.target) &&
      !mobileMenuBtn.contains(e.target)
    ) {
      mainNav.classList.remove("active");
      document.body.style.overflow = "";
    }
  });
}
