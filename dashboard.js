document.addEventListener('DOMContentLoaded', () => {

    const sessMail = sessionStorage.getItem("userMail");
    document.getElementById('user-name').textContent = sessMail || "noMail@user.com";
    const menuItems = document.querySelectorAll('.sidebar-menu .menu-item');
    const contentViews = document.querySelectorAll('.content-view');
    const mobileToggleBtn = document.getElementById('mobile-menu-btn');
    const sidebar = document.querySelector('.sidebar');
    const body = document.body;

    menuItems.forEach(item => {
        item.addEventListener('click', function (e) {
            if (this.getAttribute('href') === '#' || this.hasAttribute('data-target')) {
                e.preventDefault();
            }

            const targetId = this.getAttribute('data-target');
            if (!targetId) return;

            menuItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
            contentViews.forEach(view => {
                view.classList.remove('active');
            });
            const targetView = document.getElementById(targetId);
            if (targetView) {
                targetView.classList.add('active');
            }

            if (window.innerWidth <= 1024 && sidebar) {
                sidebar.classList.remove('is-open');
                body.style.overflow = '';
            }
        });
    });

    if (mobileToggleBtn && sidebar) {
        mobileToggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();

            sidebar.classList.toggle('is-open');
            body.style.overflow = sidebar.classList.contains('is-open') ? 'hidden' : '';
        });
    }

    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 1024 && sidebar && sidebar.classList.contains('is-open')) {

            if (!sidebar.contains(e.target) && !mobileToggleBtn.contains(e.target)) {
                sidebar.classList.remove('is-open');
                body.style.overflow = '';
            }
        }
    });
});