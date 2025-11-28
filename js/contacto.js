(function() {
    emailjs.init('2QPNJkpNzDYJKij1Y');

    const form = document.getElementById('contact-form');
    const status = document.getElementById('status-message');

    form.addEventListener('submit', function(event) {
        event.preventDefault();

        //Controlo el campo opcional Telefono
        const telefonoInput = document.getElementById("telefono");
        if (telefonoInput.value.trim() === '') {
            telefonoInput.value = "No informado";
        }

        status.textContent = "Enviando...";
        status.className = "";

        emailjs
        .sendForm('service_lgyzrgk', 'template_ozsnd4z', this)
        .then(function(response) {
            
            console.log('Éxito al enviar el mensaje', response.status, response.text);
            status.className = "success";
            status.textContent = "¡Gracias por tu mensaje! Te responderé pronto 💌";
            form.reset();

            // Ocultar mensaje luego de 4 segundos
            setTimeout(() => {
            status.className = "";
            status.textContent = "";
            }, 4000);

        })
        .catch(function(error) {
            console.log('Error:', error);
            status.className = "error";
            status.textContent = "❌ Hubo un error al enviar el mensaje. Intentalo nuevamente.";

            // Ocultar mensaje luego de 4 segundos
            setTimeout(() => {
            status.className = "";
            status.textContent = "";
            }, 4000);
        });
    });
})();