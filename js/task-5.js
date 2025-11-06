function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

document.addEventListener("DOMContentLoaded", () => {
  const changeColorBtn = document.querySelector(".change-color");
  const colorText = document.querySelector(".color");
  const body = document.body;

  changeColorBtn.addEventListener("click", () => {
    //rast gele renk oluşturma fonksiyonu
    const newColor = getRandomHexColor();

    //arka plan rengini değiştirme ve metni güncelleme
    body.style.backgroundColor = newColor;

    //metni güncelleme
   const colorSpan = document.querySelector(".color");
    colorSpan.textContent = newColor;
  });
});
