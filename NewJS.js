// FORMS AND FORM VALIDATION******************

let form = document.querySelector("form");
let input = document.querySelector("input");
let email = document.querySelector("#email");

let password = document.querySelector("#password");
form.addEventListener("submit", function (dets) {
  dets.preventDefault();

  document.querySelector("#email-error").textContent = "";

  document.querySelector("#password-error").textContent = "";

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  let emailcor = emailRegex.test(email.value);

  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  let passwordcor = passwordRegex.test(password.value);

  if (!emailcor) {
    document.querySelector("#email-error").textContent = "Email is incorrect";
  }
  if (!passwordcor) {
    document.querySelector("#password-error").textContent =
      "Password is incorrect";
  }
});
