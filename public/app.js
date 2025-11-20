document.getElementById("bronForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const form = e.target;
  const data = new FormData(form);

  const response = await fetch("/bron", {
    method: "POST",
    body: data,
  });

  const result = await response.json();

  if (result.success) {
    document.getElementById("msg").textContent = "Сәтті жіберілді!";
    form.reset();
  } else {
    document.getElementById("msg").textContent = "Қате бар: " + result.error;
  }
});
