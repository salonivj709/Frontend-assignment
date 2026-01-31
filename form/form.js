const form = document.getElementById("myForm");
const nameInput = document.getElementById("name");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const password = document.getElementById("password");

form.addEventListener("submit", function(e) {
  e.preventDefault();
  validate();
});

function validate() {
  if(nameInput.value === "") {
    showError(nameInput, "Name required");
  } else {
    showSuccess(nameInput);
  }

  if(!email.value.includes("@")) {
    showError(email, "Enter valid email");
  } else {
    showSuccess(email);
  }

  if(phone.value.length < 10) {
    showError(phone, "Enter 10 digit phone");
  } else {
    showSuccess(phone);
  }

  if(password.value.length < 6) {
    showError(password, "Min 6 characters");
  } else {
    showSuccess(password);
  }
}

function showError(input, message) {
  const small = input.parentElement.querySelector("small");
  small.innerText = message;
  input.style.borderColor = "#f87171";
}

function showSuccess(input) {
  const small = input.parentElement.querySelector("small");
  small.innerText = "";
  input.style.borderColor = "#4ade80";
}
