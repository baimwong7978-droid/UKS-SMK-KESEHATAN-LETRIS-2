document.addEventListener("DOMContentLoaded", () => {
    // 1. Menu Hamburger Responsif untuk HP
    const hamburger = document.getElementById("hamburger");
    const navMenu = document.getElementById("navMenu");

    hamburger.addEventListener("click", () => {
        navMenu.classList.toggle("active");
    });

    document.querySelectorAll(".nav-menu a").forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("active");
        });
    });

    // 2. Interaksi Tab Panduan P3K
    const databaseP3K = {
        pusing: {
            judul: "Langkah Penanganan Pusing / Lemas:",
            langkah: [
                "Bawa siswa ke ruang UKS yang sejuk dan baringkan dengan posisi kaki sedikit ditinggikan.",
                "Longgarkan dasi, kancing atas, atau ikat pinggang agar sirkulasi udara lancar.",
                "Berikan air hangat atau teh manis hangat jika sudah sadar penuh.",
                "Tanyakan riwayat sarapan atau waktu istirahat siswa tersebut."
            ]
        },
        mimisan: {
            judul: "Langkah Penanganan Mimisan:",
            langkah: [
                "Dudukkan siswa dengan posisi badan sedikit condong ke depan (jangan mendongak ke belakang agar darah tidak mengalir ke tenggorokan).",
                "Pencet cuping hidung secara lembut selama 5–10 menit dan instruksikan bernapas lewat mulut.",
                "Kompres dingin menggunakan handuk kecil pada pangkal hidung.",
                "Jika pendarahan tidak berhenti setelah 15 menit, hubungi petugas medis atau rujuk ke fasilitas kesehatan."
            ]
        },
        luka: {
            judul: "Langkah Penanganan Luka Gores / Lecet:",
            langkah: [
                "Cuci tangan petugas terlebih dahulu dan gunakan sarung tangan bersih.",
                "Bersihkan area sekitar luka menggunakan air mengalir atau cairan antiseptik khusus.",
                "Oleskan obat luka luar (povidone iodine) tipis-tipis.",
                "Tutup luka menggunakan kasa steril dan plester pelindung agar terhindar dari debu."
            ]
        },
        maag: {
            judul: "Langkah Penanganan Nyeri Lambung (Maag):",
            langkah: [
                "Dudukkan siswa dengan posisi senyaman mungkin (setengah bersandar).",
                "Berikan air putih hangat untuk membantu meredakan kram lambung.",
                "Berikan obat antasida cair atau tablet sesuai dosis standar kotak P3K UKS.",
                "Anjurkan makan makanan ringan/lunak setelah rasa perihnya mulai berkurang."
            ]
        }
    };

    const tabButtons = document.querySelectorAll(".tab-btn");
    const p3kContent = document.getElementById("p3kContent");

    tabButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            tabButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const targetKey = btn.getAttribute("data-target");
            const data = databaseP3K[targetKey];

            p3kContent.innerHTML = `
                <h4>${data.judul}</h4>
                <ol>
                    ${data.langkah.map(item => `<li>${item}</li>`).join("")}
                </ol>
            `;
        });
    });

    // 3. Pengecekan Jadwal & Petugas Piket Otomatis (Real-Time)
    const btnCekPiket = document.getElementById("btnCekPiket");
    const hasilPiket = document.getElementById("hasilPiket");

    const jadwalPetugas = {
        1: "Ns. Rina Marlina, S.Kep & Tim PMR Kelas XI",
        2: "Ns. Dimas Pratama, S.Kep & Tim PMR Kelas XI",
        3: "Bd. Siti Aminah, Amd.Keb & Tim PMR Kelas XII",
        4: "Ns. Rina Marlina, S.Kep & Tim PMR Kelas X",
        5: "Ns. Dimas Pratama, S.Kep & Tim PMR Kelas XII"
    };

    const namaHari = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

    btnCekPiket.addEventListener("click", () => {
        const sekarang = new Date();
        const hariIni = sekarang.getDay();
        const jam = sekarang.getHours();
        const menit = sekarang.getMinutes();

        const totalMenit = (jam * 60) + menit;
        const jamBukaMenit = (7 * 60) + 30; // 07:30
        const jamTutupMenit = 15 * 60;      // 15:00
        const formatWaktu = `${String(jam).padStart(2, '0')}:${String(menit).padStart(2, '0')}`;

        hasilPiket.classList.remove("hidden", "alert-buka", "alert-tutup");

        if (hariIni === 1 && hariIni <= 5 && totalMenit >= jamBukaMenit && totalMenit <= jamTutupMenit) {
            hasilPiket.classList.add("alert-buka");
            hasilPiket.innerHTML = `
                <strong>🟢 STATUS: UKS BUKA</strong><br>
                Waktu Perangkat: Hari ${namaHari[hariIni]}, pukul ${formatWaktu} WIB.<br>
                <strong>Petugas Jaga Hari Ini:</strong> ${jadwalPetugas[hariIni]}<br>
                <em>Silakan kunjungi Ruang UKS Lantai 1 untuk mendapatkan penanganan.</em>
            `;
        } else {
            hasilPiket.classList.add("alert-tutup");
            hasilPiket.innerHTML = `
                <strong>🔴 STATUS: UKS TUTUP</strong><br>
                Waktu Perangkat: Hari ${namaHari[hariIni]}, pukul ${formatWaktu} WIB.<br>
                Jam Layanan Reguler: Senin s.d. Jumat pukul 07.30 | 15.00 WIB.<br>
                <em>Untuk keadaan darurat di luar jam operasional, silakan melapor ke guru piket.</em>
            `;
        }
    });
});