document.addEventListener('DOMContentLoaded', function () {
    const paragrafos = document.querySelectorAll('#intro p');

    // Guarda o conteúdo original de cada parágrafo
    const textosOriginais = Array.from(paragrafos).map(p => p.innerHTML);

    // Oculta todos os parágrafos antes de começar
    paragrafos.forEach(p => p.style.visibility = 'hidden');

    function digitarParagrafo(elemento, texto, callback) {
        let i = 0;
        elemento.innerHTML = '';
        elemento.style.visibility = 'visible';

        // Cria o cursor
        const cursor = document.createElement('span');
        cursor.classList.add('cursor');
        cursor.textContent = '|';
        elemento.appendChild(cursor);

        let dentroStrong = false;
        let strongEl = null;

        function digitar() {
            if (i < texto.length) {
                const char = texto[i];

                if (char === '<') {
                    const fimTag = texto.indexOf('>', i);
                    const tag = texto.slice(i + 1, fimTag).toLowerCase();

                    // Detecta abertura ou fechamento de <strong>
                    if (tag === 'strong') {
                        dentroStrong = true;
                        strongEl = document.createElement('strong');
                        elemento.insertBefore(strongEl, cursor);
                    } else if (tag === '/strong') {
                        dentroStrong = false;
                        strongEl = null;
                    }

                    i = fimTag + 1;
                } else {
                    if (dentroStrong && strongEl) {
                        strongEl.textContent += char;
                    } else {
                        cursor.insertAdjacentText('beforebegin', char);
                    }
                    i++;
                }

                setTimeout(digitar, 100);
            } else {
                // Remove o cursor ao terminar
                cursor.remove();
                elemento.classList.add('fade-in');
                if (callback) callback();
            }
        }

        digitar();
    }

    function digitarTodos(index = 0) {
    if (index < paragrafos.length) {
        const elemento = paragrafos[index];
        const textoOriginal = textosOriginais[index];
        elemento.innerHTML = '';

        setTimeout(() => {
            digitarParagrafo(elemento, textoOriginal, () => digitarTodos(index + 1));
        }, 800);

    } else {
        // 👉 TERMINOU TUDO — MOSTRA O BOTÃO
        const botao = document.getElementById('button');

        setTimeout(() => {
            botao.style.opacity = "1";
            botao.style.pointerEvents = "auto";
        }, 500);
    }
}

    digitarTodos();
});

botao.style.opacity = "1";
botao.style.pointerEvents = "auto";
botao.style.transform = "translateY(0)";

function startAnimation() {
    const intro = document.getElementById('intro');
    const video = document.getElementById('bgVideo');

    // animação de saída do texto
    intro.style.opacity = "0";
    intro.style.transform = "translate(-50%, -60%)";

    setTimeout(() => {
        intro.style.display = "none";

        // mostra o vídeo
        video.style.opacity = "1";

        video.playbackRate = 0.5; // metade da velocidade

        // inicia o vídeo
        video.play();
    }, 1000);
}