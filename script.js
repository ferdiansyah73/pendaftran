document.getElementById("formPendaftaran").addEventListener("submit", function(e){
    e.preventDefault();

    let namaTim = document.getElementById("namaTim").value;
    let ketuaTim = document.getElementById("ketuaTim").value;
    let wa = document.getElementById("wa").value;
    let asal = document.getElementById("asal").value;
    let jumlah = document.getElementById("jumlah").value;

    let hasil = document.getElementById("hasil");

    hasil.style.display = "block";
    hasil.innerHTML = `
        <h3>Pendaftaran Berhasil ✅</h3>
        <p><b>Nama Tim:</b> ${namaTim}</p>
        <p><b>Ketua Tim:</b> ${ketuaTim}</p>
        <p><b>WhatsApp:</b> ${wa}</p>
        <p><b>Asal:</b> ${asal}</p>
        <p><b>Jumlah Pemain:</b> ${jumlah}</p>
    `;

    document.getElementById("formPendaftaran").reset();
});