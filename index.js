const textBox = document.getElementById("textBox");
const result = document.getElementById("result");
const toFahreint = document.getElementById("toFahreint");
const toCelcius = document.getElementById("toCelcius");
let temp;
const submit = document.getElementById("submit");

submit.onclick = function () {

  if (toFahreint.checked) {
    temp = Number(textBox.value);
    temp = (temp * 9) / 5 + 32;
    result.textContent = temp + "°F";


  } else if (toCelcius.checked) {
    temp = Number(textBox.value);
    temp = (temp - 32) * (5 / 9);
    result.textContent = temp + "°C";
  


  } else {
    result.textContent = "Select an Unit";
  }
}

