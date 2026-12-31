document.addEventListener("submit", async (e) => {
  const form = e.target;
  if (form.dataset.auth !== "register") return;
  e.preventDefault();

  const response = await fetch("./api/register.php", {
    method: "POST",
    body: new FormData(form),
  });
  const result = await response.json();

  form.querySelector(".auth-message").textContent = result.ok
    ? "created successfully!"
    : "no";
});
