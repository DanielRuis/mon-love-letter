function scrollDown() {
    document.getElementById('memories').scrollIntoView({ behavior: 'smooth' });
}

function revealSurprise() {
    // Lanzar confeti
    confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ff0000', '#ff69b4', '#ffffff']
    });

    // Mostrar el mensaje oculto
    document.getElementById('overlay').classList.remove('hidden');
}

const poema = "Te amo sin saber cómo, ni cuándo, ni de dónde, te amo directamente sin problemas ni orgullo: así te amo porque no sé amar de otra manera, sino así en que no soy ni eres...";
const autor = "— Pablo Neruda";
let i = 0;
const velocidad = 60;

function escribirPoema() {
    if (i < poema.length) {
        document.querySelector(".typewriter").innerHTML += poema.charAt(i);
        i++;
        setTimeout(escribirPoema, velocidad);
    } else {
        // 1. Mostrar el autor
        const authorEl = document.getElementById("author");
        authorEl.innerHTML = autor;
        authorEl.style.opacity = "1";

        // 2. Mostrar la sección de contenido después de 1 segundo de ver el autor
        setTimeout(() => {
            const contentSection = document.getElementById("content");
            contentSection.classList.add("reveal-visible");
            
            // Scroll suave automático a la carta
            contentSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 1000);
    }
}

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && i === 0) {
            escribirPoema();
        }
    });
}, { threshold: 0.5 });

observer.observe(document.getElementById('message'));