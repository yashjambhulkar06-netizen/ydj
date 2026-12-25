
document.addEventListener("DOMContentLoaded", function () {

    // Expand / Compress page
    const toggleButton = document.getElementById("width-toggle");

    if (toggleButton) {
        const savedMode = localStorage.getItem("page-width");

        if (savedMode === "wide") {
            document.body.classList.add("wide-mode");
        }

        function updateButton() {
            const isWide = document.body.classList.contains("wide-mode");

            toggleButton.textContent = isWide
                ? "Compress ↔"
                : "Expand ↔";
        }

        updateButton();

        toggleButton.addEventListener("click", function () {
            document.body.classList.toggle("wide-mode");

            const isWide = document.body.classList.contains("wide-mode");

            localStorage.setItem(
                "page-width",
                isWide ? "wide" : "normal"
            );

            updateButton();
        });
    }

    // Reading progress bar
    const progressBar = document.getElementById("reading-progress-bar");

    if (progressBar) {
        function updateReadingProgress() {
            const scrollableHeight =
                document.documentElement.scrollHeight - window.innerHeight;

            const progress = scrollableHeight > 0
                ? (window.scrollY / scrollableHeight) * 100
                : 0;

            progressBar.style.width = progress + "%";
        }

        window.addEventListener("scroll", updateReadingProgress);
        window.addEventListener("resize", updateReadingProgress);

        updateReadingProgress();
    }

});
