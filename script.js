/* ============================
   ELEMENTOS HTML
   ============================ */
const btnSim = document.getElementById('btnSim');
const btnNao = document.getElementById('btnNao');
const question = document.getElementById('question');
const mainContainer = document.getElementById('mainContainer');
const effectContainer = document.getElementById('effectContainer');
const photoCollageDiv = document.getElementById('photoCollage');

/* ============================
   BOTÃO "NÃO" FUGINDO
   ============================ */
btnNao.addEventListener('mouseover', moverBotaoNao);
btnNao.addEventListener('click', moverBotaoNao);

function moverBotaoNao() {
    const simRect = btnSim.getBoundingClientRect();
    const larguraTela = window.innerWidth - btnNao.offsetWidth;
    const alturaTela = window.innerHeight - btnNao.offsetHeight;
    let novaPosX, novaPosY;
    let tentativa = 0;

    do {
        novaPosX = Math.random() * larguraTela;
        novaPosY = Math.random() * alturaTela;
        tentativa++;
        var sobreposicaoX = (novaPosX < simRect.right && novaPosX + btnNao.offsetWidth > simRect.left);
        var sobreposicaoY = (novaPosY < simRect.bottom && novaPosY + btnNao.offsetHeight > simRect.top);
    } while (sobreposicaoX && sobreposicaoY && tentativa < 50);

    btnNao.style.left = `${novaPosX}px`;
    btnNao.style.top = `${novaPosY}px`;
}

/* ============================
   BOTÃO "SIM" - FINAL
   ============================ */
btnSim.addEventListener('click', () => {
    btnSim.style.display = 'none';
    btnNao.style.display = 'none';

    question.innerHTML = "❤️ MEU AMOR ❤️<br> Você vai ser pra sempre minha princesa<br>❤️ EU TE AMO 😍";
    question.classList.add('final-message'); /* mensagem final segunda tela*/

    document.body.style.background = 'rgba(0, 0, 0, 1)'; /*cor do fundo da segunda tela*/

    criarCoracoes();
    criarEmojis();
    criarFotosAnimadas();
    criarFogos();
});

/* ============================
   FUNÇÕES VISUAIS
   ============================ */
function criarCoracoes() {
    for(let i=0;i<50;i++){
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.style.left = `${Math.random()*window.innerWidth}px`;
        heart.style.top = `${Math.random()*window.innerHeight}px`;
        effectContainer.appendChild(heart);
    }
}

function criarEmojis() {
    const emojis = ['🎆','🎇','✨','💥','🔥','💓','💖','😍','🥰','💞'];
    for(let i=0;i<50;i++){
        const emoji = document.createElement('div');
        emoji.classList.add('falling-emoji');
        emoji.textContent = emojis[Math.floor(Math.random()*emojis.length)];
        emoji.style.left = `${Math.random()*(window.innerWidth-50)}px`;
        emoji.style.top = `${Math.random()*(window.innerHeight-50)}px`;
        emoji.style.fontSize = `${Math.random()*25+30}px`;
        effectContainer.appendChild(emoji);

        setInterval(()=>{
            emoji.style.left = `${Math.random()*(window.innerWidth-50)}px`;
            emoji.style.top = `${Math.random()*(window.innerHeight-50)}px`;
        }, Math.random()*4000+3000);
    }
}

function criarFotosAnimadas() {
    const fotos = [
        "imagens/imagem1.jpg",
        "imagens/imagem2.jpg",
        "imagens/imagem3.jpg",
        "imagens/imagem4.jpg",
        "imagens/imagem5.jpg",
        "imagens/imagem6.jpg",
        "imagens/imagem7.jpg",
        "imagens/imagem8.jpg",
        "imagens/imagem9.jpg",
        "imagens/imagem10.jpg",
        "imagens/imagem11.jpg",
        "imagens/imagem12.jpg",
        "imagens/imagem13.jpg",
        "imagens/imagem14.jpg"
    ];

    fotos.forEach(url=>{
        const img = document.createElement('img');
        img.src = url;
        img.style.width = `${Math.random()*100+120}px`;
        img.style.height = 'auto';
        img.style.position = 'absolute';
        img.style.left = `${Math.random()*(window.innerWidth-150)}px`;
        img.style.top = `${Math.random()*(window.innerHeight-150)}px`;
        img.style.opacity = 0; // invisível inicialmente
        photoCollageDiv.appendChild(img);

        // Faz a foto desaparecer e reaparecer em nova posição aleatória
        setInterval(()=>{
            img.style.opacity = 0;
            img.style.left = `${Math.random()*(window.innerWidth-150)}px`;
            img.style.top = `${Math.random()*(window.innerHeight-150)}px`;
            img.style.width = `${Math.random()*100+120}px`; // muda escala
            setTimeout(()=>{ img.style.opacity = 1; }, 500);
        }, Math.random()*5000 + 4000);
    });
}

function criarFogos() {
    for(let i=0;i<20;i++){
        const fogo = document.createElement('div');
        fogo.classList.add('fogo');
        fogo.style.left = `${Math.random()*(window.innerWidth-10)}px`;
        fogo.style.top = `${Math.random()*(window.innerHeight-10)}px`;
        effectContainer.appendChild(fogo);
    }
}








