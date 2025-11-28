document.addEventListener('DOMContentLoaded', () => {
    const cards = [...document.querySelectorAll('.srv-card')];
    if (!cards.length) return;

  // inyectar botón "cerrar" en cada card
    cards.forEach(card => {
        const close = document.createElement('button');
        close.type = 'button';
        close.className = 'srv-close';
        close.setAttribute('aria-label', 'Cerrar');
        close.innerHTML = '&times;';
        card.appendChild(close);
    });

    let current = null; // ninguna expandida al inicio

    const updateHeights = () => {
        cards.forEach(c => {
        const panel = c.querySelector('.srv-body');
        if (!panel) return;
        if (c === current) {
            panel.style.maxHeight = panel.scrollHeight + 'px';
            panel.style.opacity = '1';
        } else {
            panel.style.maxHeight = '0';
            panel.style.opacity = '0';
        }
        });
    };

    const setActive = (cardOrNull) => {
        current = cardOrNull;
        cards.forEach(c => {
            const isActive = c === current;
            c.classList.toggle('active', isActive);
            const t = c.querySelector('.srv-toggle');
            if (t) t.setAttribute('aria-expanded', isActive);
        });
        updateHeights();
    };

  // click en header: alterna expansión persistente
    cards.forEach(card => {
        const toggle = card.querySelector('.srv-toggle');
        const close  = card.querySelector('.srv-close');
        if (toggle) {
            toggle.addEventListener('click', () => {
            setActive(current === card ? null : card);
        });
        }
        if (close) {
            close.addEventListener('click', (e) => {
            e.stopPropagation();
            setActive(null);
        });
        }
    });

    //Dots para servicios
    const track = document.getElementById("srvTrack");
    const dotWrapper = document.getElementById("srvDots");
    const cardsTrack = [...track.querySelectorAll(".srv-card")];
    
    function perView(){
        const sec= document.querySelector(".servicios-section");
        return parseFloat(getComputedStyle(sec).getPropertyValue("--per-view"));
    }

    function buildDots(){
        const pages = Math.ceil(cardsTrack.length / perView());
        dotWrapper.innerHTML="";
        for( let i=0; i<pages; i++){
            const dot=document.createElement("button");
            dot.className="srv-dot";
            dot.type="button";
            dot.setAttribute("aria-label", "Ir a página "+(i+1));
            dot.addEventListener("click",()=>{
                const index= i*perView();
                const card = cardsTrack[Math.min(index,cardsTrack.length-1)];
                track.scrollTo({
                    left:card.offsetLeft - track.offsetLeft, behavior:"smooth"
                })
            });
            dotWrapper.appendChild(dot);
        }
        updateDots();
    }

    function updateDots(){
        const gap = parseFloat(getComputedStyle(track).gap) || 0;
        const w   = cards[0].offsetWidth + gap;
        const page = Math.round(track.scrollLeft / (w * perView()));
        [...dotWrapper.children].forEach((d, i) => d.setAttribute('aria-current', i === page));
    }
    track.addEventListener('scroll', () => requestAnimationFrame(updateDots));
    window.addEventListener('resize', buildDots);

    buildDots();



  // re-calcular altura al redimensionar
    window.addEventListener('resize', () => {
        if (current) updateHeights();
    });
});
