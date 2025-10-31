(() => {

    /**
     * ! NUMEROS: number
     * ? Representa valores númericos.
     * ? Solo existe un tipo: number.
     * ? No existe int, float o double
     */

    let age = 30;                 // Entero
    let price = 19.95;            // Decimal
    let temperature = -10;        // Negativo
    let infinite = Infinity;      // Infinito
    let notANumber = NaN;         // 'Not aNumber' (Sigue siendo tipo 'number')    

    /**
     * ? Buenas practicas (Clean Code):
     */
    // ? - Para números grandes, usar el separador de miles (-)
    // ? - Son ignorados por el compilador durante la transpilación
    // ? - También funcionan para otras anotaciones numéricas: Hexadecimal, Binario, Decimales, Notación Cientifica.
    // ? - TypeScript no impone reglas estrictas sobre dónde colocar los separadores.
    let budget = 1000000000; // Dificil de leer
    budget = 1_000_000_000; // ¡Mucho mejor!
    console.log(budget);

    const hexColor = 0xBC_61_4E; // Hexadecimal
    console.log(hexColor);

    const binary = 0b100_1101_0010; // Binario
    console.log(binary);

    const priceTotal = 99_999.99; // Decimales
    console.log(priceTotal);

    const scientific = 3.1_4_15e1_2; // Notación Cientifica
    console.log(scientific);

    // ? - No se puede usar separadores:
    //const otherNumber = _123 // Al inicio del número
    //const otherNumber = 123_ // Al final del número
    //const otherNumber = 123__456 // Separadores consecutivos


    /**
    * ! OJO: Error de principante: number vs Number
    * ! Nunca usar el tipo Number.
    * ! Usar siempre number.
    */
    let bad: Number = 100; // MAL ❌
    let good: number = 100; // BIEN ✅
})()