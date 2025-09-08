// Modo oscuro/claro con el switch
const darkModeToggle = document.getElementById('darkModeToggle');
darkModeToggle.addEventListener('change', () => {
  document.body.classList.toggle('dark');
});

// Botón mostrar/ocultar información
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
