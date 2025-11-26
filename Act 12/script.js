const textarea = document.getElementById("text");
const counter = document.getElementById("counter");
const max = 250;

textarea.addEventListener("input", () => {
    const length = textarea.value.length;
    counter.textContent = `${length} / ${max}`;

    if (length >= max) {
        textarea.classList.add("limit");
    } else {
        textarea.classList.remove("limit");
    }
});
