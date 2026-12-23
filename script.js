const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

menuToggle?.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navigation?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Open navigation");
    navigation.querySelectorAll(".nav-dropdown[open]").forEach((dropdown) => {
      dropdown.open = false;
    });
  });
});

const heroVideo = document.querySelector(".hero-video");

if (heroVideo) {
  const secondShotStartsAt = 2.9;
  const cornerFlashStartsAt = 2;
  const updateHeroVideoFraming = () => {
    heroVideo.classList.toggle("is-first-shot", heroVideo.currentTime < secondShotStartsAt);
    heroVideo.classList.toggle(
      "mask-video-corner",
      heroVideo.currentTime >= cornerFlashStartsAt && heroVideo.currentTime < secondShotStartsAt
    );
  };

  heroVideo.addEventListener("timeupdate", updateHeroVideoFraming);
  heroVideo.addEventListener("seeked", updateHeroVideoFraming);
  updateHeroVideoFraming();
}

const backToTop = document.querySelector(".back-to-top");

if (backToTop) {
  const updateBackToTopVisibility = () => {
    backToTop.classList.toggle("is-visible", window.scrollY > 400);
  };

  window.addEventListener("scroll", updateBackToTopVisibility, { passive: true });
  updateBackToTopVisibility();
}

const inquiryForm = document.querySelector("#inquiry-form");

inquiryForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(inquiryForm);
  const body = [
    `Name: ${formData.get("name")}`,
    `Email: ${formData.get("email")}`,
    `Phone: ${formData.get("phone") || "Not provided"}`,
    "",
    String(formData.get("message"))
  ].join("\n");
  const email = new URLSearchParams({
    subject: "Nomad RV inquiry",
    body
  });

  window.location.href = `mailto:sales@nomadrvs.com?${email.toString()}`;
});
