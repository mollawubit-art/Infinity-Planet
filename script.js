
// Welcome Message
function showMessage() {
    alert("Welcome to Infinity Planet 🌸 Beautiful Artificial Flowers!");
}

// Go to Top
function topFunction() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

document.addEventListener("DOMContentLoaded", function () {

    // Back to Top Button
    const topBtn = document.getElementById("topBtn");

    window.onscroll = function () {
        if (topBtn) {
            if (
                document.body.scrollTop > 200 ||
                document.documentElement.scrollTop > 200
            ) {
                topBtn.style.display = "block";
            } else {
                topBtn.style.display = "none";
            }
        }
    };

    // Contact Form
    const form = document.getElementById("contactForm");

    if (form) {
        form.addEventListener("submit", function () {
            alert("Thank you! Your message has been sent.");
        });
    }

    // Customer Counter
    const customerCount = document.getElementById("customerCount");

    if (customerCount) {
        let count = 0;

        const counter = setInterval(function () {
            count++;
            customerCount.textContent = count + "+";

            if (count >= 500) {
                clearInterval(counter);
            }
        }, 10);
    }

    // Gallery Image Lightbox
    const galleryImages =
        document.querySelectorAll(".gallery-container img");

    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const closeBtn = document.querySelector(".close");
    const nextBtn = document.querySelector(".next");
    const prevBtn = document.querySelector(".prev");

    let currentImageIndex = 0;

    function showImage(index) {
        if (!galleryImages.length || !lightboxImg) return;

        currentImageIndex =
            (index + galleryImages.length) % galleryImages.length;

        const image = galleryImages[currentImageIndex];

        lightboxImg.src = image.src;
        lightboxImg.alt = image.alt || "Gallery Image";
        lightboxImg.style.display = "block";
    }

    galleryImages.forEach(function (image, index) {
        image.addEventListener("click", function () {
            if (!lightbox || !lightboxImg) return;

            currentImageIndex = index;
            showImage(index);
            lightbox.style.display = "flex";
        });
    });

    if (nextBtn) {
        nextBtn.addEventListener("click", function (event) {
            event.stopPropagation();
            showImage(currentImageIndex + 1);
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener("click", function (event) {
            event.stopPropagation();
            showImage(currentImageIndex - 1);
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener("click", function () {
            if (lightbox) lightbox.style.display = "none";
        });
    }

    if (lightbox) {
        lightbox.addEventListener("click", function (event) {
            if (event.target === lightbox) {
                lightbox.style.display = "none";
            }
        });
    }

    // Keyboard Controls
    document.addEventListener("keydown", function (event) {
        if (lightbox && lightbox.style.display === "flex") {
            if (event.key === "ArrowRight") {
                showImage(currentImageIndex + 1);
            }

            if (event.key === "ArrowLeft") {
                showImage(currentImageIndex - 1);
            }

            if (event.key === "Escape") {
                lightbox.style.display = "none";
            }
        }
    });

});
