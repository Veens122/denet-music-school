document.addEventListener("DOMContentLoaded", function () {
  fetch("snippets/header.html")
    .then((response) => response.text())
    .then((data) => {
      document.getElementById("header-container").innerHTML = data;

      const script = document.createElement("script");
      script.src = "assets/js/header.js";
      document.body.appendChild(script);
    })
    .catch((error) => console.error("Error loading header:", error));

  if (document.getElementById("footer-container")) {
    fetch("snippets/footer.html")
      .then((response) => response.text())
      .then((data) => {
        document.getElementById("footer-container").innerHTML = data;
      })
      .catch((error) => console.error("Error loading footer:", error));
  }
});
