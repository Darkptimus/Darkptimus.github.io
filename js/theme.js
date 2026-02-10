//Button theme : Light & Dark
const themeBtn = document.getElementById("themeBtn");

//Sur click du bouton, toggle du theme
themeBtn.addEventListener("click", () => {

  //Lance l'animation
  document.body.classList.add("theme-transition");

  //Toggle du thème
  document.body.classList.toggle("dark");

  //Stoppe l'animation après 600 ms
  setTimeout(() => {
    document.body.classList.remove("theme-transition");
  }, 600);
});