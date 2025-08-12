const displayText = document.getElementById("displayText");
    const input = document.getElementById("textInput");
    const button = document.getElementById("updateBtn");

    button.addEventListener("click", () => {
      const newText = input.value;
      displayText.textContent = newText;
    });