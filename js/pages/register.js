export async function register() {
  const messages = [
    "privet! 👋",
    "what is your name?",
    "your email",
    "set a password",
    "emoji?",
  ];

  const heading = document.querySelector("#regHeading");
  const stepOne = document.querySelector("#regStepOne");
  const stepTwo = document.querySelector("#regStepTwo");
  const stepThree = document.querySelector("#regStepThree");
  const button = document.querySelector("#regButton");

  heading.textContent = messages[1];

  button.addEventListener("click", () => {
    stepOne.classList.add("hidden");
    stepTwo.classList.remove("hidden");
    heading.textContent = messages[2];
  });
}
