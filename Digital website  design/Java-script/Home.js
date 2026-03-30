const slider = document.getElementById("slider");
const next = document.querySelector(".next");
const prev = document.querySelector(".prev");

next.addEventListener("click", () => {
  const maxScroll = slider.scrollWidth - slider.clientWidth;

  if (slider.scrollLeft >= maxScroll - 10) {
    slider.scrollLeft = 0; // jump to start
  } else {
    slider.scrollLeft += 400;
  }
});

prev.addEventListener("click", () => {
  if (slider.scrollLeft <= 0) {
    slider.scrollLeft = slider.scrollWidth; // jump to end
  } else {
    slider.scrollLeft -= 400;
  }
});

fetch("/components/header.html")
  .then((res) => res.text())
  .then((data) => (document.getElementById("header").innerHTML = data));
