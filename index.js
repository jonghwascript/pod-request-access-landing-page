const form = document.querySelector(".c-form");
const emailInput = form.querySelector(".c-form__email");
const errorMessage = form.querySelector(".c-form__error");

const MESSAGES = {
  empty: "Oops! Please add your email",
  invalid: "Oops! Please check your email",
};

function getError(input) {
  if (input.value.trim() === "") return MESSAGES.empty;
  // type="email"인 input은 브라우저가 형식을 검사해 둔다
  if (input.validity.typeMismatch) return MESSAGES.invalid;
  return "";
}

function showError(message) {
  errorMessage.textContent = message;
  emailInput.setAttribute("aria-invalid", "true");
}

function clearError() {
  errorMessage.textContent = "";
  emailInput.removeAttribute("aria-invalid");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const message = getError(emailInput);

  if (message) {
    showError(message);
    emailInput.focus();
    return;
  }

  clearError();
  form.reset();
});

// 다시 입력하기 시작하면 에러 표시를 지운다
emailInput.addEventListener("input", () => {
  if (emailInput.hasAttribute("aria-invalid")) clearError();
});
