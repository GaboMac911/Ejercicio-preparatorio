// Botón de tema claro/oscuro
const toggleThemeBtn = document.getElementById('toggleTheme');
toggleThemeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
});

// Botón de mostrar más información
const toggleInfoBtn = document.getElementById('toggleInfo');
const extraInfo = document.getElementById('extraInfo');

toggleInfoBtn.addEventListener('click', () => {
  if (extraInfo.style.display === "none") {
    extraInfo.style.display = "block";
    toggleInfoBtn.textContent = "Ocultar información";
  } else {
    extraInfo.style.display = "none";
    toggleInfoBtn.textContent = "Ver más información";
  }
});
