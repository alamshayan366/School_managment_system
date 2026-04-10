// ------------------------
// Gallery Filter
// ------------------------

const filterButtons = document.querySelectorAll('.filter-buttons button');
const items = document.querySelectorAll('.gallery-item');

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {

        document.querySelector('.filter-buttons button.active')?.classList.remove('active');
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        items.forEach(item => {
            if (filter === "all" || item.classList.contains(filter)) {
                item.classList.remove('hide');
            } else {
                item.classList.add('hide');
            }
        });

    });
});


// ------------------------
// Animate On Scroll
// ------------------------

const animatedElements = document.querySelectorAll('[data-animate]');

const scrollObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
});

animatedElements.forEach(el => scrollObserver.observe(el));