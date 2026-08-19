const escena = document.getElementById("escena");

const opcion1 = document.getElementById("opcion1");
const opcion2 = document.getElementById("opcion2");
const opcion3 = document.getElementById("opcion3");

const previo = document.getElementById("previo");
const siguiente = document.getElementById("siguiente");

const reiniciar = document.getElementById("reiniciar");


/* ==========================================
   VARIABLES
   ========================================== */

let pantalla = "start";

let manos = 1;
let pies = 1;
let pelo = 1;


/* ==========================================
   CAMBIAR IMAGEN
   ========================================== */

function cambiarEscena(ruta) {
    escena.src = ruta;
}


/* ==========================================
   OCULTAR TODOS LOS BOTONES
   ========================================== */

function ocultarTodo() {

    opcion1.style.display = "none";
    opcion2.style.display = "none";
    opcion3.style.display = "none";

    previo.style.display = "none";
    siguiente.style.display = "none";

    reiniciar.style.display = "none";
}


/* ==========================================
   START
   ========================================== */

function mostrarStart() {

    pantalla = "start";

    cambiarEscena("imagenes/Start.jpg");

    ocultarTodo();

    opcion1.style.display = "block";

    opcion1.style.top = "49%";
    opcion1.style.left = "34%";
    opcion1.style.width = "33%";
    opcion1.style.height = "19%";
}


/* ==========================================
   MANOS
   ========================================== */

function mostrarManos() {

    pantalla = "manos";

    if (manos === 1) {

        cambiarEscena("imagenes/Manos1.png");

    } else {

        cambiarEscena("imagenes/Manos2.png");

    }

    ocultarTodo();


    /* DOS OPCIONES DE MANOS */

    opcion1.style.display = "block";
    opcion2.style.display = "block";


    opcion1.style.top = "41%";
    opcion1.style.left = "5%";
    opcion1.style.width = "14%";
    opcion1.style.height = "20%";


    opcion2.style.top = "41%";
    opcion2.style.left = "36%";
    opcion2.style.width = "14%";
    opcion2.style.height = "20%";


    /* PREV Y NEXT */

    previo.style.display = "block";
    siguiente.style.display = "block";
}


/* ==========================================
   PIES
   ========================================== */

function mostrarPies() {

    pantalla = "pies";

    cambiarEscena(
        "imagenes/manos" +
        manos +
        "/Pies" +
        manos +
        "-" +
        pies +
        ".png"
    );

    ocultarTodo();


    /* TRES OPCIONES DE PIES */

    opcion1.style.display = "block";
    opcion2.style.display = "block";
    opcion3.style.display = "block";


    opcion1.style.top = "41%";
    opcion1.style.left = "5%";
    opcion1.style.width = "14%";
    opcion1.style.height = "20%";


    opcion2.style.top = "41%";
    opcion2.style.left = "20.5%";
    opcion2.style.width = "14%";
    opcion2.style.height = "20%";


    opcion3.style.top = "41%";
    opcion3.style.left = "36%";
    opcion3.style.width = "14%";
    opcion3.style.height = "20%";


    previo.style.display = "block";
    siguiente.style.display = "block";
}


/* ==========================================
   PELO
   ========================================== */

function mostrarPelo() {

    pantalla = "pelo";

    cambiarEscena(
        "imagenes/manos" +
        manos +
        "/pies" +
        pies +
        "/pelo" +
        manos +
        "-" +
        pies +
        "-" +
        pelo +
        ".png"
    );

    ocultarTodo();


    /* TRES OPCIONES DE PELO */

    opcion1.style.display = "block";
    opcion2.style.display = "block";
    opcion3.style.display = "block";


    opcion1.style.top = "41%";
    opcion1.style.left = "5%";
    opcion1.style.width = "14%";
    opcion1.style.height = "20%";


    opcion2.style.top = "41%";
    opcion2.style.left = "20.5%";
    opcion2.style.width = "14%";
    opcion2.style.height = "20%";


    opcion3.style.top = "41%";
    opcion3.style.left = "36%";
    opcion3.style.width = "14%";
    opcion3.style.height = "20%";


    previo.style.display = "block";
    siguiente.style.display = "block";
}


/* ==========================================
   OPCIÓN 1
   ========================================== */

opcion1.addEventListener("click", function () {

    /* START → MANOS */

    if (pantalla === "start") {

        mostrarManos();

    }

    /* MANOS → MANO 1 */

    else if (pantalla === "manos") {

        manos = 1;

        mostrarManos();

    }

    /* PIES → PIES 1 */

    else if (pantalla === "pies") {

        pies = 1;

        mostrarPies();

    }

    /* PELO → PELO 1 */

    else if (pantalla === "pelo") {

        pelo = 1;

        mostrarPelo();

    }

});


/* ==========================================
   OPCIÓN 2
   ========================================== */

opcion2.addEventListener("click", function () {

    /* MANOS → MANO 2 */

    if (pantalla === "manos") {

        manos = 2;

        mostrarManos();

    }

    /* PIES → PIES 2 */

    else if (pantalla === "pies") {

        pies = 2;

        mostrarPies();

    }

    /* PELO → PELO 2 */

    else if (pantalla === "pelo") {

        pelo = 2;

        mostrarPelo();

    }

});


/* ==========================================
   OPCIÓN 3
   ========================================== */

opcion3.addEventListener("click", function () {

    /* PIES → PIES 3 */

    if (pantalla === "pies") {

        pies = 3;

        mostrarPies();

    }

    /* PELO → PELO 3 */

    else if (pantalla === "pelo") {

        pelo = 3;

        mostrarPelo();

    }

});


/* ==========================================
   NEXT
   ========================================== */

siguiente.addEventListener("click", function () {

    /* MANOS → PIES */

    if (pantalla === "manos") {

        mostrarPies();

    }

    /* PIES → PELO */

    else if (pantalla === "pies") {

        mostrarPelo();

    }

    /* PELO → FINAL */

    else if (pantalla === "pelo") {

        pantalla = "final";

        ocultarTodo();

        cambiarEscena("imagenes/imagen final.png");

        reiniciar.style.display = "block";

    }

});


/* ==========================================
   PREV
   ========================================== */

previo.addEventListener("click", function () {

    /* PELO → PIES */

    if (pantalla === "pelo") {

        mostrarPies();

    }

    /* PIES → MANOS */

    else if (pantalla === "pies") {

        mostrarManos();

    }

    /* MANOS → START */

    else if (pantalla === "manos") {

        mostrarStart();

    }

});


/* ==========================================
   RESTART
   ========================================== */

reiniciar.addEventListener("click", function () {

    manos = 1;
    pies = 1;
    pelo = 1;

    mostrarManos();

});


/* ==========================================
   INICIAR JUEGO
   ========================================== */

mostrarStart();