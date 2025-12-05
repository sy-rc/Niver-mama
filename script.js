  // Elementos principais
        const card = document.getElementById('card');
        const musicBtn = document.getElementById('musicBtn');
        const bgMusic = document.getElementById('bgMusic');
        const cardFront = document.querySelector('.card-front');
        
        // Estados
        let musicPlaying = false;
        let animationInterval;
        
        // Inicializar
        document.addEventListener('DOMContentLoaded', function() {
            // Iniciar animações de corações e flores
            startAnimations();
            
            // Configurar música
            bgMusic.volume = 0.3;
            
            // Reproduzir música automaticamente (com fallback para interação do usuário)
            setTimeout(() => {
                const playPromise = bgMusic.play();
                if (playPromise !== undefined) {
                    playPromise.then(() => {
                        musicPlaying = true;
                        musicBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
                    }).catch(error => {
                        // Autoplay bloqueado, aguardar interação do usuário
                        console.log("Autoplay bloqueado. Aguardando interação do usuário.");
                    });
                }
            }, 1000);
        });
        
        // Virar o cartão ao clicar
        card.addEventListener('click', function() {
            card.classList.toggle('flipped');
        });
        
        // Controle de música
        musicBtn.addEventListener('click', function() {
            if (musicPlaying) {
                bgMusic.pause();
                musicBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
                musicPlaying = false;
            } else {
                bgMusic.play();
                musicBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
                musicPlaying = true;
            }
        });
        
        // Criar animações de corações e flores
        function startAnimations() {
            // Limpar intervalo anterior se existir
            if (animationInterval) clearInterval(animationInterval);
            
            // Criar elementos a cada 800ms
            animationInterval = setInterval(createFloatingElement, 800);
            
            // Criar alguns elementos iniciais
            for (let i = 0; i < 5; i++) {
                setTimeout(createFloatingElement, i * 300);
            }
        }
        
        function createFloatingElement() {
            // Decidir se cria coração ou flor
            const isHeart = Math.random() > 0.5;
            const element = document.createElement('div');
            element.className = isHeart ? 'heart' : 'flower';
            element.innerHTML = isHeart ? '❤️' : '🌸';
            
            // Posição aleatória na frente do cartão
            const posX = Math.random() * 80 + 10; // Entre 10% e 90%
            const posY = Math.random() * 80 + 10;
            
            element.style.left = `${posX}%`;
            element.style.top = `${posY}%`;
            
            // Tamanho aleatório
            const size = Math.random() * 20 + 15;
            element.style.fontSize = `${size}px`;
            
            // Adicionar ao cartão
            cardFront.appendChild(element);
            
            // Animação de aparecer e desaparecer
            let opacity = 0;
            let scale = 0.5;
            let rise = 0;
            
            const fadeInOut = setInterval(() => {
                // Primeiro: aparecer e crescer
                if (opacity < 1) {
                    opacity += 0.05;
                    scale += 0.03;
                    rise -= 1;
                } 
                // Depois de um tempo: desaparecer
                else if (opacity > 0) {
                    opacity -= 0.02;
                    rise -= 0.5;
                }
                // Quando sumir completamente: remover elemento
                else {
                    clearInterval(fadeInOut);
                    element.remove();
                    return;
                }
                
                element.style.opacity = opacity;
                element.style.transform = `translateY(${rise}px) scale(${scale})`;
            }, 50);
            
            // Remover automaticamente após 5 segundos (fallback)
            setTimeout(() => {
                if (element.parentNode) {
                    element.remove();
                }
            }, 5000);
        }
        
        // Permitir virar o cartão com teclado (espaço ou setas)
        document.addEventListener('keydown', function(e) {
            if (e.code === 'Space' || e.code === 'ArrowRight' || e.code === 'ArrowLeft') {
                card.classList.toggle('flipped');
            }
            
            // Controle de música com a tecla M
            if (e.code === 'KeyM') {
                musicBtn.click();
            }
        });
        
        // Para dispositivos móveis: adicionar instrução de toque
        if ('ontouchstart' in window) {
            const hint = document.querySelector('.hint');
            hint.textContent = "Toque no cartão para virar e descobrir";
        }  