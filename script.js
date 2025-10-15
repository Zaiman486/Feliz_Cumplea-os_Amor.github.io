document.addEventListener('DOMContentLoaded', () => {
    const giftBox = document.getElementById('giftBox');
    const heartsContainer = document.getElementById('heartsContainer');
    const instructionMessage = document.getElementById('instructionMessage');
    const messageCard = document.getElementById('messageCard'); // La tarjeta grande

    let isGiftBoxOpened = false; // Estado de la caja
    let isCardVisible = false;    // Estado de la tarjeta
    let heartInterval = null; 

    // --- Funciones Auxiliares ---
    function vibratePhone() {
        if (navigator.vibrate) {
            navigator.vibrate(300); 
        }
    }

    function createHeart() {
        // (Lógica de creación de corazón: se mantiene igual)
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerHTML = '❤️ 🩵 💞'; 
        heartsContainer.appendChild(heart);

        const startX = 50 + (Math.random() - 0.5) * 50; 
        const startY = 80; 
        
        heart.style.left = `${startX}%`;
        heart.style.top = `${startY}%`;
        heart.style.opacity = 1;

        const duration = 2 + Math.random() * 2; 
        const endY = -150; 
        const endX = startX + (Math.random() - 0.5) * 100; 

        heart.animate([
            { transform: `translate(0, 0)`, opacity: 1 },
            { transform: `translate(${endX - startX}px, ${endY - startY}px) scale(1.5)`, opacity: 0 }
        ], {
            duration: duration * 1000,
            easing: 'ease-out',
            fill: 'forwards'
        });

        setTimeout(() => {
            heart.remove();
        }, duration * 1000 + 100);
    }
    
    // --- Lógica de Apertura y Cierre de la Tarjeta ---

    function showMessageCard() {
        // Muestra la tarjeta con una animación de escala
        messageCard.classList.add('visible');
        isCardVisible = true;
        // Ocultar instrucciones y caja
        instructionMessage.style.opacity = 0; 
        giftBox.style.opacity = 0;
        giftBox.style.pointerEvents = 'none'; // Deshabilita clics en la caja
    }

    function hideMessageCard() {
        // Oculta la tarjeta
        messageCard.classList.remove('visible');
        isCardVisible = false;
        // Muestra la caja e instrucciones
        instructionMessage.style.opacity = 1; 
        giftBox.style.opacity = 1;
        giftBox.style.pointerEvents = 'auto'; // Habilita clics en la caja
    }

    // --- Lógica principal al tocar la caja ---

    function handleGiftBoxClick() {
        vibratePhone(); 

        if (!isGiftBoxOpened) {
            // **ACCIÓN 1: ABRIR LA CAJA Y REVELAR**
            
            // 1. Abrir tapa
            giftBox.classList.add('open');
            
            // 2. Lanzar corazones
            if (heartInterval) clearInterval(heartInterval); 
            heartInterval = setInterval(createHeart, 100); 
            
            // 3. Detener corazones y mostrar la tarjeta grande
            setTimeout(() => {
                clearInterval(heartInterval);
                showMessageCard(); // Llama a la función que muestra la tarjeta
            }, 1000); // Tarda un segundo para que se vea la explosión de corazones

            isGiftBoxOpened = true;

        } else {
            // **ACCIÓN 2: CERRAR LA CAJA (Y LA TARJETA SI ESTÁ ABIERTA)**

            if (isCardVisible) {
                // Si la tarjeta está abierta, se toca para cerrarla
                hideMessageCard();
            } else {
                // Si la tarjeta está cerrada, se toca para cerrar la caja de regalo
                giftBox.classList.remove('open');
                heartsContainer.innerHTML = ''; 
                instructionMessage.style.opacity = 0;
                isGiftBoxOpened = false;
            }
        }
    }

    // Eventos
    giftBox.addEventListener('click', handleGiftBoxClick);
    
    // Agregamos un evento para cerrar la tarjeta al tocarla
    messageCard.addEventListener('click', hideMessageCard);

});