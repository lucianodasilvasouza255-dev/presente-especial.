
/* =========================================
   1. ELEMENTOS DO SITE
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    console.log("❤️ MAE.JS CARREGADO COM SUCESSO!");

    const wordHeart = document.getElementById("wordHeart");
    const heartButton = document.getElementById("heartButton");
    const container = document.querySelector(".container");
    const subtitle = document.getElementById("subtitle");
    const message = document.getElementById("message");

    const svgNS = "http://www.w3.org/2000/svg";


    /* =========================================
       2. VERIFICAÇÃO DOS ELEMENTOS
    ========================================= */

    if (
        !wordHeart ||
        !heartButton ||
        !container ||
        !subtitle ||
        !message
    ) {
        console.error(
            "Erro: não foi possível encontrar todos os elementos HTML."
        );

        return;
    }


    /* =========================================
       3. FRASES PARA FORMAR O CORAÇÃO
    ========================================= */

    const loveWords = [
        "EU TE AMO",
        "I LOVE YOU",
        "愛してる",
        "TE AMO",
        "JE T'AIME",
        "TI AMO",
        "ICH LIEBE DICH",
        "사랑해",
        "Я ТЕБЯ ЛЮБЛЮ",
        "我爱你",
        "IK HOU VAN JOU",
        "ILY",
        "好きだよ",
        "LOVE YOU"
    ];


    /* =========================================
       4. CRIAÇÃO DO CORAÇÃO
    ========================================= */

    function createHeart() {

        wordHeart.replaceChildren();

        const svg = wordHeart.ownerSVGElement;

        if (!svg) {
            console.error("SVG do coração não encontrado!");
            return;
        }

        const clipPath = svg.querySelector("#heartClip");

        if (!clipPath) {
            console.error("Contorno do coração não encontrado!");
            return;
        }

        // Junta todas as frases
        const phraseLine = loveWords.join("  ♥  ");

        // Repete as frases para preencher toda a largura
        const repeatedWords = Array(5)
            .fill(phraseLine)
            .join("  ♥  ");

        // Cria várias linhas dentro do coração
        for (let y = 32; y <= 252; y += 16) {

            const text = document.createElementNS(
                svgNS,
                "text"
            );

            text.setAttribute("x", "150");
            text.setAttribute("y", String(y));

            text.setAttribute(
                "text-anchor",
                "middle"
            );

            text.setAttribute(
                "class",
                "word"
            );

            text.setAttribute(
                "font-size",
                "11"
            );

            text.textContent = repeatedWords;

            wordHeart.appendChild(text);
        }

        console.log("❤️ Coração preenchido com sucesso!");
    }


    /* =========================================
       5. ABERTURA DA CARTA
    ========================================= */

    function openLoveLetter() {

        // Impede cliques repetidos
        if (container.classList.contains("opened")) {
            return;
        }

        console.log("💌 Abrindo a mensagem...");

        // Ativa as animações
        container.classList.add("opened");

        // Escurece o papel de parede
        document.body.classList.add("letter-open");

        // Atualiza o subtítulo
        subtitle.textContent = "Uma mensagem do meu coração";

        // Torna a mensagem acessível
        message.setAttribute("aria-hidden", "false");

        // Atualiza o botão
        heartButton.setAttribute(
            "aria-label",
            "Surpresa revelada"
        );

        // Leva até a carta depois da animação
        window.setTimeout(() => {

            message.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }, 1900);
    }


    /* =========================================
       6. INICIALIZAÇÃO
    ========================================= */

    createHeart();

    // Evento de clique
    heartButton.addEventListener(
        "click",
        openLoveLetter
    );

    console.log("💓 Site inicializado!");
});
