document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formPendaftaran");
  const namaInput = document.getElementById("namaLengkap");
  const nimInput = document.getElementById("nim");
  const emailInput = document.getElementById("email");
  const prodiInput = document.getElementById("prodi");
  const alasanInput = document.getElementById("alasan");
  const notifBox = document.getElementById("notifikasiSukses");

  function setError(inputEl, errId, message) {
    const errEl = document.getElementById(errId);
    if (message) {
      inputEl.classList.add("input-invalid");
      errEl.textContent = message;
      return false;
    }
    inputEl.classList.remove("input-invalid");
    errEl.textContent = "";
    return true;
  }

  function escapeHTML(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  function validasiForm() {
    const nama = namaInput.value.trim();
    const nim = nimInput.value.trim();
    const email = emailInput.value.trim();
    const prodi = prodiInput.value.trim();
    const alasan = alasanInput.value.trim();

    const okNama = setError(
      namaInput,
      "err-nama",
      nama === "" ? "Nama lengkap wajib diisi." : ""
    );

    const okNim = setError(
      nimInput,
      "err-nim",
      nim === ""
        ? "NIM wajib diisi."
        : !/^[0-9]{6,18}$/.test(nim)
        ? "NIM harus terdiri dari 6–18 digit angka."
        : ""
    );

    const okEmail = setError(
      emailInput,
      "err-email",
      email === ""
        ? "Email wajib diisi."
        : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)
        ? "Format email tidak valid (contoh: nama@kampus.ac.id)."
        : ""
    );

    const okProdi = setError(
      prodiInput,
      "err-prodi",
      prodi === "" ? "Silakan pilih program studi." : ""
    );

    const okAlasan = setError(
      alasanInput,
      "err-alasan",
      alasan.length < 15
        ? "Alasan bergabung wajib diisi minimal 15 karakter."
        : ""
    );

    return okNama && okNim && okEmail && okProdi && okAlasan;
  }

  // Bersihkan pesan error saat pengguna mulai memperbaiki input
  [namaInput, nimInput, emailInput, prodiInput, alasanInput].forEach((el) => {
    el.addEventListener("input", () => {
      if (el.classList.contains("input-invalid")) {
        validasiForm();
      }
    });
    el.addEventListener("change", () => {
      if (el.classList.contains("input-invalid")) {
        validasiForm();
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!validasiForm()) {
      notifBox.hidden = true;
      const firstInvalid = form.querySelector(".input-invalid");
      if (firstInvalid) {
        firstInvalid.focus();
      }
      return;
    }

    const dataPendaftar = {
      nama: namaInput.value.trim(),
      nim: nimInput.value.trim(),
      email: emailInput.value.trim(),
      prodi: prodiInput.value.trim(),
      alasan: alasanInput.value.trim(),
      waktuDaftar: new Date().toLocaleString("id-ID")
    };

    // Simpan riwayat lokal sementara di browser
    const riwayat = JSON.parse(localStorage.getItem("pendaftar_organisasi") || "[]");
    riwayat.push(dataPendaftar);
    localStorage.setItem("pendaftar_organisasi", JSON.stringify(riwayat));

    // Tampilkan notifikasi pendaftaran berhasil
    notifBox.innerHTML = `
      <h3>Pendaftaran Berhasil Dikirim!</h3>
      <p>Terima kasih telah mendaftar. Berikut ringkasan data calon anggota:</p>
      <ul>
        <li><strong>Nama Lengkap:</strong> ${escapeHTML(dataPendaftar.nama)}</li>
        <li><strong>NIM:</strong> ${escapeHTML(dataPendaftar.nim)}</li>
        <li><strong>Email:</strong> ${escapeHTML(dataPendaftar.email)}</li>
        <li><strong>Program Studi:</strong> ${escapeHTML(dataPendaftar.prodi)}</li>
        <li><strong>Alasan Bergabung:</strong> ${escapeHTML(dataPendaftar.alasan)}</li>
        <li><strong>Waktu Tercatat:</strong> ${escapeHTML(dataPendaftar.waktuDaftar)}</li>
      </ul>
    `;
    notifBox.hidden = false;
    notifBox.scrollIntoView({ behavior: "smooth", block: "nearest" });

    form.reset();
  });
});
