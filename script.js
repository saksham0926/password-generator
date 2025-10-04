const passwordInput = document.getElementById("password");
const checkboxes = document.querySelectorAll(".options input[type='checkbox']");
const generateBtn = document.querySelector(".generate-btn");
const copyBtn = document.querySelector(".copy-btn");
const numberInput = document.querySelector("input[type='number']");
const rangeInput = document.querySelector("input[type='range']");

const UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
const NUMERIC = "0123456789";
const SYMBOLS = "!@#$%^&*()_+=<>?/{}[]";

function generatePassword() {
  let length = parseInt(numberInput.value);
  let characters = "";

  if (checkboxes[0].checked) characters += UPPERCASE;
  if (checkboxes[1].checked) characters += LOWERCASE;
  if (checkboxes[2].checked) characters += NUMERIC;
  if (checkboxes[3].checked) characters += SYMBOLS;

  if (characters === "") {
    passwordInput.value = "Select at least 1 option!";
    return;
  }

  let password = "";
  for (let i = 0; i < length; i++) {
    password += characters.charAt(Math.floor(Math.random() * characters.length));
  }

  passwordInput.value = password;
}

generateBtn.addEventListener("click", generatePassword);

copyBtn.addEventListener("click", () => {
  if (passwordInput.value !== "") {
    navigator.clipboard.writeText(passwordInput.value);
    copyBtn.innerText = "✅";
    setTimeout(() => (copyBtn.innerText = "📋"), 1000);
  }
});

rangeInput.addEventListener("input", () => {
  numberInput.value = rangeInput.value;
});

numberInput.addEventListener("input", () => {
  rangeInput.value = numberInput.value;
});
