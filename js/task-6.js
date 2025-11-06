function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

document.addEventListener("DOMContentLoaded", () => {
  const input = document.querySelector('input[type="number"]');
  const createButton = document.querySelector("button[data-create]");
  const destroyButton = document.querySelector("button[data-destroy]");
  const boxesContainer = document.getElementById("boxes");

  if (!input || !createButton || !destroyButton || !boxesContainer) {
    console.warn("Gerekli element(ler) bulunamadı.");
    return;
  }

  createButton.addEventListener("click", handleCreate);
  function handleCreate() {
    const amount = parseInt(input.value);

    //validasyon
    if (amount < 1 || amount > 100 || isNaN(amount)) {
      alert("Lütfen 1 ile 100 arasında geçerli bir sayı girin.");
      return;
    }

    //mevcut koleksiyonu temizleme ve yeni koleksiyon oluşturma
    destroyBoxes();
    createBoxes(amount);

    //inputu temizleme
    input.value = "";
  }

  destroyButton.addEventListener("click", destroyBoxes);

  function createBoxes(amount) {
    const boxes = [];
    let size = 30; //ilk kutu boyutu

    for (let i = 0; i < amount; i++) {
      const box = document.createElement("div");
      box.classList.add("box");
      box.style.width = `${size}px`;
      box.style.height = `${size}px`;
      box.style.backgroundColor = getRandomHexColor();
      size += 10; //her kutu için boyutu artırma
      box.textContent = i + 1; //kutulara numara ekleme
      box.title = `Size ${size}px x ${size}px`; //boyut bilgisi ekleme

      boxes.push(box);
    }
    boxesContainer.append(...boxes);
  }
  function destroyBoxes() {
    boxesContainer.innerHTML = "";
  }
});
