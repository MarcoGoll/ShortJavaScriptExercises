// ============================================================
// LEICHT (Aufgabe  1–10)
// ============================================================

// #region Aufgabe 1: Variablen & Ausgabe – Gib deinen Namen und dein Alter in der Konsole aus
// hier Aufgabe lösen

// #endregion

// #region Aufgabe 1: Lösung
const name = "Anna";
const alter = 25;
console.log("Name:", name);
console.log("Alter:", alter);
// #endregion


// #region Aufgabe 2: Datentypen – Erstelle je eine Variable vom Typ String, Number, Boolean und undefined. Gib deren typeof aus
// hier Aufgabe lösen

// #endregion

// #region Aufgabe 2: Lösung
const text = "Hallo";
const zahl = 42;
const wahrheit = true;
let nichts;

console.log(typeof text);    // "string"
console.log(typeof zahl);    // "number"
console.log(typeof wahrheit); // "boolean"
console.log(typeof nichts);  // "undefined"
// #endregion


// #region Aufgabe 3: Arithmetik – Schreibe einen Taschenrechner der zwei Zahlen addiert, subtrahiert, multipliziert und dividiert
// hier Aufgabe lösen

// #endregion

// #region Aufgabe 3: Lösung
const a = 10;
const b = 3;

console.log("Addition:", a + b);       // 13
console.log("Subtraktion:", a - b);    // 7
console.log("Multiplikation:", a * b); // 30
console.log("Division:", a / b);       // 3.333...
console.log("Modulo:", a % b);         // 1
// #endregion


// #region Aufgabe 4: String-Methoden – Nimm den String "  Hallo Welt!  " und gib ihn ohne Leerzeichen, in Großbuchstaben und die Länge aus
// hier Aufgabe lösen

// #endregion

// #region Aufgabe 4: Lösung
const rohText = "  Hallo Welt!  ";
const bereinigt = rohText.trim();

console.log(bereinigt);              // "Hallo Welt!"
console.log(bereinigt.toUpperCase()); // "HALLO WELT!"
console.log(bereinigt.length);       // 11
// #endregion


// #region Aufgabe 5: If/Else – Schreibe eine Funktion, die prüft ob eine Zahl positiv, negativ oder null ist
// hier Aufgabe lösen

// #endregion

// #region Aufgabe 5: Lösung
function vorzeichenPrüfen(zahl) {
    if (zahl > 0) {
        return "positiv";
    } else if (zahl < 0) {
        return "negativ";
    } else {
        return "null";
    }
}

console.log(vorzeichenPrüfen(5));   // "positiv"
console.log(vorzeichenPrüfen(-3));  // "negativ"
console.log(vorzeichenPrüfen(0));   // "null"
// #endregion


// #region Aufgabe 6: Arrays – Erstelle ein Array mit 5 Früchten. Füge eine hinzu, entferne die erste und gib die Länge aus
// hier Aufgabe lösen

// #endregion

// #region Aufgabe 6: Lösung
const früchte = ["Apfel", "Banane", "Kirsche", "Mango", "Orange"];
früchte.push("Traube");       // hinzufügen
früchte.shift();              // erste entfernen (Apfel)

console.log(früchte);        // ["Banane", "Kirsche", "Mango", "Orange", "Traube"]
console.log(früchte.length); // 5
// #endregion


// #region Aufgabe 7: Schleifen – Gib alle geraden Zahlen von 1 bis 20 mit einer for-Schleife aus
// hier Aufgabe lösen

// #endregion

// #region Aufgabe 7: Lösung
for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}
// Ausgabe: 2, 4, 6, 8, 10, 12, 14, 16, 18, 20
// #endregion


// #region Aufgabe 8: Objekte – Erstelle ein Objekt "person" mit Name, Alter und Stadt. Gib alle Eigenschaften mit einer for...in-Schleife aus
// hier Aufgabe lösen

// #endregion

// #region Aufgabe 8: Lösung
const person = {
    name: "Max",
    alter: 30,
    stadt: "Berlin"
};

for (const eigenschaft in person) {
    console.log(`${eigenschaft}: ${person[eigenschaft]}`);
}
// name: Max
// alter: 30
// stadt: Berlin
// #endregion


// #region Aufgabe 9: Funktionen – Schreibe eine Funktion, die prüft ob eine Zahl durch 3, durch 5 oder durch beide teilbar ist (FizzBuzz für eine Zahl)
// hier Aufgabe lösen

// #endregion

// #region Aufgabe 9: Lösung
function fizzBuzz(zahl) {
    if (zahl % 15 === 0) return "FizzBuzz";
    if (zahl % 3 === 0) return "Fizz";
    if (zahl % 5 === 0) return "Buzz";
    return zahl;
}

console.log(fizzBuzz(9));   // "Fizz"
console.log(fizzBuzz(10));  // "Buzz"
console.log(fizzBuzz(15));  // "FizzBuzz"
console.log(fizzBuzz(7));   // 7
// #endregion


// #region Aufgabe 10: Template Literals – Erstelle eine Funktion, die einen Steckbrief als formatierten String zurückgibt (Name, Alter, Beruf)
// hier Aufgabe lösen

// #endregion

// #region Aufgabe 10: Lösung
function steckbrief(name, alter, beruf) {
    return `
🧑 Steckbrief
--------------
Name:  ${name}
Alter: ${alter} Jahre
Beruf: ${beruf}
  `.trim();
}

console.log(steckbrief("Lisa", 28, "Entwicklerin"));
// #endregion


// ============================================================
// 🟡 MITTEL (Aufgabe  11–20)
// ============================================================

// #region Aufgabe 11: Array-Methoden – Filtere aus einem Zahlen-Array alle Zahlen größer als 10 heraus und verdopple sie mit map()
// hier Aufgabe lösen

// #endregion

// #region Aufgabe 11: Lösung
const zahlen = [3, 7, 11, 15, 2, 20, 8, 13];

const ergebnis = zahlen
    .filter(z => z > 10)
    .map(z => z * 2);

console.log(ergebnis); // [22, 30, 40, 26]
// #endregion


// #region Aufgabe 12: reduce() – Berechne die Summe und das Produkt aller Zahlen in einem Array mit reduce()
// hier Aufgabe lösen

// #endregion

// #region Aufgabe 12: Lösung
const nums = [1, 2, 3, 4, 5];

const summe = nums.reduce((acc, cur) => acc + cur, 0);
const produkt = nums.reduce((acc, cur) => acc * cur, 1);

console.log("Summe:", summe);     // 15
console.log("Produkt:", produkt); // 120
// #endregion


// #region Aufgabe 13: Destructuring – Destrukturiere ein Objekt und ein Array und gib die Werte aus
// hier Aufgabe lösen

// #endregion

// #region Aufgabe 13: Lösung
// Objekt-Destructuring
const { name: vorname, alter: age, stadt = "Unbekannt" } = { name: "Tom", alter: 22 };
console.log(vorname, age, stadt); // Tom 22 Unbekannt

// Array-Destructuring
const [erst, zweit, ...rest] = [10, 20, 30, 40, 50];
console.log(erst, zweit, rest); // 10 20 [30, 40, 50]
// #endregion


// #region Aufgabe 14: Spread & Rest – Merge zwei Arrays und zwei Objekte mit dem Spread-Operator
// hier Aufgabe lösen

// #endregion

// #region Aufgabe 14: Lösung
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const merged = [...arr1, ...arr2];
console.log(merged); // [1, 2, 3, 4, 5, 6]

const obj1 = { a: 1, b: 2 };
const obj2 = { b: 99, c: 3 };
const mergedObj = { ...obj1, ...obj2 }; // obj2 überschreibt b
console.log(mergedObj); // { a: 1, b: 99, c: 3 }
// #endregion


// #region Aufgabe 15: Arrow Functions & Closures – Erstelle eine Funktion makeCounter(), die einen Zähler zurückgibt der bei jedem Aufruf hochzählt
// hier Aufgabe lösen

// #endregion

// #region Aufgabe 15: Lösung
function makeCounter(start = 0) {
    let count = start;
    return () => {
        count++;
        return count;
    };
}

const counter = makeCounter();
console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3

const counter2 = makeCounter(10);
console.log(counter2()); // 11
// #endregion


// #region Aufgabe 16: Callbacks – Schreibe eine eigene forEach-Funktion, die ein Array und eine Callback-Funktion entgegennimmt
// hier Aufgabe lösen

// #endregion

// #region Aufgabe 16: Lösung
function meineForEach(arr, callback) {
    for (let i = 0; i < arr.length; i++) {
        callback(arr[i], i, arr);
    }
}

meineForEach(["a", "b", "c"], (element, index) => {
    console.log(`Index ${index}: ${element}`);
});
// Index 0: a
// Index 1: b
// Index 2: c
// #endregion


// #region Aufgabe 17: Promises – Erstelle eine Funktion, die nach 1 Sekunde entweder einen Wert auflöst oder einen Fehler wirft (simuliere Münzwurf)
// hier Aufgabe lösen

// #endregion

// #region Aufgabe 17: Lösung
function münzwurf() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const ergebnis = Math.random() > 0.5 ? "Kopf" : "Zahl";
            if (ergebnis === "Kopf") {
                resolve("🎉 Kopf – du gewinnst!");
            } else {
                reject("💀 Zahl – du verlierst!");
            }
        }, 1000);
    });
}

münzwurf()
    .then(msg => console.log(msg))
    .catch(err => console.log(err));
// #endregion


// #region Aufgabe 18: Async/Await – Hole Nutzerdaten von einer API (https://jsonplaceholder.typicode.com/users/1) mit fetch und async/await
// hier Aufgabe lösen

// #endregion

// #region Aufgabe 18: Lösung
async function nutzerHolen(id) {
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
        if (!response.ok) throw new Error(`HTTP-Fehler: ${response.status}`);
        const nutzer = await response.json();
        console.log(`Name: ${nutzer.name}, Email: ${nutzer.email}`);
        return nutzer;
    } catch (fehler) {
        console.error("Fehler:", fehler.message);
    }
}

nutzerHolen(1);
// #endregion


// #region Aufgabe 19: Klassen – Erstelle eine Klasse "Tier" mit Name und Geräusch. Erstelle eine Unterklasse "Hund" mit einer apportieren()-Methode
// hier Aufgabe lösen

// #endregion

// #region Aufgabe 19: Lösung
class Tier {
    constructor(name, geräusch) {
        this.name = name;
        this.geräusch = geräusch;
    }

    sprechen() {
        return `${this.name} sagt: ${this.geräusch}!`;
    }
}

class Hund extends Tier {
    constructor(name) {
        super(name, "Wuff");
        this.gegenstände = [];
    }

    apportieren(gegenstand) {
        this.gegenstände.push(gegenstand);
        return `${this.name} hat ${gegenstand} apportiert! 🎾`;
    }
}

const bello = new Hund("Bello");
console.log(bello.sprechen());          // Bello sagt: Wuff!
console.log(bello.apportieren("Ball")); // Bello hat Ball apportiert! 🎾
// #endregion


// #region Aufgabe 20: Fehlerbehandlung – Schreibe eine Funktion, die JSON parst und bei ungültigem JSON einen eigenen Fehler mit try/catch wirft
// hier Aufgabe lösen

// #endregion

// #region Aufgabe 20: Lösung
class JSONFehler extends Error {
    constructor(eingabe) {
        super(`Ungültiges JSON: "${eingabe}"`);
        this.name = "JSONFehler";
    }
}

function sicheresParsen(jsonString) {
    try {
        return JSON.parse(jsonString);
    } catch {
        throw new JSONFehler(jsonString);
    }
}

try {
    console.log(sicheresParsen('{"name":"Max"}')); // { name: 'Max' }
    console.log(sicheresParsen("kein json!!!"));   // wirft Fehler
} catch (e) {
    console.error(`${e.name}: ${e.message}`);
}
// #endregion


// ============================================================
// 🔴 SCHWER (Aufgabe  21–30)
// ============================================================

// #region Aufgabe 21: Rekursion – Implementiere eine rekursive Funktion zur Berechnung der Fibonacci-Folge mit Memoization
// hier Aufgabe lösen

// #endregion

// #region Aufgabe 21: Lösung
function fibonacci(n, memo = {}) {
    if (n in memo) return memo[n];
    if (n <= 1) return n;

    memo[n] = fibonacci(n - 1, memo) + fibonacci(n - 2, memo);
    return memo[n];
}

console.log(fibonacci(10)); // 55
console.log(fibonacci(40)); // 102334155 (sehr schnell durch Memoization)

// Zum Vergleich: ohne Memoization wäre fibonacci(40) extrem langsam
// #endregion


// #region Aufgabe 22: Generatoren – Erstelle einen Generator, der unendlich viele Primzahlen generiert. Hole die ersten 10 heraus
// hier Aufgabe lösen

// #endregion

// #region Aufgabe 22: Lösung
function istPrimzahl(n) {
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}

function* primzahlGenerator() {
    let n = 2;
    while (true) {
        if (istPrimzahl(n)) yield n;
        n++;
    }
}

const gen = primzahlGenerator();
const erstePrimzahlen = Array.from({ length: 10 }, () => gen.next().value);
console.log(erstePrimzahlen); // [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
// #endregion


// #region Aufgabe 23: Symbol & Iterator – Erstelle ein eigenes iterierbares Objekt (Bereich von Zahlen), das mit for...of verwendbar ist
// hier Aufgabe lösen

// #endregion

// #region Aufgabe 23: Lösung
function bereich(start, ende, schritt = 1) {
    return {
        [Symbol.iterator]() {
            let aktuell = start;
            return {
                next() {
                    if (aktuell <= ende) {
                        const value = aktuell;
                        aktuell += schritt;
                        return { value, done: false };
                    }
                    return { value: undefined, done: true };
                }
            };
        }
    };
}

for (const zahl of bereich(0, 10, 2)) {
    process.stdout.write(zahl + " "); // 0 2 4 6 8 10
}
console.log();
console.log([...bereich(1, 5)]); // [1, 2, 3, 4, 5]
// #endregion


// #region Aufgabe 24: Proxy – Erstelle einen Proxy für ein Objekt, der verhindert dass negative Zahlen gesetzt werden und Zugriffe auf nicht existierende Eigenschaften loggt
// hier Aufgabe lösen

// #endregion

// #region Aufgabe 24: Lösung
const handler = {
    set(ziel, eigenschaft, wert) {
        if (typeof wert === "number" && wert < 0) {
            throw new RangeError(`❌ Negative Zahl nicht erlaubt: ${wert}`);
        }
        ziel[eigenschaft] = wert;
        return true;
    },
    get(ziel, eigenschaft) {
        if (!(eigenschaft in ziel)) {
            console.warn(`⚠️ Eigenschaft "${eigenschaft}" existiert nicht`);
            return undefined;
        }
        return ziel[eigenschaft];
    }
};

const stats = new Proxy({}, handler);

stats.punkte = 100;
console.log(stats.punkte);   // 100
console.log(stats.leben);    // ⚠️ Warnung

try {
    stats.punkte = -5; // wirft RangeError
} catch (e) {
    console.error(e.message);
}
// #endregion


// #region Aufgabe 25: Currying – Implementiere eine curry()-Funktion, die jede beliebige Funktion in gecurryte Form umwandelt
// hier Aufgabe lösen

// #endregion

// #region Aufgabe 25: Lösung
function curry(fn) {
    return function gecurryt(...args) {
        if (args.length >= fn.length) {
            return fn(...args);
        }
        return function (...weitereArgs) {
            return gecurryt(...args, ...weitereArgs);
        };
    };
}

const addiere = curry((a, b, c) => a + b + c);

console.log(addiere(1)(2)(3));   // 6
console.log(addiere(1, 2)(3));   // 6
console.log(addiere(1)(2, 3));   // 6
console.log(addiere(1, 2, 3));   // 6

const addiere5 = addiere(5);
const addiere5und3 = addiere5(3);
console.log(addiere5und3(2));    // 10
// #endregion


// #region Aufgabe 26: WeakMap & Privatheit – Simuliere private Klasseneigenschaften mit WeakMap
// hier Aufgabe lösen

// #endregion

// #region Aufgabe 26: Lösung
const privateDaten = new WeakMap();

class BankKonto {
    constructor(inhaber, startGuthaben) {
        privateDaten.set(this, {
            guthaben: startGuthaben,
            transaktionen: []
        });
        this.inhaber = inhaber;
    }

    einzahlen(betrag) {
        const daten = privateDaten.get(this);
        daten.guthaben += betrag;
        daten.transaktionen.push(`+${betrag}€`);
    }

    abheben(betrag) {
        const daten = privateDaten.get(this);
        if (betrag > daten.guthaben) throw new Error("Nicht genug Guthaben!");
        daten.guthaben -= betrag;
        daten.transaktionen.push(`-${betrag}€`);
    }

    get kontostand() {
        return privateDaten.get(this).guthaben;
    }

    get verlauf() {
        return [...privateDaten.get(this).transaktionen];
    }
}

const konto = new BankKonto("Max", 500);
konto.einzahlen(200);
konto.abheben(100);
console.log(konto.kontostand); // 600
console.log(konto.verlauf);    // ['+200€', '-100€']
console.log(konto.guthaben);   // undefined (privat!)
// #endregion


// #region Aufgabe 27: Event-System – Implementiere eine eigene EventEmitter-Klasse (on, off, emit, once)
// hier Aufgabe lösen

// #endregion

// #region Aufgabe 27: Lösung
class EventEmitter {
    constructor() {
        this._events = {};
    }

    on(event, listener) {
        if (!this._events[event]) this._events[event] = [];
        this._events[event].push({ listener, einmalig: false });
        return this;
    }

    once(event, listener) {
        if (!this._events[event]) this._events[event] = [];
        this._events[event].push({ listener, einmalig: true });
        return this;
    }

    off(event, listener) {
        if (!this._events[event]) return this;
        this._events[event] = this._events[event].filter(e => e.listener !== listener);
        return this;
    }

    emit(event, ...args) {
        if (!this._events[event]) return false;
        this._events[event] = this._events[event].filter(({ listener, einmalig }) => {
            listener(...args);
            return !einmalig;
        });
        return true;
    }
}

const ee = new EventEmitter();

const begrüßen = name => console.log(`Hallo, ${name}!`);
ee.on("grüßen", begrüßen);
ee.once("grüßen", name => console.log(`Einmalig: Willkommen, ${name}!`));

ee.emit("grüßen", "Anna"); // Hallo, Anna! | Einmalig: Willkommen, Anna!
ee.emit("grüßen", "Tom");  // Hallo, Tom!   (once ist weg)

ee.off("grüßen", begrüßen);
ee.emit("grüßen", "Lisa"); // nichts passiert
// #endregion


// #region Aufgabe 28: Async-Iterator & for-await-of – Erstelle einen asynchronen Generator, der paginierende API-Daten Seite für Seite abruft
// hier Aufgabe lösen

// #endregion

// #region Aufgabe 28: Lösung
async function* seitenweiseNutzer(maxSeiten = 3) {
    for (let seite = 1; seite <= maxSeiten; seite++) {
        const response = await fetch(
            `https://jsonplaceholder.typicode.com/users?_page=${seite}&_limit=3`
        );
        const nutzer = await response.json();
        if (nutzer.length === 0) return;
        yield nutzer; // gibt eine ganze Seite auf einmal zurück
    }
}

(async () => {
    let seitenNr = 1;
    for await (const seite of seitenweiseNutzer(2)) {
        console.log(`\n--- Seite ${seitenNr++} ---`);
        seite.forEach(n => console.log(`  ${n.id}. ${n.name}`));
    }
})();
// #endregion


// #region Aufgabe 29: Pipe & Compose – Implementiere pipe() und compose() für Funktionskomposition und wende sie auf Datentransformationen an
// hier Aufgabe lösen

// #endregion

// #region Aufgabe 29: Lösung
// pipe: links nach rechts
const pipe = (...fns) => x => fns.reduce((v, f) => f(v), x);

// compose: rechts nach links
const compose = (...fns) => x => fns.reduceRight((v, f) => f(v), x);

// Hilfsfunktionen
const trimmen = s => s.trim();
const großschreiben = s => s.toUpperCase();
const erstesBuchstabeKlein = s => s.charAt(0).toLowerCase() + s.slice(1);
const ausrufzeichen = s => s + "!";
const wörterZählen = s => `${s} (${s.split(" ").length} Wörter)`;

const verarbeiten = pipe(
    trimmen,
    großschreiben,
    ausrufzeichen,
    wörterZählen
);

console.log(verarbeiten("  hallo welt  "));
// "HALLO WELT! (3 Wörter)"

const umgekehrt = compose(
    ausrufzeichen,
    erstesBuchstabeKlein,
    trimmen
);

console.log(umgekehrt("  JAVASCRIPT  "));
// "jAVASCRIPT!"
// #endregion


// #region Aufgabe 30: Observables (von Grund auf) – Implementiere eine einfache Observable-Klasse mit subscribe, map, filter und take – ähnlich wie RxJS
// hier Aufgabe lösen

// #endregion

// #region Aufgabe 30: Lösung
class Observable {
    constructor(subscribeFn) {
        this._subscribeFn = subscribeFn;
    }

    subscribe(beobachter) {
        const normiert = typeof beobachter === "function"
            ? { next: beobachter, error: console.error, complete: () => { } }
            : beobachter;
        return this._subscribeFn(normiert);
    }

    map(transformFn) {
        return new Observable(beobachter => {
            return this.subscribe({
                next: wert => beobachter.next(transformFn(wert)),
                error: beobachter.error,
                complete: beobachter.complete
            });
        });
    }

    filter(predFn) {
        return new Observable(beobachter => {
            return this.subscribe({
                next: wert => { if (predFn(wert)) beobachter.next(wert); },
                error: beobachter.error,
                complete: beobachter.complete
            });
        });
    }

    take(n) {
        return new Observable(beobachter => {
            let count = 0;
            const sub = this.subscribe({
                next: wert => {
                    if (count < n) {
                        beobachter.next(wert);
                        count++;
                        if (count === n) beobachter.complete();
                    }
                },
                error: beobachter.error,
                complete: beobachter.complete
            });
            return sub;
        });
    }

    // Statischer Fabrik-Konstruktor
    static from(werte) {
        return new Observable(beobachter => {
            for (const wert of werte) beobachter.next(wert);
            beobachter.complete();
        });
    }

    static interval(ms) {
        return new Observable(beobachter => {
            let i = 0;
            const id = setInterval(() => beobachter.next(i++), ms);
            return { unsubscribe: () => clearInterval(id) };
        });
    }
}

// --- Anwendung ---
// 1. Aus Array
Observable.from([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
    .filter(x => x % 2 === 0)
    .map(x => x * x)
    .take(3)
    .subscribe({
        next: v => console.log("Wert:", v),      // 4, 16, 36
        complete: () => console.log("Fertig!")
    });

// 2. Intervall (gibt alle 500ms eine Zahl aus, stoppt nach 3)
const sub = Observable.interval(500)
    .map(i => `Tick #${i}`)
    .take(3)
    .subscribe({
        next: v => console.log(v),
        complete: () => console.log("Intervall beendet")
    });
// #endregion