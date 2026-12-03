function cekKelulusan(nilai) {
    if (nilai >= 60) {
        return "Lulus";
    } else {
        return "Tidak Lulus";
    }
}

const namaInput = document.getElementById("nama");
const nilaiInput = document.getElementById("nilai");
const tombol = document.getElementById("proses");
const hasil = document.getElementById("hasil");

tombol.addEventListener("click", function() {

    const nama = namaInput.value.trim();
    const nilai = nilaiInput.value;

    if (nama === "") {
        hasil.textContent = "Pesan: Nama wajib diisi";
        return;
    }

    if (nilai === "") {
        hasil.textContent = "Pesan: Nilai wajib diisi";
        return;
    }

    const angkaNilai = Number(nilai);

    if (angkaNilai < 0 || angkaNilai > 100) {
        hasil.textContent = "Pesan: Nilai harus 0-100";
        return;
    }

    const status = cekKelulusan(angkaNilai);

    hasil.textContent = nama + " - " + angkaNilai + " - " + status;
});