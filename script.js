
function tanggalHariIni() {
    const now = new Date();

    const tahun = now.getFullYear();
    const bulan = String(now.getMonth() + 1).padStart(2, "0");
    const hari = String(now.getDate()).padStart(2, "0");

    return `${tahun}-${bulan}-${hari}`;
}

function buatNomorFaktur() {
    const tanggal = tanggalHariIni().replaceAll("-", "");
    const key = "invoice_" + tanggal;

    let nomor = Number(localStorage.getItem(key) || 0) + 1;

    localStorage.setItem(key, nomor);

    return `INV-${tanggal}-${String(nomor).padStart(3, "0")}`;
}

function formatRupiah(angka) {
    return "Rp " + Number(angka || 0).toLocaleString("id-ID");
}

function tambahBaris() {
    const tabel = document.getElementById("tabelBarang");
    const baris = tabel.insertRow();

    baris.innerHTML = `
        <td class="nomor"></td>

        <td>
            <input type="text" class="nama-input"
                placeholder="Nama barang">
        </td>

        <td>
            <input type="number" class="qty-input"
                value="1" min="0" step="any">
        </td>

        <td>
            <input type="number" class="harga-input"
                placeholder="0" min="0" step="any">
        </td>

        <td class="total-item">Rp 0</td>

        <td class="aksi">
            <button class="hapus"
                onclick="hapusBaris(this)">Hapus</button>
        </td>
    `;

    baris.querySelectorAll(".qty-input, .harga-input")
        .forEach(input => {
            input.addEventListener("input", hitungTotal);
        });

    perbaruiNomor();
    hitungTotal();
}

function hapusBaris(tombol) {
    tombol.closest("tr").remove();
    perbaruiNomor();
    hitungTotal();
}

function perbaruiNomor() {
    const baris = document.querySelectorAll("#tabelBarang tr");

    baris.forEach((row, index) => {
        row.querySelector(".nomor").textContent = index + 1;
    });
}

function hitungTotal() {
    const baris = document.querySelectorAll("#tabelBarang tr");
    let grandTotal = 0;

    baris.forEach(row => {
        const qty = Number(
            row.querySelector(".qty-input").value
        ) || 0;

        const harga = Number(
            row.querySelector(".harga-input").value
        ) || 0;

        const total = qty * harga;

        row.querySelector(".total-item").textContent =
            formatRupiah(total);

        grandTotal += total;
    });

    const totalInput = document.getElementById("grandTotal");
    totalInput.value = formatRupiah(grandTotal);
}

document.addEventListener("DOMContentLoaded", function() {
    document.getElementById("tanggal").value = tanggalHariIni();

    document.getElementById("noFaktur").value =
        buatNomorFaktur();

    document.querySelectorAll(".qty-input, .harga-input")
        .forEach(input => {
            input.addEventListener("input", hitungTotal);
        });

    tambahBaris();
});
