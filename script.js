let currentPageIndex = 0;
        const pages = document.querySelectorAll('.ebook-page');
        const totalPages = pages.length;

        document.getElementById('totalPages').textContent = totalPages;

        function updateNavigation() {
            const prevBtn = document.getElementById('prevBtn');
            const nextBtn = document.getElementById('nextBtn');
            const currentPageSpan = document.getElementById('currentPage');

            prevBtn.disabled = currentPageIndex === 0;
            nextBtn.disabled = currentPageIndex === totalPages - 1;
            currentPageSpan.textContent = currentPageIndex + 1;
        }

        function changePage(direction) {
            const currentPage = pages[currentPageIndex];
            currentPage.classList.remove('active');

            if (direction > 0) {
                currentPage.classList.add('prev');
            }

            setTimeout(() => {
                currentPage.style.display = 'none';
                currentPage.classList.remove('prev');

                currentPageIndex += direction;

                if (currentPageIndex < 0) currentPageIndex = 0;
                if (currentPageIndex >= totalPages) currentPageIndex = totalPages - 1;

                const newPage = pages[currentPageIndex];
                newPage.style.display = 'block';

                setTimeout(() => {
                    newPage.classList.add('active');
                }, 50);

                updateNavigation();
            }, 400);
        }

        // Keyboard navigation
        document.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowLeft') changePage(-1);
            if (e.key === 'ArrowRight') changePage(1);
        });

        // Initialize
        updateNavigation();