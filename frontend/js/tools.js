document.addEventListener('DOMContentLoaded', () => {
    const viewport = document.querySelector('.conocimientos-logos');
    const track = document.querySelector('.conocimientos-scroll');

    if(!viewport || !track) return;
    //Punto de reseteo"
    const loop = track.scrollWidth/2;

    function nudge(dx){
        viewport.scrollLeft += dx;
        if(viewport.scrollLeft >= loop) viewport.scrollLeft -= loop;
        if(viewport.scrollLeft < 0) viewport.scrollLeft += loop;
    }

    //Se pausa el loop cuando se acerca el mouse:
    let play = true;
    let lastX = null;
    const SPEED = 0.08;

    function enMovimiento(t){
        if (lastX == null) lastX=t;
            const dx = t - lastX;
            lastX = t;
        if (play) nudge(dx * SPEED);
            requestAnimationFrame(enMovimiento);
    }

    requestAnimationFrame(enMovimiento);

    viewport.addEventListener('mouseenter', () => play = false);
    viewport.addEventListener('mouseleave', () => play = true);
    
});