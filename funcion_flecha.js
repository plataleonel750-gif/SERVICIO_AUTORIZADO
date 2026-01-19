const btnTop = document.getElementById('btnTop');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                btnTop.classList.add('show');
            } else {
                btnTop.classList.remove('show');
            }
        });

        btnTop.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });