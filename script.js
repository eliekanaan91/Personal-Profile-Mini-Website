document.addEventListener("DOMContentLoaded", function () {
  const body = document.getElementById("body");
  const aboutLink = document.getElementById("about");
  const greetLink = document.getElementById("greet");
  const aboutSection = document.getElementById("aboutSection");
  const greetSection = document.getElementById("greetSection");

  const button = document.getElementById("button");
  const name = document.getElementById("name");
  const inputName = document.getElementById("inputName");
  const buttonClicks = document.getElementById("buttonClicks");
  const helloText = document.getElementById("helloText");
  const errorText = document.getElementById("error");

  let count = 0;

  function toggleBgColor() {
    if (body.style.backgroundColor === "grey") {
      body.style.backgroundColor = "white";
    } else {
      body.style.backgroundColor = "grey";
    }
  }

  aboutLink.addEventListener("click", function (event) {
    event.preventDefault();
    aboutSection.scrollIntoView({ behavior: "smooth" });
  });

  greetLink.addEventListener("click", function (event) {
    event.preventDefault();
    greetSection.scrollIntoView({ behavior: "smooth" });
  });

  button.addEventListener("click", function () {
    if (name.value) {
      errorText.style.display = "none";
      helloText.style.display = "block";
      inputName.innerText = name.value;
    } else {
      errorText.style.display = "block";
    }

    count += 1;
    buttonClicks.innerText = count;

    toggleBgColor();
  });
});
