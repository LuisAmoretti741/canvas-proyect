// NUMERO TOTALE DI FIOCCHI DI NEVE
const NUM_CONFETTI = 350;

// COLORI POSSIBILI DEI FIOCCHI (RGB)
const COLORS = [
    [255, 255, 255],   // bianco puro
    [245, 245, 245],   // bianco sporco
    [230, 240, 255],   // azzurro chiaro
    [220, 230, 240],   // grigio freddo
    [200, 220, 255]    // blu ghiaccio
];

// COSTANTE: 2 * PI → usata per disegnare cerchi completi
const PI_2 = Math.PI * 2;

// ==================== CANVAS ====================

// recupera il canvas dall'HTML
const canvas = document.getElementById("snow");

// prende il contesto 2D per disegnare
const context = canvas.getContext("2d");

// larghezza e altezza del canvas
let w = 0;
let h = 0;

// ==================== RESIZE CANVAS ====================

// funzione che adatta il canvas alla finestra
function resizeWindow() {
    w = canvas.width = window.innerWidth;   // larghezza schermo
    h = canvas.height = window.innerHeight; // altezza schermo
}

// aggiorna canvas al resize della finestra
window.addEventListener("resize", resizeWindow);

// inizializza il canvas al caricamento pagina
window.onload = () => setTimeout(resizeWindow, 0);

// ==================== FUNZIONI UTILI ====================

// genera un numero casuale tra a e b
function range(a, b) {
    return (b - a) * Math.random() + a;
}

// disegna un cerchio (fiocco di neve)
function drawCircle(x, y, r, style) {
    context.beginPath();          // inizia il disegno
    context.arc(x, y, r, 0, PI_2); // crea il cerchio
    context.fillStyle = style;    // imposta il colore
    context.fill();               // riempie il cerchio
}

// ==================== REQUEST ANIMATION FRAME ====================

// compatibilità cross-browser per animazioni fluide
window.requestAnimationFrame =
    window.requestAnimationFrame ||
    window.webkitRequestAnimationFrame ||
    window.mozRequestAnimationFrame ||
    window.oRequestAnimationFrame ||
    window.msRequestAnimationFrame ||
    function (callback) {
        window.setTimeout(callback, 1000 / 60);
    };

// ==================== CLASSE FIOCCO DI NEVE ====================

class Confetti {

    // viene chiamato quando creiamo un nuovo fiocco
    constructor() {

        // sceglie un colore casuale dall'array COLORS
        this.style = COLORS[Math.floor(range(0, COLORS.length))];

        // crea la stringa rgb base
        this.rgb = `rgba(${this.style[0]},${this.style[1]},${this.style[2]}`;

        // raggio casuale del fiocco
        this.r = Math.floor(range(1, 4));

        // diametro del fiocco
        this.r2 = this.r * 2;

        // inizializza posizione e movimento
        this.replace();
    }

    // inizializza o resetta il fiocco
    replace() {

        // opacità iniziale
        this.opacity = 0;

        // velocità di apparizione/scomparsa
        this.dop = 0.03 * range(1, 4);

        // posizione X casuale
        this.x = range(-this.r2, w - this.r2);

        // posizione Y sopra lo schermo
        this.y = range(-20, h - this.r2);

        // limiti massimi
        this.xmax = w - this.r;
        this.ymax = h - this.r;

        // movimento orizzontale leggero (vento fisso)
        this.vx = range(-0.3, 0.3);

        // velocità di caduta (dipende dalla grandezza)
        this.vy = 0.3 * this.r + range(0.2, 0.8);
    }

    // aggiorna posizione e disegna il fiocco
    draw() {

        // sposta il fiocco
        this.x += this.vx;
        this.y += this.vy;

        // aggiorna l'opacità
        this.opacity += this.dop;

        // se opacità supera 1, inizia a diminuire
        if (this.opacity > 1) {
            this.opacity = 1;
            this.dop *= -1;
        }

        // se il fiocco esce dallo schermo, ricomincia
        if (this.opacity < 0 || this.y > this.ymax) {
            this.replace();
        }

        // se esce lateralmente, rientra dal lato opposto
        if (!(this.x > 0 && this.x < this.xmax)) {
            this.x = (this.x + this.xmax) % this.xmax;
        }

        // disegna il fiocco sul canvas
        drawCircle(
            Math.floor(this.x),                 // posizione X
            Math.floor(this.y),                 // posizione Y
            this.r,                             // raggio
            `${this.rgb},${this.opacity})`      // colore + trasparenza
        );
    }
}

// ==================== CREAZIONE FIOCCHI ====================

// array che conterrà tutti i fiocchi
const confetti = [];

// crea NUM_CONFETTI fiocchi
for (let i = 0; i < NUM_CONFETTI; i++) {
    confetti.push(new Confetti());
}

// ==================== LOOP DI ANIMAZIONE ====================

function step() {

    // richiama se stesso ad ogni frame
    requestAnimationFrame(step);

    // pulisce il canvas
    context.clearRect(0, 0, w, h);

    // disegna tutti i fiocchi
    for (const c of confetti) {
        c.draw();
    }
}

// ==================== AVVIO ====================

// avvia l'animazione
step();
