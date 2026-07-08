// =========================
// Galería de fotos
// =========================
const fotos = [
    "fotos/foto 1.jpg",
    "fotos/foto 2.jpg",
    "fotos/foto 3.jpg"
];

let indiceFoto = 0;

// =========================
// Fecha en la que comenzaron
// =========================
const fechaInicio = new Date("2026-04-15");

// =========================
// Carta
// =========================
const carta = `
Mi amor ❤️,

No soy la mejor persona escribiendo cartas, pero quiero intentarlo porque tú mereces cada palabra que salga de mi corazón.

Desde que llegaste a mi vida, todo comenzó a tener mucho más sentido. Nunca imaginé que una persona pudiera hacerme sentir tan feliz simplemente con existir. Tu sonrisa, tu forma de hablar, tus abrazos, tus ocurrencias y hasta esos pequeños detalles que tal vez tú no notas, hacen que cada día me enamore más de ti.

Quiero que sepas que eres una de las personas más importantes de mi vida. Gracias por acompañarme en los momentos buenos y también en los difíciles. Gracias por tener paciencia conmigo cuando no sé expresar todo lo que siento. A veces no encuentro las palabras correctas o no demuestro todo el amor que llevo dentro, pero quiero que nunca dudes de una cosa: te amo con todo mi corazón.

Eres mi lugar seguro, mi paz, mi tranquilidad y también la razón por la que sonrío tantas veces al día. Pensar en ti me motiva a querer ser una mejor persona, alguien que pueda hacerte sentir orgullosa y que pueda darte todo el amor que mereces.

No prometo que nuestra historia será perfecta, porque sé que ninguna relación lo es. Habrá días difíciles, diferencias y momentos complicados, pero sí te prometo que siempre voy a luchar por nosotros. Quiero que seamos un equipo, que aprendamos juntos, que crezcamos juntos y que nunca dejemos de elegirnos.

Gracias por cada recuerdo que hemos creado, por cada risa, por cada llamada, por cada mensaje y por cada instante que hemos compartido. Todos esos momentos son un tesoro para mí y siempre los voy a guardar en mi corazón.

Quiero seguir creando muchísimos recuerdos contigo. Quiero vivir más aventuras, reír hasta que nos duela el estómago, abrazarte cuando tengas un mal día, celebrar tus logros y estar contigo en cada etapa de tu vida.

Espero que cuando leas esto recuerdes cuánto significas para mí. Tal vez no sea perfecto escribiendo, pero cada palabra fue escrita con todo el amor que siento por ti.

Gracias por existir.
Gracias por llegar a mi vida.
Gracias por hacerme tan feliz.

Y recuerda siempre que, sin importar lo que pase, mi corazón siempre tendrá un lugar que solo te pertenece a ti.

Te amo muchísimo, hoy, mañana y siempre. ❤️
`;


// =========================
// Elementos del HTML
// =========================
const textoCarta = document.getElementById("typed");
const botonInicio = document.getElementById("start");
const botonSiguiente = document.getElementById("next");
const imagen = document.getElementById("photo");
const contador = document.getElementById("counter");
const contenido = document.getElementById("content");

// =========================
// Iniciar carta
// =========================
botonInicio.onclick = () => {

    contenido.classList.remove("hidden");

    let posicion = 0;

    const escribir = setInterval(() => {
        textoCarta.textContent = carta.slice(0, posicion++);
        if (posicion > carta.length) {
            clearInterval(escribir);
        }
    }, 35);

    // Corazones flotando
    setInterval(() => {
        const corazon = document.createElement("div");
        corazon.className = "heart";
        corazon.textContent = "❤️";
        corazon.style.left = Math.random() * 100 + "vw";

        document.body.appendChild(corazon);

        setTimeout(() => {
            corazon.remove();
        }, 5000);

    }, 200);
};

// =========================
// Cambiar fotografía
// =========================
botonSiguiente.onclick = () => {
    indiceFoto = (indiceFoto + 1) % fotos.length;
    imagen.src = fotos[indiceFoto];
};

// =========================
// Contador de días juntos
// =========================
setInterval(() => {
    const dias = Math.floor((Date.now() - fechaInicio) / (1000 * 60 * 60 * 24));
    contador.textContent = `${dias} días juntos ❤️`;
}, 1000);