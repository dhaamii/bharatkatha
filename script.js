"use strict";

////////////////// SELECT ALL IMAGES & NAME IT
const images = document.querySelectorAll(
  ".home_img, .home_img2, .home_imgmap, .home_hanuman-img, .hidden"
);

/////////////// WHEN AN IMAGED CLICKED, OPEN SAME IMAGE ON NEW TAB
function handleImageClick() {
  const imageUrl = this.getAttribute("src");
  window.open(imageUrl, "_blank");
}
images.forEach(function (image) {
  image.addEventListener("click", handleImageClick);
});

///// WHEN A TEXT CLICKED, CHANGE THE IMAGE WITH ANOTHER ONE ON SAME PAGE

let mapImage = document.getElementById("mapImage");
let defaultImageSrc = "img/map.jpg";
let anotherImageSrc = "img/mapHindu.jpg";
let isDefaultImage = true;

function changeImage() {
  if (isDefaultImage) {
    mapImage.src = anotherImageSrc;
    isDefaultImage = false;
  } else {
    mapImage.src = defaultImageSrc;
    isDefaultImage = true;
  }
}

//////////////////////// WHEN A TEXT CLICKED, OPEN IMAGE ON SAME PAGE

function openModal() {
  document.getElementById("myModal").style.display = "block";
}

function closeModal() {
  document.getElementById("myModal").style.display = "none";
}

function openModal_login() {
  document.getElementById("myModal_login").style.display = "block";
  // document.querySelector("login").style.display = "block";
}

function closeModal_login() {
  document.getElementById("myModal_login").style.display = "none";
}

//////////////////////// WHEN A TEXT/ICON CLICKED, OPEN IMAGE ON SAME PAGE

function openModal_Shiv() {
  document.getElementById("myModal_Shiv").style.display = "block";
}

function closeModal_Shiv() {
  document.getElementById("myModal_Shiv").style.display = "none";
}

////////////////////////  WHEN TEXT HOVER, CHANGE FONT TO BIGGER ONE
//  in CSS
//   li:hover h6 {
//     font-size: 24px;
//   }
//
///////////////// WHEN ARROW BUTTON CLICKED, CHANGE IMAGES AND TEXT

let currentIndex = 0;
const imageIds = [
  "homeHanuman",
  "homeGanesh",
  "homeKali",
  "homeRam",
  "homeBrahma",
];
const textIds = [
  "homeHanumanText",
  "homeGaneshText",
  "homeKaliText",
  "homeRamText",
  "homeBrahmaText",
];

const dotButtons = document.getElementsByClassName("dot");

function toggleImagesRight() {
  const arrowButton = document.getElementById("homeArrow");
  document.getElementById(imageIds[currentIndex]).style.display = "none";
  document.getElementById(textIds[currentIndex]).style.display = "none";
  dotButtons[currentIndex].classList.remove("dot--fill");

  currentIndex = (currentIndex + 1) % imageIds.length;
  document.getElementById(imageIds[currentIndex]).style.display =
    "inline-block";
  document.getElementById(textIds[currentIndex]).style.display = "block";
  dotButtons[currentIndex].classList.add("dot--fill");
}

function toggleImagesLeft() {
  const arrowButton = document.getElementById("homeArrow");
  document.getElementById(imageIds[currentIndex]).style.display = "none";
  document.getElementById(textIds[currentIndex]).style.display = "none";
  dotButtons[currentIndex].classList.remove("dot--fill");

  currentIndex = (currentIndex - 1 + imageIds.length) % imageIds.length;
  document.getElementById(imageIds[currentIndex]).style.display =
    "inline-block";
  document.getElementById(textIds[currentIndex]).style.display = "block";
  dotButtons[currentIndex].classList.add("dot--fill");
}
