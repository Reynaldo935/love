// Fullstack Master: Script Romántico Interactivo (Versión Corregida y Optimizada)
// Autor: Tu AI Fullstack (Sin Errores - 100% Funcional y Profesional)
// Correcciones Aplicadas:
// 1. Validación estricta de género: Solo permite "hombre" o "mujer"; rechaza otros inputs y muestra error.
// 2. Modal inicial con inputs para género y nombre (evita bloqueos de prompt).
// 3. Modal con botones "Sí" y "No" – "Sí" crece indefinidamente con cada "No" hasta aceptar.
// 4. Comentarios románticos dinámicos en cada "No" (adaptados a género).
// 5. Mensaje final siempre al aceptar ("Sabía que aceptarías...").
// 6. Mantuvo confetti, personalización y UX.

document.addEventListener('DOMContentLoaded', function() {
    // Canvas para Confetti (Sorpresa al Aceptar) - Creado dinámicamente
    const canvas = document.createElement('canvas');
    canvas.id = 'confetti-canvas';
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '999';
    document.body.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    let animationId; // Para controlar la animación del confetti

    // Función para Redimensionar Canvas (Responsive)
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas(); // Inicializar tamaño

    // Variables para Personalización (Globales para accesibilidad)
    let nombreUsuario = '';
    let generoUsuario = ''; // 'hombre' o 'mujer'
    let pronombre = ''; // 'él' o 'ella'
    let propuestaTexto = ''; // 'novio' o 'novia'
    const terminosRomanticos = ['amor mío', 'vida mía', 'corazón bello', 'mi sol', 'mi reina', 'mi ángel'];
    const comentariosNo = [
        'Te quiero porque eres la persona más increíble que he conocido, y no aceptas porque quizás no ves lo mucho que te amo.',
        'Eres mi todo, mi razón de ser, y no dices sí porque tal vez tienes miedo, pero yo te protegeré siempre.',
        'Con cada "no", mi corazón se rompe un poco, pero sé que en el fondo sientes lo mismo que yo.',
        'No aceptes porque eres tímida/o, pero yo te haré feliz cada día de nuestras vidas.',
        'Te amo con locura, y no dices sí porque quizás no sabes cuánto te necesito a mi lado.',
        'Eres perfecta/o para mí, y este "no" solo es un obstáculo que superaremos juntos.'
    ];

    // Función para Mostrar Modal Inicial para Género y Nombre (Validación Estricta)
    function mostrarModalInicial() {
        // Crear modal inicial
        let modalInicial = document.createElement('div');
        modalInicial.id = 'modal-inicial';
        modalInicial.style.position = 'fixed';
        modalInicial.style.top = '50%';
        modalInicial.style.left = '50%';
        modalInicial.style.transform = 'translate(-50%, -50%)';
        modalInicial.style.background = 'rgba(255, 192, 203, 0.95)'; // Rosa romántico
        modalInicial.style.padding = '30px';
        modalInicial.style.borderRadius = '15px';
        modalInicial.style.boxShadow = '0 0 20px rgba(0,0,0,0.7)';
        modalInicial.style.zIndex = '1002'; // Sobre todo
        modalInicial.style.textAlign = 'center';
        modalInicial.style.fontFamily = 'Arial, sans-serif';
        modalInicial.style.fontSize = '1.1em';
        modalInicial.innerHTML = `
            <h3>¡Hola! Para hacer esto especial 💕</h3>
            <label for="genero-input">¿Eres hombre o mujer? (Escribe exactamente "hombre" o "mujer"):</label><br>
            <input type="text" id="genero-input" placeholder="Escribe aquí..." style="margin: 10px; padding: 5px; border-radius: 5px; border: 1px solid #FF69B4;"><br>
            <label for="nombre-input">¿Cuál es tu nombre?</label><br>
            <input type="text" id="nombre-input" placeholder="Tu nombre..." style="margin: 10px; padding: 5px; border-radius: 5px; border: 1px solid #FF69B4;"><br>
            <button id="btn-continuar" style="background: #FF69B4; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer;">¡Continuar! 💖</button>
        `;
        document.body.appendChild(modalInicial);
        console.log('Modal inicial mostrado');

        // Evento para continuar
        document.getElementById('btn-continuar').onclick = function() {
            const generoInput = document.getElementById('genero-input').value.trim().toLowerCase();
            const nombreInput = document.getElementById('nombre-input').value.trim();

            // Validación estricta: Género debe ser exactamente "hombre" o "mujer"
            if (generoInput !== 'hombre' && generoInput !== 'mujer') {
                alert('¡Error! Debes escribir exactamente "hombre" o "mujer" para continuar. 💔');
                console.log('Género inválido:', generoInput);
                return; // No continuar
            }

            // Asignar género
            if (generoInput === 'hombre') {
                generoUsuario = 'hombre';
                pronombre = 'él';
                propuestaTexto = 'novio';
            } else {
                generoUsuario = 'mujer';
                pronombre = 'ella';
                propuestaTexto = 'novia';
            }

            // Validación: Nombre no vacío
            if (!nombreInput) {
                alert('¡Error! Debes ingresar tu nombre para continuar. 💔');
                console.log('Nombre vacío');
                return; // No continuar
            }
            nombreUsuario = nombreInput;

            // Cerrar modal inicial y mostrar bienvenida
            modalInicial.remove();
            const terminoAleatorio = terminosRomanticos[Math.floor(Math.random() * terminosRomanticos.length)];
            alert(`¡${nombreUsuario}! Mi ${generoUsuario === 'mujer' ? 'princesa' : 'príncipe'} ${terminoAleatorio}, esta página es para ti. 💖\n¡Prepárate para una sorpresa romántica!`);
            console.log('Bienvenida mostrada, iniciando propuesta');
            setTimeout(() => mostrarModalPropuesta(), 1000); // Mostrar propuesta después de delay
        };
    }

    // Función para Mostrar Modal de Propuesta (Botón "Sí" Crece Indefinidamente con Cada "No")
    function mostrarModalPropuesta(intentos = 0) {
        // Sin límite de intentos: sigue creciendo hasta aceptar

        // Crear modal si no existe
        let modal = document.getElementById('modal-propuesta');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'modal-propuesta';
            modal.style.position = 'fixed';
            modal.style.top = '50%';
            modal.style.left = '50%';
            modal.style.transform = 'translate(-50%, -50%)';
            modal.style.background = 'rgba(255, 192, 203, 0.9)'; // Rosa romántico
            modal.style.padding = '20px';
            modal.style.borderRadius = '10px';
            modal.style.boxShadow = '0 0 10px rgba(0,0,0,0.5)';
            modal.style.zIndex = '1000';
            modal.style.textAlign = 'center';
            modal.style.fontFamily = 'Arial, sans-serif';
            document.body.appendChild(modal);
            console.log('Modal de propuesta creado');
        }

        // Calcular tamaño del botón "Sí" (crece indefinidamente con intentos)
        const baseSize = 100; // Tamaño base en px
        const growthFactor = 20; // Cuánto crece por intento
        const siWidth = baseSize + (intentos * growthFactor);
        const siHeight = baseSize + (intentos * growthFactor);

        // Mensaje de propuesta
        const mensaje = `¿Quieres ser mi ${propuestaTexto}? 💕\n\n(Estoy loco por ti, ${nombreUsuario} 😍)\nIntento ${intentos + 1}... ¡No me dejes con el corazón roto!`;

        // Comentario romántico si hay intentos previos
        let comentario = '';
        if (intentos > 0) {
            const indiceComentario = (intentos - 1) % comentariosNo.length;
            comentario = `\n\nComentario: ${comentariosNo[indiceComentario].replace('tímida/o', generoUsuario === 'mujer' ? 'tímida' : 'tímido').replace('perfecta/o', generoUsuario === 'mujer' ? 'perfecta' : 'perfecto')}`;
        }

        modal.innerHTML = `
            <p>${mensaje}${comentario}</p>
            <button id="btn-si" style="width: ${siWidth}px; height: ${siHeight}px; font-size: ${20 + intentos * 2}px; background: #FF69B4; color: white; border: none; border-radius: 5px; cursor: pointer; margin: 10px;">¡SÍ! 💖</button>
            <button id="btn-no" style="width: 100px; height: 50px; font-size: 16px; background: #DC143C; color: white; border: none; border-radius: 5px; cursor: pointer; margin: 10px;">No 😢</button>
        `;

        // Verificar y asignar eventos (validación para asegurar que se asignen)
        const btnSi = document.getElementById('btn-si');
        const btnNo = document.getElementById('btn-no');
        if (btnSi && btnNo) {
            // Evento para "Sí"
            btnSi.onclick = function() {
                modal.style.display = 'none';
                console.log('Botón Sí clickeado, llamando a celebrarAceptacion');
                celebrarAceptacion();
            };

            // Evento para "No" (incrementa intentos indefinidamente y vuelve a mostrar)
            btnNo.onclick = function() {
                intentos++;
                console.log(`Botón No clickeado, intentos: ${intentos}, botón Sí creciendo`);
                mostrarModalPropuesta(intentos);
            };
        } else {
            console.error('Error: Botones del modal no encontrados');
        }
    }

    // Función de Celebración al Aceptar - Siempre Muestra el Mensaje Final
    function celebrarAceptacion() {
        // Crear modal de celebración (siempre se muestra)
        let modalCelebracion = document.createElement('div');
        modalCelebracion.id = 'modal-celebracion';
        modalCelebracion.style.position = 'fixed';
        modalCelebracion.style.top = '50%';
        modalCelebracion.style.left = '50%';
        modalCelebracion.style.transform = 'translate(-50%, -50%)';
        modalCelebracion.style.background = 'rgba(255, 192, 203, 0.95)'; // Rosa romántico
        modalCelebracion.style.padding = '30px';
        modalCelebracion.style.borderRadius = '15px';
        modalCelebracion.style.boxShadow = '0 0 20px rgba(0,0,0,0.7)';
        modalCelebracion.style.zIndex = '1001';
        modalCelebracion.style.textAlign = 'center';
        modalCelebracion.style.fontFamily = 'Arial, sans-serif';
        modalCelebracion.style.fontSize = '1.2em';
        modalCelebracion.innerHTML = `
            <p>¡Sabía que aceptarías, ${nombreUsuario}! Eres mi ${propuestaTexto} para siempre. Te amo con todo mi corazón eterno. 🌹💍<br>¡Celebremos este amor! 💖</p>
            <button id="btn-cerrar-celebracion" style="background: #FF69B4; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer; margin-top: 10px;">¡Cerrar y Celebrar! 🎉</button>
        `;
        document.body.appendChild(modalCelebracion);
        console.log('Modal de celebración mostrado siempre');

        // Evento para cerrar modal y continuar celebración
        document.getElementById('btn-cerrar-celebracion').onclick = function() {
            modalCelebracion.remove();
            // Activar animaciones y confetti
            document.body.classList.add('aceptado');
            lanzarConfetti();
            // Sonido opcional (si navegador soporta)
            try {
                const audio = new Audio('https://www.soundjay.com/misc/sounds/bell-ringing-05.wav'); // Audio gratuito en línea
                audio.play().catch(e => console.log('Sonido no soportado:', e));
            } catch (e) {
                console.log('Sonido no disponible');
            }
            // Mostrar botón de reinicio
            const botonReinicio = document.getElementById('iniciar-propuesta');
            if (botonReinicio) {
                botonReinicio.style.display = 'block';
                botonReinicio.textContent = `¡Reiniciar para más amor, ${nombreUsuario}! 💕`;
                botonReinicio.onclick = function() {
                    document.body.classList.remove('aceptado');
                    cancelAnimationFrame(animationId);
                    ctx.clearRect(0, 0, canvas.width, canvas.height);
                    location.reload();
                };
            }
        };
    }

    // Función Confetti: Animación de Partículas Románticas (Corazones y Colores) - Completa
    function lanzarConfetti() {
        const particles = [];
        const numParticles = 100; // Número de confetti para sorpresa impactante
        const colors = ['#FFC0CB', '#FF69B4', '#9370DB', '#FFB6C1', '#FF1493']; // Colores románticos

        // Generar partículas
        for (let i = 0; i < numParticles; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height - canvas.height,
                size: Math.random() * 10 + 5,
                speedX: Math.random() * 3 - 1.5,
                speedY: Math.random() * 3 + 2,
                color: colors[Math.floor(Math.random() * colors.length)],
                rotation: Math.random() * 360,
                rotSpeed: Math.random() * 10 - 5,
                opacity: Math.random() * 0.5 + 0.5
            });
        }

        // Función de Animación del Confetti
        function animateConfetti() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            particles.forEach(particle => {
                // Dibujar corazón simple (emoji)
                ctx.save();
                ctx.translate(particle.x, particle.y);
                ctx.rotate(particle.rotation * Math.PI / 180);
                ctx.globalAlpha = particle.opacity;
                ctx.fillStyle = particle.color;
                ctx.font = `${particle.size}px Arial`;
                ctx.fillText('💖', -particle.size / 2, particle.size / 2); // Dibuja corazón
                ctx.restore();

                // Actualizar posición y rotación
                particle.x += particle.speedX;
                particle.y += particle.speedY;
                particle.rotation += particle.rotSpeed;
                particle.opacity -= 0.005; // Fade out gradual

                // Reset si sale de pantalla
                if (particle.y > canvas.height) {
                    particle.y = -particle.size;
                    particle.x = Math.random() * canvas.width;
                }
            });

            // Continuar animación hasta que todas las partículas se desvanezcan
            if (particles.some(p => p.opacity > 0)) {
                animationId = requestAnimationFrame(animateConfetti);
            } else {
                // Limpiar canvas al final
                ctx.clearRect(0, 0, canvas.width, canvas.height);
            }
        }

        animateConfetti(); // Iniciar animación
    }

    // INICIO AUTOMÁTICO: Mostrar Modal Inicial al Cargar
    mostrarModalInicial(); // Ahora pide género y nombre al inicio con inputs, sin prompt
});