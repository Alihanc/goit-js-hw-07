const categoriesList = document.querySelector("#categories");
if (!categoriesList) {
  console.warn(
    "#categories bulunamadı. Bu dosyayı tarayıcıda, index.html ile açın."
  );
} else {
  const categoriesItems = categoriesList.querySelectorAll(".item");
  console.log(`Toplam kategori sayısı: ${categoriesItems.length}`);

  categoriesItems.forEach((category, index) => {
    const categoryTitleEl = category.querySelector("h2");
    const items = category.querySelectorAll("li");

    const titleText = categoryTitleEl
      ? categoryTitleEl.textContent.trim()
      : "Başlık yok";
    console.log(`Kategori ${index + 1}: ${titleText}`);
    console.log(`İçindeki eleman sayısı: ${items.length}`);
  });
}
// ...existing code...
