const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn?.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  menuBtn.innerHTML = open ? '<i class="fa fa-times"></i>' : '<i class="fa fa-bars"></i>';
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn?.setAttribute("aria-expanded", "false");
    menuBtn?.setAttribute("aria-label", "Open menu");
    if (menuBtn) menuBtn.innerHTML = '<i class="fa fa-bars"></i>';
  });
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && navLinks?.classList.contains("open")) {
    navLinks.classList.remove("open");
    menuBtn?.setAttribute("aria-expanded", "false");
    menuBtn?.setAttribute("aria-label", "Open menu");
    if (menuBtn) menuBtn.innerHTML = '<i class="fa fa-bars"></i>';
  }
});

document.querySelectorAll("[data-placeholder]").forEach(el => {
  el.addEventListener("click", event => {
    event.preventDefault();
    alert(el.dataset.placeholder);
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const motionTargets = document.querySelectorAll(
  ".section-label, .section h2, .about-copy, .skill-card, .timeline-item, .experience-card, .section-head, .project-card, .gallery-card, .quote, .contact-form"
);
motionTargets.forEach((element, index) => {
  element.classList.add("reveal");
  if (element.matches(".skill-card, .experience-card, .project-card, .gallery-card")) {
    element.classList.add(`reveal-delay-${(index % 3) + 1}`);
  }
});

document.querySelectorAll(".gallery-image img").forEach(image => {
  const galleryImage = image.closest(".gallery-image");
  const updateImageState = () => {
    galleryImage.classList.toggle("has-image", image.naturalWidth > 0);
  };
  image.addEventListener("load", updateImageState);
  image.addEventListener("error", updateImageState);
  if (image.complete) updateImageState();
});

if ("IntersectionObserver" in window) {
  document.body.classList.add("js-motion");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  motionTargets.forEach(element => revealObserver.observe(element));
}

document.getElementById("contactForm")?.addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();

  const whatsappMessage = encodeURIComponent(
    `Hello Reflex, I'm ${name} (${email}).\n\n${message}`
  );
  window.location.href = `https://wa.me/254115295927?text=${whatsappMessage}`;
});
 
const speechInput = document.querySelector(".speech-input");
const speechBtn = document.querySelector(".speech-btn");

speechBtn?.addEventListener("click", () => {
  const message = speechInput?.value ?? "";
  if (message.trim()) {
    speechSynthesis.speak(new SpeechSynthesisUtterance("wow reflex this is cool: " + message));
  }
});

const likeCheckbox = document.getElementById("Like");
const resumeLinks = document.querySelectorAll("a.btn.resume");

resumeLinks.forEach(resumeEl => {
  resumeEl.dataset.originalText = resumeEl.textContent.trim();
  resumeEl.dataset.originalLink = resumeEl.getAttribute("href");

  resumeEl.addEventListener("mouseenter", () => {
    if (!likeCheckbox?.checked) {
      resumeEl.textContent = "Like first 😂";
      resumeEl.style.cursor = "not-allowed";
    }
  });

  resumeEl.addEventListener("mouseleave", () => {
    if (!likeCheckbox?.checked) {
      resumeEl.textContent = resumeEl.dataset.originalText;
      resumeEl.style.cursor = "";
    }
  });

  resumeEl.addEventListener("click", event => {
    if (!likeCheckbox?.checked) event.preventDefault();
  });
});

const syncResumeLinks = () => {
  resumeLinks.forEach(resumeEl => {
    if (likeCheckbox?.checked) {
      resumeEl.classList.remove("highlight");
      resumeEl.textContent = resumeEl.dataset.originalText;
      resumeEl.setAttribute("href", resumeEl.dataset.originalLink);
      resumeEl.style.cursor = "";
    } else {
      resumeEl.classList.add("highlight");
      resumeEl.textContent = resumeEl.dataset.originalText;
    }
  });
};

likeCheckbox?.addEventListener("change", syncResumeLinks);
syncResumeLinks();