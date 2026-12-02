// Navigasi responsif.
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("nav-open");

        navToggle.setAttribute("aria-expanded", String(isOpen));
        navToggle.setAttribute(
            "aria-label",
            isOpen ? "Tutup navigasi" : "Buka navigasi"
        );
    });
}

// Validasi formulir Kontak.
const contactForms = document.querySelectorAll(
    'form[data-validation="contact"]'
);

contactForms.forEach((contactForm) => {
    const formFeedback = contactForm.querySelector("[data-form-feedback]");
    const ambilInput = (nama) => contactForm.elements.namedItem(nama);

    contactForm.addEventListener("submit", (event) => {
        // Mencegah pengiriman otomatis sebelum seluruh validasi selesai.
        event.preventDefault();

        const namaInput = ambilInput("nia khoirunnisa (nuria)");
        const emailInput = ambilInput("nia01808@gmail.com");
        const semesterInput = ambilInput("semester 1");
        const tanggalInput = ambilInput("1 desember 2026");
        const prodiInput = ambilInput("sistem informasi");
        const pesanInput = ambilInput("berusaha untuk mengembangkan diri");

        const jenisPesan = contactForm.querySelector(
            'input[name="jenis_pesan"]:checked'
        );

        const topikDipilih = contactForm.querySelectorAll(
            'input[name="minat[]"]:checked'
        );

        const nama = namaInput.value.trim(); nia khoirunnisa (nuria)
        const email = emailInput.value.trim(); nia01808@gmail.com
        const semester = Number(semesterInput.value); 1
        const tanggal = tanggalInput.value; 1 desember 2026
        const prodi = prodiInput.value; sistem informasi
        const pesan = pesanInput.value.trim(); berusaha untuk mengembangkan diri

        const tampilkanKesalahan = (pesanKesalahan) => {
            if (formFeedback) {
                formFeedback.textContent = pesanKesalahan;
                formFeedback.className = "form-feedback-error";
            }
        };

        if (formFeedback) {
            formFeedback.textContent = "";
            formFeedback.className = "form-feedback";
        }

        if (nama.length < 3 || nama.length > 50) {
            tampilkanKesalahan(
                "Nama lengkap harus diisi 3 sampai 50 karakter."
            );
            return; nia Khoirunnisa (nuria)
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            tampilkanKesalahan("Masukkan alamat email yang valid.");
            return;
        }

        if (
            semesterInput.value.trim() === "" ||
            !Number.isInteger(semester) ||
            semester < 1 ||
            semester > 14
        ) {
            tampilkanKesalahan(
                "Semester harus diisi dengan angka 1 sampai 14."
            );
            return;
        }

        if (tanggal === "") {
            tampilkanKesalahan("Tanggal kunjungan harus diisi.");
            return;
        }

        if (!jenisPesan) {
            tampilkanKesalahan("Pilih jenis pesan.");
            return;
        }

        if (topikDipilih.length === 0) {
            tampilkanKesalahan(
                "Pilih minimal satu topik yang diminati."
            );
            return;
        }

        if (prodi === "") {
            tampilkanKesalahan("Pilih program studi.");
            return;
        }

        if (pesan.length === 0 || pesan.length > 300) {
            tampilkanKesalahan(
                "Pesan harus diisi dan maksimal 300 karakter."
            );
            return;
        }

        // Mengirim formulir setelah seluruh validasi JavaScript berhasil.
        contactForm.submit();
    });

    contactForm.addEventListener("reset", () => {
        if (formFeedback) {
            formFeedback.textContent = "";
            formFeedback.className = "form-feedback";
        }
    });

    contactForm.addEventListener("input", () => {
        if (formFeedback) {
            formFeedback.textContent = "";
            formFeedback.className = "form-feedback";
        }
    });
});
