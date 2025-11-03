const images = [
  {
    url: "https://images.pexels.com/photos/140134/pexels-photo-140134.jpeg?dpr=2&h=750&w=1260",
    alt: "White and Black Long Fur Cat",
  },
  {
    url: "https://images.pexels.com/photos/213399/pexels-photo-213399.jpeg?dpr=2&h=750&w=1260",
    alt: "Orange and White Koi Fish Near Yellow Koi Fish",
  },
  {
    url: "https://images.pexels.com/photos/219943/pexels-photo-219943.jpeg?dpr=2&h=750&w=1260",
    alt: "Group of Horses Running",
  },
];
// DOM yüklendikten osnra çalıştırma
document.addEventListener("DOMContentLoaded", function () {
  createGallery();
});

function createGallery() {
  const galleryList = document.querySelector("#gallery");
  if (!galleryList) {
    console.warn(
      "#gallery bulunamadı. Bu dosyayı tarayıcıda, index.html ile açın."
    );
    return;
  }
  // 1. Yöntem: forEach ile ekleme
  images.forEach((image) => {
    const li = document.createElement("li");
    li.className = "gallery-item";

    const img = document.createElement("img");
    img.src = image.url;
    img.alt = image.alt;
    img.className = "gallery-image";

    li.append(img);
    galleryList.append(li);
  });
}
