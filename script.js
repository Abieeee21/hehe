let currentSlide = 1;

const totalSlides = 16;

const slideImage = document.getElementById("slideImage");
const nextButton = document.getElementById("nextButton");
const imageButton = document.getElementById("imageButton");


// =============================
// YOUR IMAGE BUTTON FILES
// =============================

const buttonImages = {

    2: "images/2tur.png",

    14: "images/14sticker.png"

};


// =============================
// GO TO NEXT SLIDE
// =============================

function nextSlide() {

    currentSlide++;

    if (currentSlide > totalSlides) {
        return;
    }


    // Change main slide image

    slideImage.src = `images/${currentSlide}.png`;


    // Remove previous button positioning

    imageButton.classList.remove(
        "slide2-button",
        "slide14-button"
    );


    // =============================
    // SLIDE 2
    // =============================

    if (currentSlide === 2) {

        nextButton.style.display = "none";

        imageButton.src = buttonImages[2];

        imageButton.classList.add("slide2-button");

        imageButton.style.display = "block";
    }


    // =============================
    // SLIDE 14
    // =============================

    else if (currentSlide === 14) {

        nextButton.style.display = "none";

        imageButton.src = buttonImages[14];

        imageButton.classList.add("slide14-button");

        imageButton.style.display = "block";
    }


    // =============================
    // NORMAL SLIDES
    // =============================

    else if (currentSlide < 16) {

        nextButton.style.display = "block";

        imageButton.style.display = "none";
    }


    // =============================
    // FINAL SLIDE
    // =============================

    else {

        nextButton.style.display = "none";

        imageButton.style.display = "none";
    }
}