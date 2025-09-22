document.addEventListener("DOMContentLoaded", function () {
  const num1Input = document.getElementById("num1");
  const num2Input = document.getElementById("num2");
  const resultDiv = document.getElementById("result");
  const errorMessage = document.getElementById("error-message");

  document
    .getElementById("add-btn")
    .addEventListener("click", () => calculate("+"));
  document
    .getElementById("subtract-btn")
    .addEventListener("click", () => calculate("-"));
  document
    .getElementById("multiply-btn")
    .addEventListener("click", () => calculate("*"));
  document
    .getElementById("divide-btn")
    .addEventListener("click", () => calculate("/"));

  function calculate(operation) {
    const num1 = parseFloat(num1Input.value);
    const num2 = parseFloat(num2Input.value);

    // Validasi input kosong atau bukan angka
    if (isNaN(num1) || isNaN(num2)) {
      resultDiv.textContent = "0";
      errorMessage.textContent =
        "❌ Input tidak valid. Harap masukkan angka yang benar.";
      errorMessage.style.display = "block";
      return;
    }

    errorMessage.style.display = "none"; // sembunyikan error jika valid
    let result;

    switch (operation) {
      case "+":
        result = num1 + num2;
        break;
      case "-":
        result = num1 - num2;
        break;
      case "*":
        result = num1 * num2;
        break;
      case "/":
        if (num2 === 0) {
          errorMessage.textContent = "❌ Tidak bisa dibagi dengan 0";
          errorMessage.style.display = "block";
          resultDiv.textContent = "0";
          return;
        }
        result = num1 / num2;
        break;
      default:
        result = 0;
    }

    resultDiv.textContent = Number.isInteger(result)
      ? result
      : parseFloat(result.toFixed(10));
  }
});
