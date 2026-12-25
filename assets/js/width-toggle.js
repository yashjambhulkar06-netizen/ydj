document.addEventListener("DOMContentLoaded", function () {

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