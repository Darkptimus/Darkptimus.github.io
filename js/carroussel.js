// Initialiser Swiper
const swiper = new Swiper('.swiper', {

    // Activer la boucle infinie
    loop: true,

    // Activer les boutons de navigation
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },

    // Activer la pagination
    pagination: {
        el: '.swiper-pagination',
        clickable: true, // Permet de cliquer sur les points de pagination
    },

    // Défilement automatique
    autoplay: {
        delay: 10000,                   // Délai en ms
        disableOnInteraction: false,    // Continuer après interaction utilisateur
    },

    touchRatio: 1,      // Activer le glissement tactile
    speed: 500,         // Durée de la transition (en ms)
    effect: 'slide',    // Effet de glissement (par défaut)
    spaceBetween: 50,   // Espace entre les diapositives (en px)
    slidesPerView: 1,   // Nombre de diapositives visibles simultanément

    centeredSlides: true,   // Centrer les diapositives
});