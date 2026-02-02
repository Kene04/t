let slideIndex = 1;
showSlides(slideIndex);

// Next/previous controls
function plusSlides(n) {
  showSlides(slideIndex += n);
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  
  if (n > slides.length) {slideIndex = 1}    // Wrap back to first
  if (n < 1) {slideIndex = slides.length}    // Wrap back to last
  
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";  // Hide all slides
  }
  
  slides[slideIndex-1].style.display = "block"; // Show current slide
}