//Código video sobre mi
document.addEventListener("DOMContentLoaded", () => {
    const media = document.querySelector(".sobre-mi-video");
    const poster= media.getAttribute('poster');

    const swapToImg = () => {
        const img= document.createElement("img");
        img.src= poster;
        img.className= "sobre-mi-fallback";
        media.replaceWith(img);
    };

    if (!media.canPlayType || (!media.canPlayType("video/mp4") && !media.canPlayType("video/webm"))) {
        swapToImg();
        return;    
    }

    //Si en los primeros segundos no hay datos o da error de carga -> cambiar video por imagen
    const time= setTimeout(() => { if(media.readyState < 2) swapToImg();}, 5000);
        media.addEventListener("loaddata", () => clearTimeout(time),{once:true});
        media.addEventListener("error",swapToImg, {once:true}); 
    
});

