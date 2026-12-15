const projects = [
  {
    name: "ATTIX Tensile Corporation",
    category: ["Website"],
    status: "Live",
    visual: "ATTIX<br>TENSILE",
    intro: "Website company profile untuk bisnis struktur membran dan tensile.",
    goal: "Menyajikan profil perusahaan dan layanan dalam website yang mudah dibagikan dan digunakan di perangkat mobile.",
    work: [
      "Membangun website company profile",
      "Memasang logo resmi",
      "Memperbaiki preview saat tautan dibagikan",
      "Merapikan tampilan mobile dan footer",
    ],
    tech: [
      "Website company profile",
      "Optimasi metadata berbagi",
      "Responsive web",
    ],
    url: "https://attixtensile.my.id",
  },
  {
    name: "PT BPP Sukabumi",
    category: ["Website"],
    status: "Live · perbaikan berlanjut",
    visual: "PT BPP<br>SUKABUMI",
    intro: "Website perusahaan yang sudah ada dan saya lanjutkan perbaikannya.",
    goal: "Menjaga website perusahaan tetap berjalan sambil melanjutkan pembaruan.",
    work: [
      "Melanjutkan dan memperbaiki website yang sudah ada",
      "Menjalankan aplikasi di VPS dengan Docker, nginx, dan HTTPS",
    ],
    tech: ["Next.js", "Docker", "nginx", "HTTPS"],
    url: "https://ptbppsukabumi.com",
  },
  {
    name: "B-Rate",
    category: ["Aplikasi"],
    status: "Pengembangan berlanjut",
    visual: "B-RATE",
    intro: "Aplikasi akuntansi desktop offline-first untuk UMKM. Versi 1.0.18.",
    goal: "Mencatat alur transaksi dan pembukuan secara lokal, termasuk saat perangkat tidak tersambung internet.",
    work: ["Penjualan dan pembelian", "Stok", "Jurnal double-entry", "Laporan"],
    tech: ["Next.js", "React", "TypeScript", "Electron", "SQLite lokal"],
    note: "Lisensi, login dan hak akses, serta unit test masih dikerjakan.",
  },
  {
    name: "Identifikasi kemasan obat",
    category: ["Aplikasi", "Riset"],
    status: "Prototipe riset",
    visual: "KENALI<br>KEMASAN",
    intro:
      "Prototipe aplikasi web riset untuk membantu penyandang tunanetra mengenali kemasan obat.",
    goal: "Menguji alur dari kamera hingga hasil bacaan suara berbahasa Indonesia.",
    work: [
      "Kamera menangkap kemasan",
      "YOLOv8 mendeteksi kemasan",
      "EasyOCR membaca teks",
      "Hasil dicocokkan ke data obat lalu dibacakan dengan text-to-speech Bahasa Indonesia",
    ],
    tech: [
      "Aplikasi web",
      "YOLOv8",
      "EasyOCR",
      "Text-to-speech Bahasa Indonesia",
    ],
    note: "Model belum dilatih khusus untuk kemasan obat. Pengumpulan dataset, anotasi, dan training adalah tahap berikutnya.",
  },
  {
    name: "DataInsight Web",
    category: ["Aplikasi", "Riset"],
    status: "Tahap perencanaan",
    visual: "DATA<br>INSIGHT",
    intro: "Rencana aplikasi web analisis data tanpa coding.",
    goal: "Pengguna mengunggah CSV atau XLSX untuk melihat profil data dan analisis visual.",
    work: [
      "Profil data dan statistik deskriptif",
      "Grafik bar, line, scatter, histogram, dan matriks korelasi",
      "Ekspor PDF",
    ],
    tech: ["CSV dan XLSX", "Analisis data", "Visualisasi data", "Ekspor PDF"],
    note: "Proposal, WBS, jadwal, anggaran, dan pilihan teknologi sudah siap. Implementasi belum dimulai.",
  },
];

const list = document.querySelector("#project-list");
const dialog = document.querySelector(".project-dialog");
const detail = document.querySelector(".dialog-content");

const filterStatus = document.querySelector("#filter-status");

function renderProjects(filter = "Semua") {
  const items = projects
    .map((project, index) => ({ project, index }))
    .filter(
      ({ project }) => filter === "Semua" || project.category.includes(filter),
    );

  filterStatus.textContent = `Menampilkan ${items.length} proyek${filter === "Semua" ? "" : ` pada kategori ${filter}`}.`;

  list.innerHTML = items.length
    ? items
        .map(
          ({ project, index }) => `
    <article class="project-row">
      <div class="project-visual" aria-hidden="true">
        <span class="project-number">${String(index + 1).padStart(2, "0")} / 05</span>
        <span class="visual-word">${project.visual}</span>
      </div>
      <div class="project-info">
        <div class="project-meta">
          <span class="project-category">${project.category.join(" · ")}</span>
          <span class="project-status">${project.status}</span>
        </div>
        <h3>${project.name}</h3>
        <p>${project.intro}</p>
        <ul class="tech-chips" aria-label="Teknologi ${project.name}">
          ${project.tech
            .slice(0, 4)
            .map((item) => `<li>${item}</li>`)
            .join("")}
        </ul>
        <div class="project-actions">
          <button class="project-open" type="button" data-project="${index}" aria-label="Lihat detail ${project.name}">Baca detail</button>
          ${project.url ? `<a class="project-live" href="${project.url}" target="_blank" rel="noreferrer" aria-label="Buka website live ${project.name} di tab baru">Buka website live <span aria-hidden="true">↗</span></a>` : ""}
        </div>
      </div>
    </article>`,
        )
        .join("")
    : '<p class="empty-state">Belum ada proyek pada kategori ini.</p>';
}

document.querySelector(".filters").addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  document.querySelectorAll(".filter-button").forEach((item) => {
    const selected = item === button;
    item.classList.toggle("is-active", selected);
    item.setAttribute("aria-pressed", String(selected));
  });
  renderProjects(button.dataset.filter);
});

let lastProjectButton = null;

list.addEventListener("click", (event) => {
  const button = event.target.closest("[data-project]");
  if (!button) return;
  lastProjectButton = button;
  const project = projects[Number(button.dataset.project)];
  detail.innerHTML = `
    <p class="eyebrow">${project.category.join(" / ")}</p>
    <h2 id="dialog-title">${project.name}</h2>
    <span class="dialog-status">${project.status}</span>
    <p>${project.goal}</p>
    <h3>Yang saya kerjakan</h3>
    <ul>${project.work.map((item) => `<li>${item}</li>`).join("")}</ul>
    <h3>Teknologi dan ruang lingkup</h3>
    <ul class="tech-chips dialog-chips">${project.tech.map((item) => `<li>${item}</li>`).join("")}</ul>
    ${project.note ? `<p class="dialog-note">${project.note}</p>` : ""}
    ${project.url ? `<a class="text-link" href="${project.url}" target="_blank" rel="noreferrer">Buka website live</a>` : ""}`;
  dialog.showModal();
  document.querySelector(".dialog-close").focus();
});

document
  .querySelector(".dialog-close")
  .addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener("close", () => {
  if (lastProjectButton && document.contains(lastProjectButton))
    lastProjectButton.focus();
});

const skills = [
  [
    "Pengembangan website",
    "Membangun website company profile dan melanjutkan pengembangan website perusahaan.",
    ["Next.js", "Website responsive", "Metadata berbagi"],
  ],
  [
    "Aplikasi web dan desktop",
    "Membangun aplikasi web dan aplikasi desktop offline-first.",
    ["React", "TypeScript", "Next.js", "Electron"],
  ],
  [
    "Backend dan data",
    "Menjalankan website di VPS serta mengelola data aplikasi secara lokal.",
    ["Docker", "nginx", "SQLite", "Jurnal double-entry"],
  ],
  [
    "AI dan computer vision",
    "Merangkai alur riset untuk mendeteksi kemasan, membaca teks, dan menyampaikan hasil suara.",
    ["YOLOv8", "EasyOCR", "Text-to-speech Bahasa Indonesia"],
  ],
  [
    "Interaksi dan 3D di browser",
    "Membuat interaksi pointer dan transformasi perspektif dengan CSS dan JavaScript browser.",
    ["CSS perspective", "Pointer interaction", "Reduced motion"],
  ],
];
const tabs = document.querySelector(".skill-tabs");
const panel = document.querySelector(".skill-content");
tabs.innerHTML = skills
  .map(
    ([name], index) =>
      `<button class="skill-tab" type="button" role="tab" id="skill-tab-${index}" aria-controls="skill-panel" aria-selected="${index === 0}" tabindex="${index === 0 ? 0 : -1}">${name}</button>`,
  )
  .join("");
function selectSkill(index) {
  const [name, description, items] = skills[index];
  tabs.querySelectorAll('[role="tab"]').forEach((tab, i) => {
    tab.setAttribute("aria-selected", String(i === index));
    tab.tabIndex = i === index ? 0 : -1;
  });
  panel.setAttribute("aria-labelledby", `skill-tab-${index}`);
  panel.innerHTML = `<strong>${name}</strong>${description}<p>${items.join(" · ")}</p>`;
}
tabs.addEventListener("click", (event) => {
  const tab = event.target.closest('[role="tab"]');
  if (tab) selectSkill(Number(tab.id.split("-").at(-1)));
});
tabs.addEventListener("keydown", (event) => {
  if (
    ![
      "ArrowDown",
      "ArrowUp",
      "ArrowLeft",
      "ArrowRight",
      "Home",
      "End",
    ].includes(event.key)
  )
    return;
  event.preventDefault();
  const current = [...tabs.children].indexOf(document.activeElement);
  const next =
    event.key === "Home"
      ? 0
      : event.key === "End"
        ? skills.length - 1
        : (current +
            (event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : -1) +
            skills.length) %
          skills.length;
  tabs.children[next].focus();
  selectSkill(next);
});
selectSkill(0);

const hero = document.querySelector(".hero");
const browser = document.querySelector(".browser-card");
if (
  matchMedia("(pointer: fine)").matches &&
  !matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  hero.addEventListener("pointermove", (event) => {
    const bounds = hero.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    browser.style.transform = `rotateY(${-11 + x * 8}deg) rotateX(${5 - y * 7}deg) rotateZ(${4 + x * 2}deg)`;
  });
  hero.addEventListener("pointerleave", () => {
    browser.style.transform = "";
  });
}

if (
  "IntersectionObserver" in window &&
  !matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }),
    { threshold: 0.12 },
  );
  document
    .querySelectorAll(
      ".section-heading, .skills-intro, .skills-panel, .about-main, .contact-row",
    )
    .forEach((element) => {
      element.classList.add("reveal");
      observer.observe(element);
    });
}
const navLinks = document.querySelectorAll("[data-nav]");
if ("IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          const active = link.dataset.nav === entry.target.id;
          link.classList.toggle("is-active", active);
          if (active) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        });
      });
    },
    { rootMargin: "-35% 0px -55% 0px" },
  );
  ["karya", "keahlian", "tentang", "kontak"].forEach((id) => {
    const section = document.getElementById(id);
    if (section) navObserver.observe(section);
  });
}

document.querySelector("#year").textContent = new Date().getFullYear();
renderProjects();
