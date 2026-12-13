console.log("script chargé avec succès");

const images = document.querySelectorAll(".carrousel figure img");
let carrouseulDisplay = 0;

setInterval(() => {
    images[carrouseulDisplay].classList.remove("active");
    carrouseulDisplay = (carrouseulDisplay+1)%images.length;
    images[carrouseulDisplay].classList.add("active");
}, 3000)
