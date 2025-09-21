/*
Autor: José Emiliano Rodríguez Cervantes
Fecha: 20/09/25
Descripción: Videojuego Wack A Mole
 */

let canvas, ctx;
let tileSize = 180; // 3x3 → 540px
let currentZombieTile = null;
let currentBacoonTile = null;

let puntuaje = 0;
let gameOver = false;
let tiempo = 120;

let zombieImg = new Image();
zombieImg.src = "../img/zombie.png";

let bacoonImg = new Image();
bacoonImg.src = "../img/bacoon.png";

//Cargar el script en cuanto la ventana haya cargado
window.onload = function(){
    canvas = document.getElementById("gameCanvas");
    ctx = canvas.getContext("2d");

    // Evento de click en canvas
    canvas.addEventListener("click", seleccionarCasilla);

    drawBoard();
    setTemporizador();

    setInterval(setZombie, 2000);
    setInterval(setBacoon, 3000);
};

//Preparar el temporizador con el respectivo formato
function setTemporizador(){
    //Si GameOver, entonces detener el intervalo, si no, seguir restando el tiempo
    let timer = setInterval(()=>{
        if(gameOver){
            clearInterval(timer);
            return;
        }
        tiempo--;
        let minutos = Math.floor(tiempo/60);
        let segundos = tiempo % 60;
        segundos = segundos < 10 ? "0" + segundos : segundos;

        document.getElementById("puntuacion").innerText =
            "Tiempo: " + minutos + ":" + segundos + " | Puntuaje: " + puntuaje;

        if(tiempo <= 0){
            clearInterval(timer);
            gameOver = true;
            document.getElementById("puntuacion").innerText =
                "GAME OVER: " + puntuaje;
        }
    },1000);
}


//Dibujar el tablero del wack A mole
function drawBoard(){
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Dibujar grid 3x3
    ctx.strokeStyle = "rgba(255,255,255,0.5)";
    for(let i=0; i<3; i++){
        for(let j=0; j<3; j++){
            ctx.strokeRect(j * tileSize, i * tileSize, tileSize, tileSize);
        }
    }

    // Dibujar enemigos si existen
    if(currentZombieTile !== null){
        drawTile(currentZombieTile, zombieImg);
    }
    if(currentBacoonTile !== null){
        drawTile(currentBacoonTile, bacoonImg);
    }
}

//Dibujar casilla según parámetros de posición e imagen
function drawTile(tile, image){
    let row = Math.floor(tile / 3);
    let col = tile % 3;
    ctx.drawImage(image, col * tileSize + 40, row * tileSize + 40, 100, 100);
}

//Spawn de enemigos
function getRandomCasilla(){
    return Math.floor(Math.random() * 9); // 0 a 8
}

//Dibujar al zombie
function setZombie(){
    if(gameOver) return;
    currentZombieTile = getRandomCasilla();
    if(currentBacoonTile === currentZombieTile){
        currentZombieTile = getRandomCasilla();
    }
    drawBoard();
}

//Dibujar al pelotocino
function setBacoon(){
    if(gameOver) return;
    currentBacoonTile = getRandomCasilla();
    if(currentZombieTile === currentBacoonTile){
        currentBacoonTile = getRandomCasilla();
    }
    drawBoard();
}

//Función que controla el click del usuario sobre los enemigos
function seleccionarCasilla(event){
    if(gameOver) return;

    let rect = canvas.getBoundingClientRect();
    let x = event.clientX - rect.left;
    let y = event.clientY - rect.top;

    let col = Math.floor(x / tileSize);
    let row = Math.floor(y / tileSize);
    let tile = row * 3 + col;

    if(tile === currentZombieTile){
        puntuaje += 10;
        currentZombieTile = null;
        drawBoard();
    }
    else if(tile === currentBacoonTile){
        document.getElementById("puntuacion").innerText = "GAME OVER: " + puntuaje;
        gameOver = true;
    }
}

