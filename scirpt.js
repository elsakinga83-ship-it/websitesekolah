// ===== Efek Zoom Galeri =====
document.addEventListener("DOMContentLoaded", () => {
    const popup = document.createElement("div");
    popup.classList.add("popup");
    popup.innerHTML = `
        <span class="close">&times;</span>
        <img src="" alt="Zoom Image">
    `;
    document.body.appendChild(popup);

    const popupImg = popup.querySelector("img");
    const closeBtn = popup.querySelector(".close");

    document.querySelectorAll(".zoomable").forEach(img => {
        img.addEventListener("click", () => {
            popup.style.display = "flex";
            popupImg.src = img.src;
        });
    });

    closeBtn.addEventListener("click", () => popup.style.display = "none");
    popup.addEventListener("click", (e) => {
        if (e.target === popup) popup.style.display = "none";
    });
});

// ===== Validasi Form Kontak =====
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("kontakForm");
    if (!form) return;
    const message = document.getElementById("formMessage");

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const nama = document.getElementById("nama").value.trim();
        const email = document.getElementById("email").value.trim();
        const pesan = document.getElementById("pesan").value.trim();

        if (!nama || !email || !pesan) {
            message.textContent = "⚠️ Semua kolom wajib diisi!";
            message.style.color = "red";
            return;
        }

        const emailValid = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);
        if (!emailValid) {
            message.textContent = "⚠️ Format email tidak valid!";
            message.style.color = "red";
            return;
        }

        message.textContent = "✅ Pesan berhasil dikirim. Terima kasih!";
        message.style.color = "green";
        form.reset();
    });
});

// ===== Animasi Scroll =====
window.addEventListener("scroll", () => {
    const elements = document.querySelectorAll(".scroll-animate");
    const trigger = window.innerHeight * 0.85;
    elements.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < trigger) el.classList.add("show");
    });
});
