// ============================================================
// LEICHT (Aufgaben 1–10)
// ============================================================

// #region Aufgabe 1: Variablen & Ausgabe – Erstelle eine Funktion "printMyInfos", die deinen Namen und dein Alter in der Console ausgibt (Nutze für Name und Alter Variablen - die innerhalb der Funktion Deklariert werden)
// hier Aufgabe lösen

// #endregion

// #region Aufgabe 1: Lösung
function printMyInfosSOLUTION() {
    const myName = "Anna";
    const myAge = 25;
    console.log("Mein Name ist:", myName); // console.log konkateniert (zusammenfügen) alle mit Komma separierten Argumente zu einem String und gibt diesen in der Console aus
    console.log("Mein Alter ist: " + myAge); // das + konkateniert die beiden Strings zu einem längerem String => String + String wird zu einem längerem String. Console.log gibt diesen in der Console aus
    console.log(`Mein Name ist ${myName} und ich bin ${myAge} Jahre alt`) // ${...} => Template Literals ermöglichen es, JavaScript-Ausdrücke in Strings einzubetten. Funktioniert nur mit Backticks ``
}

console.log("##### SOLTUION AUFGABE1: #####");
printMyInfosSOLUTION()
// #endregion


// #region Aufgabe 2: Datentypen – Erstelle eine Funktion "printTypesOf". Deklariere in der Funktion je eine Variable vom Typ String, Number, Boolean und undefined. Gib deren typeof in der Console aus
// hier Aufgabe lösen

// #endregion

// #region Aufgabe 2: Lösung
function printTypesOfSOLUTION() {
    const myString = "Hallo Welt"; // string
    const myNumber = 42; // number
    const myBoolean = true; // boolean
    let myUndefined; // Da kein Wert zugewiesen ist, ist der Typ aktuell "undefined"

    console.log("Der Typ der Variablen myString ist: ", typeof myString);
    console.log("Der Typ der Variablen myNumber ist: ", typeof myNumber);
    console.log("Der Typ der Variablen myBoolean ist: ", typeof myBoolean);
    console.log("Der Typ der Variablen myUndefined ist: ", typeof myUndefined);
}

console.log("##### SOLTUION AUFGABE2: #####");
printTypesOfSOLUTION()
// #endregion


// #region Aufgabe 3: Arithmetik – Erstelle eine Funktion "calculate". Die Funktion soll drei Parameter haben. Erster Parameter: "a", zweiter Parameter "b" und dritter Parameter "operator". 
// Dem Parameter "operator" soll man eines der folgenden Operationszeichen übergeben: "+", "-", "*", "/" oder "%"
// Den Parametern a und b soll man jeweils eine Number übergeben
// Die Funktion soll entsprechend dem operator eine Rechnung durchführen und das Ergebnis in der Console ausgeben. Beispiel: calculate(1,3,"+") => Ergebnis in der Console ist 4
// Hinweis: Um zu entscheiden, welche Operation ausgeführt werden soll, arbeite mit mehreren if-Abfragen ODER einer switch-Abfrage

// hier Aufgabe lösen

// #endregion

// #region Aufgabe 3: Lösung
function calculateSOLUTION(a, b, operator) {

    //Lösung via if
    if (operator == "+") {
        console.log(`${a} + ${b} =`, a + b);
    } else if (operator == "-") {
        console.log(`${a} - ${b} =`, a - b);
    } else if (operator == "*") {
        console.log(`${a} * ${b} =`, a * b);
    } else if (operator == "/") {
        console.log(`${a} / ${b} =`, a / b);
    } else if (operator == "%") {
        console.log(`${a} % ${b} =`, a % b);
    }

    //Lösung via switch
    switch (operator) {
        case "+":
            console.log(`${a} + ${b} =`, a + b);
            break;
        case "-":
            console.log(`${a} - ${b} =`, a - b);
            break;
        case "*":
            console.log(`${a} * ${b} =`, a * b);
            break;
        case "/":
            console.log(`${a} / ${b} =`, a / b);
            break;
        case "%":
            console.log(`${a} % ${b} =`, a % b);
            break;
        default:
            console.log("Unbekannter Operator: " + operator);
    }


}

console.log("##### SOLTUION AUFGABE3: #####");
calculateSOLUTION(1, 3, "+");
calculateSOLUTION(14, 3, "-");
calculateSOLUTION(10, 3, "*");
calculateSOLUTION(9, 3, "/");
calculateSOLUTION(10, 6, "%");

// #endregion
