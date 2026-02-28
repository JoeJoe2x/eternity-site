// ==========================
// MOBILE DEVICE BLOCK
// ==========================
const isMobile =
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
    window.innerWidth < 1024;

if (isMobile) {
    // Show mobile block
    document.getElementById("mobile-block").style.display = "flex";
    document.body.style.overflow = "hidden"; // Prevent scrolling
} else {
    // ==========================
    // SMOOTH LOADING TITLE (NO FLICKER)
    // ==========================
    const loadingStates = [
        "Loading",
        "Loading.",
        "Loading..",
        "Loading...",
        "Loading..",
        "Loading."
    ];

    let index = 0;

    // Start immediately
    document.title = "Loading";

    const titleInterval = setInterval(() => {
        document.title = loadingStates[index];
        index = (index + 1) % loadingStates.length;
    }, 500); // slower = smoother perception

    // ==========================
    // PAGE LOAD SEQUENCE
    // ==========================
    window.addEventListener("load", () => {
        const loader = document.getElementById("loader");
        const app = document.getElementById("app");

        setTimeout(() => {
            // Start fading loader
            loader.style.opacity = "0";

            setTimeout(() => {
                loader.style.display = "none";
                app.classList.add("show");

                // Stop loading title LAST
                clearInterval(titleInterval);
                document.title = "Eternity";

            }, 800);

        }, 1500);
    });
}