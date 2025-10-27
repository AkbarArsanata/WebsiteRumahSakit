function showPage(pageId) {
  document.querySelectorAll("section").forEach(sec => sec.classList.remove("active"));
  document.getElementById(pageId).classList.add("active");
  document.querySelectorAll("nav ul li a").forEach(a => a.classList.remove("active"));
  event.target.classList.add("active");
  window.scrollTo(0,0);
}

function openImage(img) {
  var modal = document.getElementById("imgModal");
  var modalImg = document.getElementById("modalImg");
  var captionText = document.getElementById("caption");
  modal.style.display = "block";
  modalImg.src = img.src;
  captionText.innerHTML = img.alt;
}

function closeImage() {
  document.getElementById("imgModal").style.display = "none";
}