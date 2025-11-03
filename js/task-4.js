document.addEventListener("DOMContentLoaded", function () {
  const loginForm = document.querySelector(".login-form");

  loginForm.addEventListener("submit", handleFormSubmit);

  function handleFormSubmit(event) {
    //sayfanın yeniden yüklenmesini engellme
    event.preventDefault();

    //form elements özelliğini kullanarak form elemanlarına erişme
    const formElements = event.target.elements;
    const email = formElements.email.value.trim();
    const password = formElements.password.value.trim();

    //giriş değerlerini kontrol etme
    if (email === "" || password === "") {
      alert("Please fill in all fields!");
      return;
    }

    // verileri nesneye toplama
    const formData = {
      email: email,
      password: password,
    };

    //nesneyi konsola gönderme
    console.log("form verisi:", formData);

    //formu sıfırlama
    event.target.reset();
  }
});
