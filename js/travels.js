const images = [
    "../pics/slider-rome.png",
    "../pics/slider-paris.png",
    "../pics/slider-vienna.png"
];

const titles = [
    "Rome, Italy",
    "Paris, France",
    "Vienna, Austria"
];

let current = 0;

const sliderImage = document.getElementById("slider-image");
const sliderTitle = document.getElementById("slider-title");

function showSlide() {
    sliderImage.src = images[current];
    sliderImage.alt = titles[current];
    sliderTitle.textContent = titles[current];
}

document.getElementById("next").addEventListener("click", function () {
    current = (current + 1) % images.length;
    showSlide();
});

document.getElementById("prev").addEventListener("click", function () {
    current = (current - 1 + images.length) % images.length;
    showSlide();
});
