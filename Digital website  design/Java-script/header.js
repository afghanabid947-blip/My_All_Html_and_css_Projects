fetch("header.html")
  .then((res) => res.text())
  .then((data) => {
    document.getElementsByClassName(".site-header").innerHTML = data;
  });
