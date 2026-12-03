const posterLink = document.getElementById("scheduling-poster");
const posterDialog = document.getElementById("poster-dialog");

if (typeof posterDialog.showModal === "function") {
  const posterImage = posterDialog.querySelector("img");
  posterLink.setAttribute("aria-haspopup", "dialog");

  posterLink.addEventListener("click", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

    event.preventDefault();
    if (posterImage.src !== posterLink.href) posterImage.src = posterLink.href;
    posterDialog.showModal();
  });

  posterDialog.addEventListener("click", (event) => {
    if (event.target === posterDialog) posterDialog.close();
  });
}
