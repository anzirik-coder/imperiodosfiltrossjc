document.addEventListener('DOMContentLoaded', function() {
    initMenuToggle();
    setActiveLink();
    optimizeImages();
});

function optimizeImages() {
    window.requestAnimationFrame(function() {
        document.querySelectorAll('img').forEach(function(img, index) {
            if (!img.hasAttribute('decoding')) {
                img.setAttribute('decoding', 'async');
            }
            if (!img.hasAttribute('loading')) {
                img.setAttribute('loading', index < 2 ? 'eager' : 'lazy');
            }
        });
    });
}

function initMenuToggle() {
    const btnMenu = document.getElementById('btn-menu');
    const menuLinks = document.getElementById('menu-links');
    if (!btnMenu || !menuLinks) return;

    function syncMenuState() {
        const isOpen = menuLinks.classList.contains('ativo');
        btnMenu.setAttribute('aria-expanded', String(isOpen));
        document.body.classList.toggle('menu-mobile-aberto', isOpen);
    }

    btnMenu.addEventListener('click', function() {
        menuLinks.classList.toggle('ativo');
        btnMenu.classList.toggle('ativo');
        syncMenuState();
    });

    menuLinks.querySelectorAll('a').forEach(function(link) {
        link.addEventListener('click', function() {
            menuLinks.classList.remove('ativo');
            btnMenu.classList.remove('ativo');
            syncMenuState();
        });
    });

    window.addEventListener('resize', function() {
        if (window.innerWidth > 992 && menuLinks.classList.contains('ativo')) {
            menuLinks.classList.remove('ativo');
            btnMenu.classList.remove('ativo');
            syncMenuState();
        }
    });

    syncMenuState();
}

function setActiveLink() {
    var links = document.querySelectorAll('.nav-link');
    var current = window.location.pathname.toLowerCase();
    
    links.forEach(function(link) {
        link.classList.remove('ativo');
        var href = link.getAttribute('href');
        if (!href) return;
        
        var linkPath = href.replace(/\\/g, '/').toLowerCase();
        
        if (linkPath === current || linkPath === current + '/' || linkPath === current + 'index.html' || linkPath.endsWith(current.replace(/^.*\//, ''))) {
            link.classList.add('ativo');
        }
    });
}
