// =================== Daftar Section ===================
const sections = [
  "header",
  "hero",
  "about",
  "services",
  "portfolio",
  "testimonials",
  "contact",
  "footer"
];

// =================== Load Semua Section (async-await) ===================
async function loadSections() {
  for (const section of sections) {
    try {
      const res = await fetch(`./sections/${section}.html`);
      const html = await res.text();

      const target = document.getElementById(section);
      if (target) target.innerHTML = html;

      // Jalankan fungsi tambahan
      if (section === "header") initHeaderMenu();
      if (section === "services") loadServices();

    } catch (err) {
      console.error(`Gagal memuat ${section}:`, err);
    }
  }
}

// Jalankan loader
loadSections();

// =================== Fungsi Hamburger Menu ===================
function initHeaderMenu() {
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobile-menu");

  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.contains("scale-y-100");

    mobileMenu.classList.toggle("hidden", isOpen);
    mobileMenu.classList.toggle("scale-y-100", !isOpen);
    mobileMenu.classList.toggle("opacity-100", !isOpen);
    mobileMenu.classList.toggle("scale-y-0", isOpen);
    mobileMenu.classList.toggle("opacity-0", isOpen);

    hamburger.classList.toggle("open");
  });

  document.querySelectorAll("#mobile-menu a").forEach(link => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("hidden", "scale-y-0", "opacity-0");
      hamburger.classList.remove("open");
    });
  });
}

// =================== Load Services dari API (async-await) ===================
async function loadServices() {
  try {
    const res = await fetch("http://localhost:3000/api/services");
    const services = await res.json();

    const list = document.getElementById("service-list");
    if (!list) return;

    list.className = `
      grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 
      gap-8 items-stretch max-w-7xl mx-auto
    `;
    list.innerHTML = "";

    services.forEach(s => {
      const card = document.createElement("div");
      card.className = `
        bg-blue-100/90 shadow-lg rounded-2xl p-6 sm:p-8 
        flex flex-col justify-between text-center 
        hover:-translate-y-2 hover:shadow-2xl transition h-full
      `;

      card.innerHTML = `
        <div class="flex flex-col items-center flex-grow pt-4">
          <img 
            src="http://localhost:3000/${s.image}" 
            alt="${s.name}" 
            class="rounded-lg mb-4 sm:mb-6 w-full h-40 sm:h-48 object-cover shadow-md"
          >
          <h3 class="text-lg sm:text-xl font-semibold text-blue-700 mb-2">${s.name}</h3>
          <p class="text-gray-700 text-sm sm:text-base mb-4">Harga: Rp ${s.price.toLocaleString()}</p>
        </div>
      `;

      list.appendChild(card);
    });

  } catch (err) {
    console.error("Gagal memuat layanan:", err);
  }
}
