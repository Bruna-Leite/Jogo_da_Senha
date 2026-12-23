const game = document.querySelector('#game');
import create from "./password.js";

function quant_var(mypassword, password){
    let q1 = 0;
    let usados = [false, false, false, false, false];
    for (let my=0; (my<5); my++){
        for (let rp=0; (rp<5); rp++){
            if ((mypassword[my]==password[rp]) && !usados[rp]) {
                q1++;
                usados[rp] = true;
                break;
            }
        }
    }
    return q1;
}

function quant_pos(mypassword, password){
    let q2 = 0;
    for (let p=0; (p<5); p++){
        if (mypassword[p]==password[p]) q2++;
    }
    return q2;
}

function game_over(mode, Max_vidas){
    game.innerHTML=`
    <div class="screen" id="gameover">
        <h1 id="title">GAME OVER</h1><br>
        <h2>Suas tentativas foram esgotadas...</h2>
        <div class="line-row">
            <input type="button" value="Jogar Novamente" id="rejogar">
            <input type="button" value="Mudar Modo" id="mudar">
        </div>
    </div>`;
    document.querySelector('#rejogar').addEventListener('click', () => {gameplay(mode, Max_vidas)});
    document.querySelector('#mudar').addEventListener('click', comecar);
}

function winner(vidas, answer, mode, Max_vidas){
    game.innerHTML=`
    <div class="screen" id="winner">
        <h1 id="title">PARABÉNS</h1>
        <h2>Você digitou a senha corretamente.</h2><br>
        <span>Resposta Correta: ${answer}</span><br>
        <span>Tentativa(s) Usada(s): ${Max_vidas-vidas+1}</span>
        <div class="line-row">
            <input type="button" value="Jogar Novamente" id="rejogar">
            <input type="button" value="Mudar Modo" id="mudar">
        </div>
    </div>`;
    document.querySelector('#rejogar').addEventListener('click', () => {gameplay(mode, Max_vidas)});
    document.querySelector('#mudar').addEventListener('click', comecar);
}

function comecar(){
    game.innerHTML=`
    <div id="menu-box">
        <input type="button" value="Voltar" id="voltar">
        <header>
            <h1>Modos</h1>
        </header>
        <main>
            <h2>Número de Tentativas:</h2>
            <div class="modes">
                <label class="n_tenta">
                    <input type="radio" name="max_n" value="15" checked>
                    <span>Fácil</span>
                </label>
                <label class="n_tenta">
                    <input type="radio" name="max_n" value="10">
                    <span>Médio</span>
                </label>
                <label class="n_tenta">
                    <input type="radio" name="max_n" value="5">
                    <span>Difícil</span>
                </label>
            </div><br>
            <h2>Variáveis</h2>
            <div class="variables">
                <label class="var">
                    <input type="radio" name="vars" value="numbers" checked>
                    <span>Numérico</span>
                </label>
                <label class="var">
                    <input type="radio" name="vars" value="alphanumbers">
                    <span>Alfanumérico</span>
                </label>
            </div><br>
            <input type="button" value="Jogar!" id="jogar">
        </main>
    </div>`;
    document.querySelector('#voltar').addEventListener('click', render);
    document.querySelector('#jogar').addEventListener('click', () => {
    const mode = document.querySelector('input[name="vars"]:checked').value;
    const maxLives = Number(document.querySelector('input[name="max_n"]:checked').value);
    gameplay(mode, maxLives);});
}
function gameplay(mode = "numbers", maxLives = 15){
    let numbers = "1234567890";
    let letters = mode === "alphanumbers" ? "ABCDEFGHIJKLMNOPQRSTUVWXYZ" : "";
    let password = create(mode);
    let lives = maxLives;

    game.innerHTML = `
        <div id="dados">
            <span id="vidas">Tentativas: ${lives}</span>
        </div>
        <div id="gameplay">
            <div id="area-principal">
                <div id="historic">
                    <h2>Histórico</h2>
                    <div id="antes"></div>
                </div>
                <div id="senha">
                    <span class="slot">_</span>
                    <span class="slot">_</span>
                    <span class="slot">_</span>
                    <span class="slot">_</span>
                    <span class="slot">_</span>
                </div>

                <div id="teclado">
                    <div id="numeros">
                        ${[...numbers].map(key => `
                        <button class="tecla">${key}</button>
                        `).join('')}
                    </div>

                    <div id="letras">
                        ${[...letters].map(key => `
                        <button class="tecla">${key}</button>
                        `).join('')}
                    </div>
                    <div id="more">
                        <button class="tecla" id="delete">Desfazer</button>
                        <button class="tecla" id="send">Enviar</button>
                    </div>
             </div>
        </div>
    `;
    let digitado = "";
    const slots=document.querySelectorAll(".slot");
    document.addEventListener("keydown", (event) => {
        const tecla = event.key.toUpperCase();
        if (/^[0-9A-Z]$/.test(tecla) && digitado.length < 5) {
            if (numbers.includes(tecla) || letters.includes(tecla)) {
                digitado += tecla;
                slots[digitado.length - 1].textContent = tecla;
            }
        }
        if (event.key === "Backspace" && digitado.length > 0) {
            digitado = digitado.slice(0, -1);
            slots[digitado.length].textContent = "_";
        }
        if (event.key === "Enter") {
            document.querySelector("#send").click();
        }
    });
    document.querySelectorAll("#numeros .tecla, #letras .tecla").forEach(tecla => {
        tecla.addEventListener("click", () => {
            if (digitado.length < 5) {
                digitado += tecla.textContent;
                slots[digitado.length - 1].textContent = tecla.textContent;
            }
        });
    });
    document.querySelector("#delete").addEventListener("click", () => {
        if (digitado.length > 0) {
            const p = digitado.length - 1;
            digitado = digitado.slice(0, -1);
            slots[p].textContent = "_";
        }
    });
    document.querySelector("#send").addEventListener("click", () => {
        if (digitado.length === 5){
            if (digitado === password){
                winner(lives, digitado, mode, maxLives);
            }
            else {
                lives--;
                document.querySelector("#vidas").textContent = `Vidas: ${lives}`;
                if (lives>0){
                    const tentativa = document.createElement("p");
                    let q1 = quant_var(digitado, password);
                    let q2 = quant_pos(digitado, password);
                    tentativa.textContent = `${maxLives-lives}. Sua senha: ${digitado} Variáveis certas: ${q1} Posições certas: ${q2}`;
                    document.querySelector("#antes").appendChild(tentativa);
                    digitado = "";
                    slots.forEach(slot => {
                        slot.textContent = "_";
                    });
                }
                else {
                    game_over(mode, maxLives);
                }
            }
        }
    });
}
function ajuda(){
    game.innerHTML=`
    <div id="menu-box">
    <input type="button" value="Voltar" id="voltar">
    <header>
        <h1>Como jogar?</h1>
    </header>
    <main>
        <p>O usuário tem que digitar a senha correta com seu limite de tentativas.
     Se errar a senha na última tentativa, perde o jogo. Antes do jogo começar, você pode selecionar qualquer modo de jogo. Clique nas teclas da tela ou use seu teclado para preencher sua senha.</p>
        <p>Modos disponíveis:</p>
        <ul>
            <li>"Numérico": A senha é permitida apenas com números</li>
            <li>"Alfanumérico": A senha é permitida com letras e números</li>
        </ul>
        <p>Dificuldades disponíveis:</p>
        <ul>
            <li>"Fácil": O usuário começa com 15 tentativas</li>
            <li>"Médio": O usuário começa com 10 tentativas</li>
            <li>"Difícil": O usuário começa com 5 tentativas</li>
        </ul>
    </main>
    </div>`;
    document.querySelector('#voltar').addEventListener('click', render);
}
function render(){
    game.innerHTML=`
        <div id="menu-box">
            <h1 id="title">Jogo da Senha</h1>
            <div class="line-row" id="menu">
                <input type="button" value="Começar" id="comecar">
                <input type="button" value="Ajuda" id="ajuda">
            </div>
        </div>`;
    document.querySelector('#comecar').addEventListener('click', comecar);
    document.querySelector('#ajuda').addEventListener('click',ajuda);
}
render();
