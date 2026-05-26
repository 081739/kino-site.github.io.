fetch("header.html")
  .then(response => response.text())
  .then(data => {
    document.querySelector(".header-placeholder").outerHTML = data
  })

fetch("footer.html")
  .then(response => response.text())
  .then(data => {
    document.querySelector(".footer-placeholder").outerHTML = data
  })

fetch("subscribe.html")
  .then(response => response.text())
  .then(data => {
    document.querySelector(".subscribe-placeholder").outerHTML = data
  })
