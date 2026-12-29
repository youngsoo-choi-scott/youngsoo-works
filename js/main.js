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



/* Header color inversion */
const headerTargets = document.querySelectorAll(
  ".site-header .site-name, .site-header .header-nav a"
);

const projectImages = document.querySelectorAll(".project-image");

const imageCanvas = document.createElement("canvas");
imageCanvas.width = 64;
imageCanvas.height = 64;

const imageContext = imageCanvas.getContext("2d", {
  willReadFrequently: true
});

function getImageBrightness(image, x, y) {
  const rect = image.getBoundingClientRect();

  if (!image.complete || !image.naturalWidth) return null;

  const imageX = Math.max(
    0,
    Math.min(63, Math.floor((x - rect.left) / rect.width * 64))
  );

  const imageY = Math.max(
    0,
    Math.min(63, Math.floor((y - rect.top) / rect.height * 64))
  );

  try {
    imageContext.clearRect(0, 0, 64, 64);
    imageContext.drawImage(image, 0, 0, 64, 64);

    const pixel = imageContext.getImageData(
      imageX,
      imageY,
      1,
      1
    ).data;

    return (
      0.2126 * pixel[0] +
      0.7152 * pixel[1] +
      0.0722 * pixel[2]
    ) / 255;
  } catch (error) {
    return null;
  }
}

function updateHeaderColors() {
  headerTargets.forEach((target) => {
    const rect = target.getBoundingClientRect();

    const samplePoints = [
      [0.2, 0.3],
      [0.5, 0.3],
      [0.8, 0.3],
      [0.2, 0.7],
      [0.5, 0.7],
      [0.8, 0.7]
    ];

    let total = 0;
    let count = 0;

    samplePoints.forEach(([px, py]) => {
      const x = rect.left + rect.width * px;
      const y = rect.top + rect.height * py;

      const image = [...projectImages].find((item) => {
        const imageRect = item.getBoundingClientRect();

        return (
          x >= imageRect.left &&
          x <= imageRect.right &&
          y >= imageRect.top &&
          y <= imageRect.bottom
        );
      });

      if (!image) return;

      const brightness = getImageBrightness(image, x, y);

      if (brightness !== null) {
        total += brightness;
        count++;
      }
    });

    if (count === 0) {
      target.dataset.headerTone = "dark";
      return;
    }

    const average = total / count;

    target.dataset.headerTone =
      average > 0.45 ? "dark" : "light";
  });
}

let headerUpdateFrame = null;

function requestHeaderUpdate() {
  if (headerUpdateFrame !== null) return;

  headerUpdateFrame = requestAnimationFrame(() => {
    updateHeaderColors();
    headerUpdateFrame = null;
  });
}

window.addEventListener("scroll", requestHeaderUpdate, {
  passive: true
});

window.addEventListener("resize", requestHeaderUpdate);

projectImages.forEach((image) => {
  image.addEventListener("load", requestHeaderUpdate);
});

window.addEventListener("load", requestHeaderUpdate);

requestHeaderUpdate();
