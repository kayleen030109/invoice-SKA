
// FORMAT RUPIAH
function formatRupiah(angka) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(angka);
}

// TAMBAH BARANG
function tambahBaris() {
    const tabel = document.getElementById("tabelBarang");

    const baris = document.createElement("tr");

    baris.innerHTML = `
        <td></td>

        <td>
            <input type="text" placeholder="Nama barang">
        </td>

        <td>
            <input type="text" placeholder="Spesifikasi">
        </td>

        <td>
            <input
                type="number"
                min="0"
                value="1"
                oninput="hitungTotal()"
            >
        </td>

        <td>
            <input
                type="number"
                min="0"
                placeholder="Harga"
                oninput="hitungTotal()"
            >
        </td>

        <td class="total-item">Rp0</td>

        <td class="no-print">
            <button
                type="button"
                onclick="hapusBaris(this)"
            >
                Hapus
            </button>
        </td>
    `;

    tabel.appendChild(baris);

    hitungTotal();
}

// HAPUS BARANG
function hapusBaris(tombol) {
    tombol.closest("tr").remove();

    hitungTotal();
}

// HITUNG TOTAL
function hitungTotal() {
    const tabel = document.getElementById("tabelBarang");
    const baris = tabel.querySelectorAll("tr");

    let grandTotal = 0;

    baris.forEach((row, index) => {
        const input = row.querySelectorAll("input");

        const qty = Number(input[2]?.value) || 0;
        const harga = Number(input[3]?.value) || 0;

        const total = qty * harga;

        grandTotal += total;

        row.cells[0].textContent = index + 1;
        row.querySelector(".total-item").textContent =
            formatRupiah(total);
    });

    document.getElementById("grandTotal").textContent =
        formatRupiah(grandTotal);
}

// BUAT SATU BARIS AWAL SAAT WEBSITE DIBUKA
document.addEventListener("DOMContentLoaded", function () {
    tambahBaris();
});
