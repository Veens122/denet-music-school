function loadHTML(selector, url, callback) {
  fetch(url)
    .then((res) => res.text())
    .then((data) => {
      const container = document.querySelector(selector);
      if (!container) return;

      container.innerHTML = data;
      if (callback) callback();
    })
    .catch((err) => console.error("HTML load error:", err));
}
