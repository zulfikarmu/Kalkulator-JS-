// Menambahkan 'event listener' yang akan menjalankan kode di dalamnya HANYA setelah seluruh halaman HTML selesai dimuat.
// Ini untuk mencegah error jika JavaScript mencoba mengakses elemen HTML yang belum ada.
document.addEventListener('DOMContentLoaded', function() {
    
    // Mengambil elemen-elemen HTML berdasarkan ID atau kelasnya dan menyimpannya dalam variabel.
    // Ini mempermudah kita untuk memanipulasi elemen-elemen tersebut nanti.
    const display = document.getElementById('display');
    const statusImage = document.getElementById('statusImage');
    const buttons = document.querySelectorAll('.btn-calc');

    // Menyimpan URL gambar status dalam variabel agar mudah diganti.
    const imgNormal = 'https://placehold.co/400x100/4338CA/E0E7FF?text=Kalkulator+Modifikasi';
    const imgSuccess = 'https://placehold.co/400x100/16A34A/FFFFFF?text=Sukses!';
    const imgError = 'https://placehold.co/400x100/DC2626/FFFFFF?text=Error!';

    /**
     * Function (fungsi) untuk mengubah gambar status.
     * Menerima satu parameter 'state' ('success', 'error', atau lainnya).
     */
    function changeImage(state) {
        if (state === 'success') {
            statusImage.src = imgSuccess;
            statusImage.alt = "Perhitungan Sukses";
        } else if (state === 'error') {
            statusImage.src = imgError;
            statusImage.alt = "Error Perhitungan";
        } else {
            // Jika state bukan 'success' atau 'error', kembalikan ke gambar normal.
            statusImage.src = imgNormal;
            statusImage.alt = "Status Kalkulator";
        }
    }

    /**
     * Function untuk membersihkan layar display.
     * Mengosongkan nilai input dan mengembalikan gambar status ke normal.
     */
    function clearDisplay() {
        display.value = '';
        changeImage('normal'); // Memanggil function untuk merubah gambar
    }

    /**
     * Function untuk menghapus satu karakter terakhir dari display.
     * Menggunakan .slice(0, -1) untuk mengambil semua string KECUALI karakter terakhir.
     */
    function deleteLastChar() {
        display.value = display.value.slice(0, -1);
    }

    /**
     * Function untuk menambahkan nilai (dari tombol) ke layar display.
     * Menggunakan += untuk menambahkan teks baru di akhir teks yang sudah ada.
     */
    function appendToDisplay(value) {
        display.value += value;
    }

    /**
     * Function utama untuk menghitung hasil.
     * Dipanggil ketika tombol '=' ditekan.
     */
    function calculateResult() {
        // Pengecekan: Jika display kosong saat '=' ditekan, tampilkan error.
        if (display.value === '') {
            changeImage('error');
            display.value = 'Kosong!';
            // Tunggu 1.5 detik, lalu panggil clearDisplay untuk membersihkan layar.
            setTimeout(clearDisplay, 1500);
            return; // Hentikan eksekusi fungsi
        }

        try {
            // 'try' mencoba menjalankan kode yang berisiko error (seperti 'eval').
            // Menggunakan 'eval()' untuk menghitung string matematika.
            // 'eval()' adalah fungsi bawaan JS yang mengeksekusi string sebagai kode.
            // CATATAN: eval() bisa berisiko keamanan jika input tidak dikontrol,
            // tapi aman untuk kalkulator sederhana ini.
            let result = eval(display.value
                .replace(/%/g, '/100') // Mengganti simbol '%' dengan '/100' agar bisa dihitung 'eval'.
            ); 
            
            // Memeriksa apakah hasilnya adalah angka yang valid (bukan Infinity, cth: 1/0).
            if (isFinite(result)) {
                display.value = result;
                changeImage('success'); // Tampilkan gambar "Sukses!"
            } else {
                // Jika hasilnya Infinity (tidak terbatas)
                throw new Error("Hasil tidak valid");
            }

        } catch (error) {
            // 'catch' akan menangkap error jika 'try' gagal (misal: "5++3" atau "1/0").
            console.error("Error kalkulasi:", error);
            display.value = 'Error';
            changeImage('error'); // Tampilkan gambar "Error!"
            setTimeout(clearDisplay, 1500); // Bersihkan setelah 1.5 detik
        }
    }


    // Loop (perulangan) untuk setiap tombol yang memiliki kelas '.btn-calc'
    buttons.forEach(button => {
        // Menambahkan 'event listener' 'click' pada setiap tombol
        button.addEventListener('click', () => {
            // Mengambil nilai dari atribut 'data-value' tombol yang diklik
            const value = button.getAttribute('data-value');

            // 'switch' adalah cara lain untuk menulis if...else if...else.
            // Ini memeriksa 'value' dari tombol dan memutuskan tindakan apa yang harus diambil.
            switch(value) {
                case 'C':
                    // Jika tombol 'C' diklik, panggil fungsi clearDisplay.
                    clearDisplay();
                    break;
                case 'DEL':
                    // Jika tombol 'DEL' diklik, panggil fungsi deleteLastChar.
                    deleteLastChar();
                    break;
                case '=':
                    // Jika tombol '=' diklik, panggil fungsi calculateResult.
                    calculateResult();
                    break;
                default:
                    // 'default' adalah untuk kasus lainnya (angka dan operator).
                    // Jika gambar status sedang 'success' atau 'error', bersihkan dulu layarnya.
                    if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                        clearDisplay();
                    }
                    // Tambahkan nilai tombol ke layar.
                    appendToDisplay(value);
                    break;
            }
        });
    });

    // Menambahkan 'event listener' untuk input dari keyboard fisik.
    document.addEventListener('keydown', (e) => {
        const key = e.key; // Mendapatkan tombol yang ditekan (cth: "7", "Enter", "Backspace")

        // Jika tombol adalah angka, operator, atau titik
        if (key >= '0' && key <= '9' || key === '.' || key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
            if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                clearDisplay();
            }
            appendToDisplay(key);
            e.preventDefault(); // Mencegah aksi default browser (misal: mengetik di input)
        } else if (key === 'Enter' || key === '=') {
            // Jika tombol "Enter" atau "=" ditekan
            calculateResult();
            e.preventDefault();
        } else if (key === 'Backspace') {
            // Jika tombol "Backspace" ditekan
            deleteLastChar();
            e.preventDefault();
        } else if (key === 'Escape' || key.toLowerCase() === 'c') {
            // Jika tombol "Escape" atau "c" ditekan
            clearDisplay();
            e.preventDefault();
        }
    });

});
