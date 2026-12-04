document.addEventListener("DOMContentLoaded", function () {
    console.log("KRISHI MITRA 360 loaded successfully.");

    const menuButton = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".navigation");

    if (menuButton && navigation) {
        menuButton.addEventListener("click", function () {
            navigation.classList.toggle("active");
        });
    }

    document.querySelectorAll("[data-confirm]").forEach(function (button) {
        button.addEventListener("click", function (event) {
            const message = button.dataset.confirm || "Are you sure?";
            if (!confirm(message)) {
                event.preventDefault();
            }
        });
    });
});
