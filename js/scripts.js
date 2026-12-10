/*!
* Start Bootstrap - Creative v7.0.7 (https://startbootstrap.com/theme/creative)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-creative/blob/master/LICENSE)
*/

const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzFgfFXOXxVfbkgX274XX8KAtj5AhP1768tRFb5Y7GMECw2L9v7t_6Dqis3AdGHifQh/exec';

window.addEventListener('DOMContentLoaded', event => {

    // Navbar shrink function
    var navbarShrink = function () {
        const navbarCollapsible = document.body.querySelector('#mainNav');
        if (!navbarCollapsible) {
            return;
        }
        if (window.scrollY === 0) {
            navbarCollapsible.classList.remove('navbar-shrink')
        } else {
            navbarCollapsible.classList.add('navbar-shrink')
        }

    };

    // Shrink the navbar
    navbarShrink();

    // Shrink the navbar when page is scrolled
    document.addEventListener('scroll', navbarShrink);

    // Activate Bootstrap scrollspy on the main nav element
    const mainNav = document.body.querySelector('#mainNav');
    if (mainNav) {
        new bootstrap.ScrollSpy(document.body, {
            target: '#mainNav',
            rootMargin: '0px 0px -40%',
        });
    };

    // Collapse responsive navbar when toggler is visible
    // (diubah: tombol dropdown "Layanan" tidak ikut menutup menu, hanya item di dalamnya)
    const navbarToggler = document.body.querySelector('.navbar-toggler');
    const responsiveNavItems = [].slice.call(
        document.querySelectorAll('#navbarResponsive .nav-link:not(.dropdown-toggle), #navbarResponsive .dropdown-item')
    );
    responsiveNavItems.map(function (responsiveNavItem) {
        responsiveNavItem.addEventListener('click', () => {
            if (window.getComputedStyle(navbarToggler).display !== 'none') {
                navbarToggler.click();
            }
        });
    });

    // Activate SimpleLightbox plugin for portfolio items
    new SimpleLightbox({
        elements: '#portfolio a.portfolio-box'
    });

    // ====== Roti Pagi: formulir ke Google Sheets ======
    // Tanggal pengambilan minimal 2 hari dari hari ini
    const tgl = document.getElementById('c-tanggal');
    if (tgl) {
        const d = new Date(); d.setDate(d.getDate() + 2);
        tgl.min = d.toISOString().split('T')[0];
    }

    function handleForm(form) {
        if (!form) return;
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const status = form.querySelector('.form-status');
            const metodeErr = document.getElementById('metode-error');
            const valid = form.checkValidity();
            if (form.id === 'formOnline') {
                metodeErr.classList.toggle('d-none', !!form.querySelector('input[name=metode]:checked'));
            }
            form.classList.add('was-validated');
            if (!valid) return;

            if (SCRIPT_URL.startsWith('GANTI_')) {
                status.className = 'form-status alert alert-warning mt-3 mb-0'; status.style.display = 'block';
                status.textContent = 'URL Apps Script belum diisi. Ganti nilai SCRIPT_URL di js/scripts.js.';
                return;
            }
            const btn = form.querySelector('button[type=submit]');
            const label = btn.textContent; btn.disabled = true; btn.textContent = 'Mengirim...';
            try {
                await fetch(SCRIPT_URL, { method: 'POST', mode: 'no-cors', body: new URLSearchParams(new FormData(form)) });
                status.className = 'form-status alert alert-success mt-3 mb-0'; status.style.display = 'block';
                status.textContent = 'Pesanan terkirim. Kami akan menghubungi Anda lewat WhatsApp untuk konfirmasi.';
                form.reset(); form.classList.remove('was-validated');
            } catch (err) {
                status.className = 'form-status alert alert-danger mt-3 mb-0'; status.style.display = 'block';
                status.textContent = 'Pesanan gagal terkirim. Periksa koneksi internet lalu coba lagi.';
            } finally { btn.disabled = false; btn.textContent = label; }
        });
    }
    handleForm(document.getElementById('formCustom'));
    handleForm(document.getElementById('formOnline'));

});
