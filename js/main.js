/* 
   Main JavaScript
   Client: Kevin Jackson (SidelineVisionKevvoo)
*/

document.addEventListener('DOMContentLoaded', () => {
    console.log('SidelineVision Website Loaded');

    // Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileBtn && navLinks) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('mobile-active');
            mobileBtn.classList.toggle('active');
        });
    }

    // Portfolio Filtering Logic
    const filterBtns = document.querySelectorAll('.filter-btn');
    const workItems = document.querySelectorAll('.work-item');

    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Update Active Button
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');

                // Filter Items
                workItems.forEach(item => {
                    const category = item.getAttribute('data-category');

                    if (filterValue === 'all' || category === filterValue) {
                        // Show item
                        item.style.display = 'block';
                        // Small timeout to allow display:block to apply before adding opacity class
                        setTimeout(() => {
                            item.classList.remove('hidden');
                        }, 50);
                    } else {
                        // Hide item
                        item.classList.add('hidden');
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 400); // Matches CSS transition time
                    }
                });
            });
        });
    }

    // Scroll Animation Observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    workItems.forEach(el => observer.observe(el));
});
