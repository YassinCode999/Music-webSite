let header = document.querySelector('header');

window.addEventListener('scroll' , () => {
    header.classList.toggle('shadow',window.scrollY > 0);
})
// scroll reval animation
const sr = ScrollReveal({
    origin: 'bottom',
    distance: '40px',
    duration: 2500,
    delay:200,
    reset: true,
    //reset true
})

sr.reveal('.header-description',{origin: 'left'})
sr.reveal('.header-img',{origin: 'right'})
sr.reveal('.about',{origin: 'top'})
sr.reveal('.projet',{origin: 'top'})
