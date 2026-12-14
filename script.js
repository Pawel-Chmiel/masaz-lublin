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

// Formularz na razie niczego nie wysyła. Pokazujemy tylko informację,
// żeby zadzwonić. Później można podłączyć usługę wysyłki wiadomości.
const formularz = document.getElementById("formularz");
const info = document.getElementById("formularz-info");

formularz.addEventListener("submit", (zdarzenie) => {
  zdarzenie.preventDefault();
  info.textContent = "Formularz jeszcze nie działa. Zadzwoń lub napisz e-mail – dane są obok.";
  info.hidden = false;
});
