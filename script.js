// Aktualny rok w stopce, żeby nie trzeba było go zmieniać co roku.
document.getElementById("rok").textContent = new Date().getFullYear();

// Menu na telefonie: przycisk ☰ pokazuje i chowa listę linków.
const menuPrzycisk = document.querySelector(".menu-przycisk");
const menu = document.querySelector(".menu");

menuPrzycisk.addEventListener("click", () => {
  const otwarte = menu.classList.toggle("otwarte");
  menuPrzycisk.setAttribute("aria-expanded", otwarte);
});

// Po kliknięciu linku w menu chowamy je z powrotem.
menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("otwarte");
    menuPrzycisk.setAttribute("aria-expanded", false);
  });
});
