// Always start at the top when the page is reloaded.
if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

window.addEventListener("load", () => {
  window.scrollTo(0, 0);
});


// Lightweight scroll reveal. No movement, scaling or hover animation.
document.documentElement.classList.add("js-reveal");

const revealItems = document.querySelectorAll(".reveal");
const yearItems = document.querySelectorAll("[data-current-year]");

yearItems.forEach((item) => {
  item.textContent = new Date().getFullYear();
});

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: "0px 0px -30px 0px"
  });

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}


// Real-time clock (KST)
const clock = document.querySelector("#current-time");

function updateClock() {
  if (!clock) return;

  const now = new Date();

  const datePart = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Seoul",
    day: "2-digit",
    month: "long",
    year: "numeric"
  }).format(now);

  const timePart = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Seoul",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  }).format(now);

  clock.textContent = `Seoul, South Korea. ${datePart} ${timePart}`;
}

updateClock();
setInterval(updateClock, 1000);
