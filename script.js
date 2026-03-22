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

printMyInfosSOLUTION()
// #endregion
