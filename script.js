document.addEventListener("DOMContentLoaded", () => {

    // =================================
    // 1. MOBILE NAVIGATION
    // =================================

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


    // =================================
    // 2. PRIVATE PANEL
    // =================================

    const panelButton = document.getElementById("panelButton");

    if (panelButton) {
        panelButton.addEventListener("click", () => {
            window.location.href = "./admin.html";
        });
    }


    // =================================
    // 3. DARK / LIGHT MODE
    // =================================

    const themeToggle = document.getElementById("theme-toggle");

    if (themeToggle) {

        const icon = themeToggle.querySelector(".theme-icon");

        // Light mode is the default.
        const savedTheme = localStorage.getItem("portfolio-theme");
        const initialTheme = savedTheme || "light";

        function setTheme(theme) {

            document.body.dataset.theme = theme;

            if (icon) {
                icon.textContent = theme === "light" ? "☾" : "☀";
            }

            themeToggle.setAttribute(
                "aria-label",
                theme === "light"
                    ? "Switch to dark mode"
                    : "Switch to light mode"
            );

            themeToggle.title =
                theme === "light" ? "Dark mode" : "Light mode";

            localStorage.setItem("portfolio-theme", theme);
        }

        setTheme(initialTheme);

        themeToggle.addEventListener("click", () => {

            const currentTheme = document.body.dataset.theme;

            setTheme(
                currentTheme === "light" ? "dark" : "light"
            );

        });
    }


    // =================================
    // 4. AVATAR MOVEMENT
    // =================================

    const avatar = document.querySelector(".profile-avatar");
    const avatarArea = document.querySelector(".hero-visual");

    if (
        avatar &&
        avatarArea &&
        window.matchMedia("(pointer: fine)").matches
    ) {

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
