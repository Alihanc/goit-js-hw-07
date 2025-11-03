//DOM elementleri seçme
const nameInput = document.getElementById("text-input");
const nameOutput = document.getElementById("name-output");

// input olayını dinleme
nameInput.addEventListener("input", updateNameOutPut);

function updateNameOutPut() {
  //giriş alma ve başındaki ve sondaki boşlukları temizleme
  const inputValue = nameInput.value.trim();

  //giriş boşsa veya sadece boşluklardan oluşuyorsa
  if (inputValue === "") {
    nameOutput.textContent = "Anonymous";
  } else {
    nameOutput.textContent = inputValue;
  }
}

//sayfa yüklenmedeiğinde başlanbgıç durumunu ayarlama
document.addEventListener("DOMContentLoaded", function () {
  updateNameOutPut();
});
