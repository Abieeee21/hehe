let currentSlide = 1;

const totalSlides = 16;

const slideImage = document.getElementById("slideImage");
const nextButton = document.getElementById("nextButton");
const imageButton = document.getElementById("imageButton");


// Your special clickable images
const buttonImages = {
    2: "images/2tur.png",
    14: "images/14sticker.png"
};


function nextSlide() {

    // Don't allow anything beyond Slide 16
    if (currentSlide >= totalSlides) {
        return;
    }

    currentSlide++;

    slideImage.src = `images/${currentSlide}.png`;


    // =========================
    // SLIDE 2
    // =========================

    if (currentSlide === 2) {
        slideImage.src = `images/2.png`;
        // Completely disable Next button
        nextButton.style.display = "none";
        nextButton.style.pointerEvents = "none";

        // Show Slide 2 image button
        imageButton.src = buttonImages[2];
        imageButton.style.display = "block";
        imageButton.style.pointerEvents = "auto";

        imageButton.classList.remove("slide14-button");
        imageButton.classList.add("slide2-button");
    }


    // =========================
    // SLIDE 14
    // =========================

    else if (currentSlide === 14) {

        // Completely disable Next button
        nextButton.style.display = "none";
        nextButton.style.pointerEvents = "none";

        // Show Slide 14 image button
        imageButton.src = buttonImages[14];
        imageButton.style.display = "block";
        imageButton.style.pointerEvents = "auto";

        imageButton.classList.remove("slide2-button");
        imageButton.classList.add("slide14-button");
    }


    // =========================
    // NORMAL SLIDES
    // =========================

    else if (currentSlide < 16) {

        // Enable Next button
        nextButton.style.display = "block";
        nextButton.style.pointerEvents = "auto";

        // Hide image button
        imageButton.style.display = "none";
        imageButton.style.pointerEvents = "none";
    }


    // =========================
    // SLIDE 16
    // =========================

    else {

        nextButton.style.display = "none";
        nextButton.style.pointerEvents = "none";

        imageButton.style.display = "none";
        imageButton.style.pointerEvents = "none";
    }
}