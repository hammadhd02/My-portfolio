// Select Private Panel elements
const panelButton = document.getElementById("panelButton");
const privatePanel = document.getElementById("privatePanel");

// Open and close Private Panel
panelButton.addEventListener("click", function () {

    if (privatePanel.style.display === "block") {
        privatePanel.style.display = "none";
    } else {
        privatePanel.style.display = "block";
    }

});
const menuToggle = document.getElementById("menuToggle");
const navigation = document.querySelector("header nav");

menuToggle.addEventListener("click", () => {
    navigation.classList.toggle("active");
});

// Close menu after selecting a link
navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navigation.classList.remove("active");
    });
});
const avatar = document.querySelector(".profile-avatar");
const avatarArea = document.querySelector(".hero-visual");

if (avatar && avatarArea) {
    avatarArea.addEventListener("mousemove", (e) => {
        const rect = avatarArea.getBoundingClientRect();

        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        avatar.style.transform = `
            rotateY(${x * 15}deg)
            rotateX(${-y * 10}deg)
            scale(1.05)
        `;
    });

    avatarArea.addEventListener("mouseleave", () => {
        avatar.style.transform =
            "rotateX(0deg) rotateY(0deg) scale(1)";
    });
}
document.addEventListener("DOMContentLoaded", function () {
    const panelButton = document.getElementById("panelButton");

    if (panelButton) {
        panelButton.onclick = function () {
            window.location.href = "admin.html";
        };
    }
});
(() => {
  const toggle = document.getElementById("theme-toggle");

  if (!toggle) return;

  const savedTheme = localStorage.getItem("portfolio-theme");
  const initialTheme = savedTheme || "light";

  function setTheme(theme) {
    document.body.dataset.theme = theme;

    const isDark = theme === "dark";
    document.addEventListener("DOMContentLoaded", () => {

    // Mobile navigation
    const menuToggle = document.getElementById("menuToggle");
    const navigation = document.querySelector("header nav");

    if (menuToggle && navigation) {
        menuToggle.addEventListener("click", () => {
            navigation.classList.toggle("active");
        });

        navigation.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navigation.classList.remove("active");
            });
        });
    }

    // Private Panel
    const panelButton = document.getElementById("panelButton");

    if (panelButton) {
        panelButton.addEventListener("click", () => {
            window.location.href = "admin.html";
        });
    }

    // Dark / Light Mode
    const themeToggle = document.getElementById("theme-toggle");

    if (themeToggle) {
        const icon = themeToggle.querySelector(".theme-icon");

        const savedTheme = localStorage.getItem("portfolio-theme");
        const initialTheme = savedTheme || "dark";

        function applyTheme(theme) {
            document.body.dataset.theme = theme;

            if (icon) {
                icon.textContent = theme === "dark" ? "☾" : "☀";
            }

            themeToggle.setAttribute(
                "aria-label",
                theme === "dark"
                    ? "Switch to light mode"
                    : "Switch to dark mode"
            );

            localStorage.setItem("portfolio-theme", theme);
        }

        applyTheme(initialTheme);

        themeToggle.addEventListener("click", () => {
            const currentTheme = document.body.dataset.theme;

            applyTheme(
                currentTheme === "dark" ? "light" : "dark"
            );
        });
    }

    // Avatar movement
    const avatar = document.querySelector(".profile-avatar");
    const avatarArea = document.querySelector(".hero-visual");

    if (avatar && avatarArea &&
        window.matchMedia("(pointer: fine)").matches) {

        avatarArea.addEventListener("mousemove", event => {
            const rect = avatarArea.getBoundingClientRect();

            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;

            avatar.style.transform =
                `rotateY(${x * 10}deg) rotateX(${-y * 8}deg)`;
        });

        avatarArea.addEventListener("mouseleave", () => {
            avatar.style.transform = "";
        });
    }

});
    toggle.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );

    localStorage.setItem("portfolio-theme", theme);
  }

  setTheme(initialTheme);

  toggle.addEventListener("click", () => {
    const currentTheme = document.body.dataset.theme;
    setTheme(currentTheme === "light" ? "dark" : "light");
  });
})();
