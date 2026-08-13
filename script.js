let currentSlide = 1;

const totalSlides = 16;

const slideImage = document.getElementById("slideImage");
const nextButton = document.getElementById("nextButton");
const imageButton = document.getElementById("imageButton");


// SPECIAL BUTTON IMAGES
const buttonImages = {
    2: "images/2tur.png",
    14: "images/14sticker.png"
};


function showSlide() {

    // ALWAYS change the background according to the slide number
    slideImage.src = `images/${currentSlide}.png`;

    // Hide both buttons first
    nextButton.style.display = "none";
    nextButton.style.pointerEvents = "none";

    imageButton.style.display = "none";
    imageButton.style.pointerEvents = "none";


    // =========================
    // SLIDE 2
    // =========================

    if (currentSlide === 2) {

        imageButton.src = buttonImages[2];

        imageButton.classList.remove("slide14-button");
        imageButton.classList.add("slide2-button");

        imageButton.style.display = "block";
        imageButton.style.pointerEvents = "auto";
    }


    // =========================
    // SLIDE 14
    // =========================

    else if (currentSlide === 14) {

        imageButton.src = buttonImages[14];

        imageButton.classList.remove("slide2-button");
        imageButton.classList.add("slide14-button");

        imageButton.style.display = "block";
        imageButton.style.pointerEvents = "auto";
    }


    // =========================
    // NORMAL SLIDES
    // =========================

    else if (currentSlide < 16) {

        nextButton.style.display = "block";
        nextButton.style.pointerEvents = "auto";
    }


    // =========================
    // SLIDE 16
    // =========================

    else {

        nextButton.style.display = "none";
        imageButton.style.display = "none";
    }
}


// NEXT BUTTON / IMAGE BUTTON
function nextSlide() {

    if (currentSlide < totalSlides) {

        currentSlide++;

        showSlide();
    }
}


// SHOW SLIDE 1 WHEN WEBSITE OPENS
showSlide();