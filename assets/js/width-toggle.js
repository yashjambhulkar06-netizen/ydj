document.addEventListener("DOMContentLoaded", function () {
    const toggleButton = document.getElementById("width-toggle");

    if (!toggleButton) return;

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
});