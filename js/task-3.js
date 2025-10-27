const input = document.getElementById("name-input");
const output = document.getElementById("name-output");

input.addEventListener("input", function () {
  const name = input.value.trim();

  if (name === "") {
    output.textContent = "Anonymous";
  } else {
    output.textContent = name;
  }
});
