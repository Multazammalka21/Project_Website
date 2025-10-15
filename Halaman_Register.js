document.addEventListener('DOMContentLoaded', function() {
    // 1. Ambil elemen-elemen yang dibutuhkan dari DOM
    const passwordInput = document.getElementById('password');
    const confirmInput = document.getElementById('confirm-password');
    const requirementsList = document.querySelector('.password-requirements');
    const registerButton = document.querySelector('.btn-register');
    const form = document.querySelector('.register-form');

    // Matikan tombol register secara default
    registerButton.disabled = true;

    // Kriteria validasi berdasarkan desain Figma
    const requirements = [
        { regex: /.{8,}/, message: 'Panjang minimal 8 karakter', element: null },
        { regex: /(?=.*[a-z])(?=.*[A-Z])/, message: 'Harus mengandung campuran huruf besar dan kecil (A-a)', element: null },
        { regex: /(?=.*\d)/, message: 'Harus menyertakan angka (1,2,3,dst.)', element: null },
        { regex: /(?=.*[!@#$%^&*])/, message: 'Harus menyertakan simbol (!@#,$,dst.)', element: null }
    ];

    // Inisialisasi daftar <li> dan masukkan ke dalam array requirements
    const listItems = requirementsList.querySelectorAll('li');
    requirements.forEach((req, index) => {
        req.element = listItems[index];
    });

    // 2. Fungsi Validasi Password
    function validatePassword() {
        const password = passwordInput.value;
        let allValid = true; // Flag untuk mengecek semua kriteria

        requirements.forEach(req => {
            const isValid = req.regex.test(password);

            if (isValid) {
                // Tambahkan gaya 'valid' (misalnya, warna hijau)
                req.element.classList.add('valid');
                req.element.classList.remove('invalid');
            } else {
                // Tambahkan gaya 'invalid' (misalnya, warna merah/pink)
                req.element.classList.add('invalid');
                req.element.classList.remove('valid');
                allValid = false;
            }
        });

        // Cek kecocokan konfirmasi password
        const passwordMatch = (password === confirmInput.value && confirmInput.value !== '');
        
        // Aktifkan/nonaktifkan tombol register
        registerButton.disabled = !(allValid && passwordMatch && form.checkValidity()); 
    }

    // 3. Fungsi Cek Konfirmasi Password
    function checkConfirmPassword() {
        if (confirmInput.value !== passwordInput.value) {
            confirmInput.setCustomValidity('Konfirmasi password tidak cocok dengan password di atas.');
            // Tambahkan indikator visual (jika ada)
        } else {
            confirmInput.setCustomValidity(''); // Kosongkan validitas kustom jika cocok
        }
        // Panggil validasi utama untuk mengupdate status tombol
        validatePassword(); 
    }

    // 4. Tambahkan Event Listener
    passwordInput.addEventListener('input', validatePassword);
    confirmInput.addEventListener('input', checkConfirmPassword);

    // Tambahkan event listener ke semua input lain untuk memastikan form.checkValidity() berfungsi
    const allInputs = form.querySelectorAll('input');
    allInputs.forEach(input => {
        input.addEventListener('input', () => {
             // Cek semua validasi setiap kali ada input di form
             validatePassword();
             checkConfirmPassword();
        });
    });

    // 5. Handling Submit Form
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (registerButton.disabled === false) {
            alert('Registrasi Berhasil! (Ini hanya simulasi)');
            // Di produksi: Kirim data ke server (e.g., fetch(url, options))
        } else {
            alert('Mohon lengkapi semua persyaratan dan input yang valid.');
        }
    });

    // Panggil sekali saat dimuat untuk mengatur status awal
    validatePassword();
});