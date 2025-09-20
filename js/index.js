/*
Autor: José Emiliano Rodríguez Cervantes
Fecha: 20/09/25
Descripción: Videojuego Wack A Mole
 */

let currentZombieTile; //¿En qué casilla está el zombie?
let currentBacoonTile;

let zombieInterval = 2000
let bacoonInterval = 3000;

let puntuaje = 0;
let gameOver = false;

let tiempo = 120

//Cargar el script en cuanto la ventana haya cargado
window.onload = function(){
    setGame();
    setTemporizador();
}

//Establecer el tiempo y el formato con el que se mostrará el temporizador
function setTemporizador(){
    let timer = setInterval(() =>{
        if (gameOver){
            clearInterval(timer);
            return;
        }
        tiempo--;

        let minutos = Math.floor(tiempo/60)
        let segundos = tiempo % 60;
        segundos = segundos < 10 ? "0" + segundos : segundos;

        document.getElementById("puntuacion").innerText = "Tiempo: " + minutos + " : " + segundos + " | Puntuaje: " + puntuaje;

        if(tiempo <= 0){
            clearInterval(timer);
            gameOver = true;
            document.getElementById("puntuacion").innerText = "GAME OVER: " + puntuaje + " | Puntuaje: " + puntuaje;
        }
    }, 1000)
}

//Funcion que prepara el escenario del juego creando los divs automáticamente
function setGame(){
    //Preparar el grid para el tablón en el html por medio de divs
    for (let contador = 0; contador < 9; contador++){ //De 0 a 8 divs
        //<div id="0-8"></div>
        let casilla = document.createElement("div");
        casilla.id = contador.toString();
        casilla.addEventListener("click", seleccionarCasilla);
        document.getElementById("board").appendChild(casilla);
    }

    //Asignar el intervalo de aparición de los zombis y el pelo-tocino
    setInterval(setZombie, zombieInterval); //2000 milisegundos = 2 segundos
    setInterval(setBacoon, bacoonInterval);
}

//Generar un número aleatorio que representa la casilla
function getRandomCasilla(){
    //math.random ---> (0-1) * 9 = (0-9) ---> rebajado a un rango de 0-9 enteros
    let numero = Math.floor(Math.random() * 9); //Fórmula para aleatoriedad
    return numero.toString()
}

//Crear al zombi y asignarle su casilla de manera dinámica
function setZombie(){
    if (gameOver){
        return;
    }

    if (currentZombieTile){
        currentZombieTile.innerHTML = ""
    }

    //Crear al zombi
    let zombie = document.createElement("img");
    zombie.src = "../img/zombie.png";

    //Asignar al zombi a una casilla de manera aleatoria
    let numero = getRandomCasilla();

    //Si ya hay un elemento (Bacoon) en la casilla, buscar otra
    if (currentBacoonTile && currentBacoonTile.id == numero){
        numero = getRandomCasilla();
    }
    currentZombieTile = document.getElementById(numero);
    currentZombieTile.appendChild(zombie);
}

//Crear al pelo-tocino y asignarle su casilla de manera dinámica
function setBacoon(){
    if (gameOver){
        return;
    }

    if (currentBacoonTile){
        currentBacoonTile.innerHTML = ""
    }

    let bacoon = document.createElement("img");
    bacoon.src = "../img/bacoon.png";

    let numero = getRandomCasilla();

    //Si ya hay un elemento (Zombi) en la casilla, buscar otra
    if (currentZombieTile && currentZombieTile.id == numero){
        numero = getRandomCasilla();
    }
    currentBacoonTile = document.getElementById(numero);
    currentBacoonTile.appendChild(bacoon);
}

//Verificar si las casillas están ocupadas por algún otro elemento
function seleccionarCasilla(){
    if (gameOver){
        return;
    }

    if (this == currentZombieTile){
        puntuaje += 10
        currentZombieTile.innerHTML = "" //Desaparecer al zombi
        currentZombieTile = null //Limpiar referencia
        //Actualizar el puntuaje
        document.getElementById("puntuacion").innerText = "Tiempo: " + minutos + " : " + segundos + " | Puntuaje: " + puntuaje;

        setZombie();
    }
    else if (this == currentBacoonTile){
        document.getElementById("puntuacion").innerText = "GAME OVER: " + puntuaje.toString();
        gameOver = true;
    }
}