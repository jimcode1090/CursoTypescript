(() => {
    /**
     * ! Cadenas de Texto: string
     * ! ------------------------
     * 
     * ? Representa valores de texto
     * ? Sintaxis: Existen 3 formas de escribir un string
     * ? - Comillas dobles ("...")
     * ? - Comillas simples ('...')
     * ? - Backticks - Template Literals (`...`)
    */

    let s1 = "Hola";
    let s2 = 'Mundo';
    let s3 = `!${s1} ${s2}!`;
    console.log(s3);

    /**
     * ? Buenas prácticas (Clean Code):
     */
    // ? - La comunidad recomienda usar comillas simples ('...')
    let fistName = 'Jimmy'
    //let lastName = 'O'Malley' // No sirve para strings con apostrofes
    //let lastName = 'O\'Malley' // Codigo sucio
    let lastName = "O'Malley"

    // ? - ¿Cuando usar Template Literals?
    // ? - Incrustar una variable (interpolación)-
    // ? - Cuando el string ocupada mas de una línea.

    //! (Concatenación con +): ❌
    let age = 35;
    let greeting = 'Hola, mi nombre es: ' + fistName + ' ' + lastName + ' y tengo ' + age + ' años'; // Dificil de leer, propenso a errores.
    console.log(greeting);

    //* (Concatenación con backticks): ✅
    greeting = `Hola amigos, mi nombre es ${fistName} ${lastName} y tengo ${age} años`; // Limpio, legible y directo
    console.log(greeting);

    let templateHtml = `
    <div>
        <h1>${greeting}</h1>
    </div>
    `
    console.log(templateHtml);

    /**
     * ! OJO: Error de principante: string vs String
     * ! string: Es el tipo primitivo, el que debemos usar, mas eficiente en rendimiento.
     * ! String: Es un objeto especial envolvente de Javascript, mas lento.
     */
    let correctForm: string = 'Hagamos esto'; // Es un tipo primitivo
    let incorrectForm: String = 'No hagamos esto'; // Es un objeto envolvente de Javascript
    // ? TypeScript realiza una conversión automática del literal de string (un tipo primitivo) al tipo String (objeto)
    console.log(correctForm);
    console.log(incorrectForm);

    // ? Sin embargo, la conversión no funciona en sentido inverso
    let a: String = 'test';
    // let b: string = a; // ERROR: Type 'String' is not assignable to type 'string'

    // (Recuerda: ¡Es mejor si dejas que TS lo infiera!)
    let recommended = "La forma recomendada"; // TS infiere 'string' (minúscula)



})()