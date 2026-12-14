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

// Treści i zdjęcia spokojnie pojawiają się przy przewijaniu.
// Pomijamy, jeśli ktoś ma w systemie wyłączone animacje.
const bezAnimacji = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !bezAnimacji) {
  const obserwator = new IntersectionObserver((wpisy) => {
    wpisy.forEach((wpis) => {
      if (wpis.isIntersecting) {
        wpis.target.classList.add("widoczne");
        obserwator.unobserve(wpis.target);
      }
    });
  }, { threshold: 0.1 });

  const animuj = (element, ...klasy) => {
    element.classList.add(...klasy);
    obserwator.observe(element);
  };

  // Teksty i boxy: delikatnie od dołu.
  document
    .querySelectorAll(".sekcja h2, .grupa, .karta, .cennik, .o-mnie > div, .rezerwacja")
    .forEach((element) => animuj(element, "pojawia"));

  // Zdjęcia: wjeżdżają z różnych stron.
  animuj(document.querySelector(".baner-zdjecie"), "wjazd", "wjazd-prawo");
  animuj(document.querySelector(".o-mnie-zdjecie"), "wjazd", "wjazd-lewo");

  const strony = ["wjazd-lewo", "wjazd-gora", "wjazd-prawo"];
  document.querySelectorAll(".galeria img").forEach((zdjecie, numer) => {
    // kolejne zdjęcia w rzędzie ruszają z małym opóźnieniem
    zdjecie.style.setProperty("--opoznienie", (numer % 3) * 180 + "ms");
    animuj(zdjecie, "wjazd", strony[numer % 3]);
  });
}

// Slider: kliknięcie zdjęcia w sekcji „Gabinet” otwiera je w dużym rozmiarze.
const slider = document.querySelector(".slider");
const okno = slider.querySelector(".slider-okno");
const tasma = slider.querySelector(".slider-tasma");
const opis = slider.querySelector(".slider-opis");
const miniatury = [...document.querySelectorAll(".galeria a")];
let aktualne = 0;

function pokaz(numer) {
  // po ostatnim zdjęciu wracamy do pierwszego i odwrotnie
  aktualne = (numer + miniatury.length) % miniatury.length;
  tasma.style.transform = `translateX(-${aktualne * 100}%)`;
  const nazwa = miniatury[aktualne].querySelector("img").alt;
  opis.textContent = `${aktualne + 1} / ${miniatury.length} · ${nazwa}`;
}

miniatury.forEach((link, numer) => {
  const duze = document.createElement("img");
  duze.src = link.href;
  duze.alt = link.querySelector("img").alt;
  duze.draggable = false;
  tasma.append(duze);

  link.addEventListener("click", (zdarzenie) => {
    zdarzenie.preventDefault();
    slider.showModal();
    // przy otwieraniu od razu właściwe zdjęcie, bez przesuwania przez poprzednie
    tasma.classList.add("bez-ruchu");
    pokaz(numer);
    tasma.offsetWidth;
    tasma.classList.remove("bez-ruchu");
  });
});

slider.querySelectorAll(".slider-strzalka").forEach((przycisk) => {
  przycisk.addEventListener("click", () => pokaz(aktualne + Number(przycisk.dataset.krok)));
});
slider.querySelector(".slider-zamknij").addEventListener("click", () => slider.close());

// Kliknięcie w ciemne tło zamyka. Klawisz Esc działa sam.
slider.addEventListener("click", (zdarzenie) => {
  if (zdarzenie.target === slider) slider.close();
});

// Strzałki na klawiaturze.
slider.addEventListener("keydown", (zdarzenie) => {
  if (zdarzenie.key === "ArrowLeft") pokaz(aktualne - 1);
  if (zdarzenie.key === "ArrowRight") pokaz(aktualne + 1);
});

// Przesunięcie palcem lub myszką w bok.
let poczatek = null;
okno.addEventListener("pointerdown", (zdarzenie) => { poczatek = zdarzenie.clientX; });
okno.addEventListener("pointerup", (zdarzenie) => {
  if (poczatek === null) return;
  const przesuniecie = zdarzenie.clientX - poczatek;
  if (Math.abs(przesuniecie) > 40) pokaz(aktualne + (przesuniecie < 0 ? 1 : -1));
  poczatek = null;
});

// Wieża z kamieni nad tytułami sekcji i w przeciwwskazaniach.
const wiezaZKamieni = document.getElementById("kamienie");

document.querySelectorAll(".sekcja h2, .przeciw-tresc").forEach((element) => {
  element.prepend(wiezaZKamieni.content.cloneNode(true));
});
