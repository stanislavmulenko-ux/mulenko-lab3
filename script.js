// Лабораторна робота №3, варіант 2. Вертикальна галерея зображень

var gallery = document.getElementById("gallery");
var btnUp = document.getElementById("btn-up");
var btnDown = document.getElementById("btn-down");
var form = document.getElementById("props");
var inputWidth = document.getElementById("img-width");
var inputHeight = document.getElementById("img-height");
var inputBorder = document.getElementById("img-border");
var inputAlt = document.getElementById("img-alt");
var selectedName = document.getElementById("selected-name");
var message = document.getElementById("message");

var selected = null; // вибране зображення

// Вибір зображення клацанням миші
gallery.addEventListener("click", function (event) {
  if (event.target.tagName !== "IMG") {
    return;
  }
  if (selected !== null) {
    selected.classList.remove("selected");
  }
  selected = event.target;
  selected.classList.add("selected");
  showProperties();
  message.textContent = "";
});

// Показати властивості вибраного зображення у формі
function showProperties() {
  selectedName.textContent = selected.alt;
  inputWidth.value = selected.width;
  inputHeight.value = selected.height;
  inputBorder.value = parseInt(getComputedStyle(selected).borderTopWidth);
  inputAlt.value = selected.alt;
  updateButtons();
}

// Кнопки неактивні, якщо рухати нікуди
function updateButtons() {
  btnUp.disabled = (selected === null || selected.previousElementSibling === null);
  btnDown.disabled = (selected === null || selected.nextElementSibling === null);
}

// Перемістити зображення вгору
btnUp.addEventListener("click", function () {
  if (selected !== null && selected.previousElementSibling !== null) {
    gallery.insertBefore(selected, selected.previousElementSibling);
    updateButtons();
  }
});

// Перемістити зображення вниз
btnDown.addEventListener("click", function () {
  if (selected !== null && selected.nextElementSibling !== null) {
    gallery.insertBefore(selected.nextElementSibling, selected);
    updateButtons();
  }
});

// Застосувати нові властивості до вибраного зображення
form.addEventListener("submit", function (event) {
  event.preventDefault(); // сторінка не перезавантажується
  if (selected === null) {
    message.textContent = "Спочатку виберіть зображення!";
    message.style.color = "#c0392b";
    return;
  }
  selected.width = inputWidth.value;
  selected.height = inputHeight.value;
  selected.style.borderWidth = inputBorder.value + "px";
  selected.alt = inputAlt.value;
  selected.title = inputAlt.value;
  selectedName.textContent = selected.alt;
  message.textContent = "Зміни застосовано.";
  message.style.color = "#388e3c";
});

updateButtons();
