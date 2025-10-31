(() => {

    /**
     * ! Arrays: string[] vs. Array<string>
     * ? Son estructuras de datos que permiten almacenar múltiples valores del mismo (o tipos compatibles) tipo en una sola variable.
     * ? Se definen de dos formas:
     * ? - Con un nombre seguido de [] (let myArray: string[])
     * ? - Usando el tipo genérico Array<tipo> (let myArray: Array<string>)
     */

    // ! En JavaScript, los arrays son un "todo vale". Son una bolsa mixta donde puedes meter lo que quieras.
    // JavaScript (Peligroso)
    let mixedBag = [1, "hello", true, { name: "David" }];

    // ¿Qué pasa si intentas hacer esto?
    // mixedBag[0].toUpperCase(); // ¡CRASH! .toUpperCase() no existe en 'number'
    // ! El propósito de TypeScript es darnos un "array tipado", una lista donde solo podemos meter un tipo de dato.

    // Sintaxis con corchetes (Array syntax) 
    // Se lee como "un array de strings".
    let names: string[] = ['John', 'Jane', 'Bob'];
    let numbers: number[] = [1, 2, 3, 4, 5];
    let isReady: boolean[] = [true, false, true]
    console.log(names);
    console.log(numbers);

    // Sintaxis genérica (Generic syntax)
    // Se lee como "un objeto Array de tipo string".
    let otherNames: Array<string> = ['John', 'Jane', 'Bob'];
    let otherNumbers: Array<number> = [1, 2, 3, 4, 5];
    let isOtherReady: Array<boolean> = [true, false, true]
    console.log(otherNames);
    console.log(otherNumbers);
    console.log(isOtherReady);


    // Beneficios
    // 1. Autocompletado Correcto
    names[0].toUpperCase();
    otherNames[1].toLowerCase();
    // 2. Prevención de Errores al Añadir
    names.push("Juan");
    otherNames.push('Juan');
    // names.push(100); // ¡Error! El argumento de tipo 'number' no es asignable al parámetro de tipo 'string'.
    // 3. Prevención de Errores al Asignar
    // names[0] = true; // Error: El tipo 'boolean' no es asignable al tipo 'string'.

    /**
     * ! Buenas Prácticas (Clean Code)
     */

    // ? La comunidad recomienda usar [], mas conciso y legible
    // Más limpio
    let users: string[] = ['Alice', 'Bob'];
    let scores: number[] = [10, 20, 30];
    // Arrays multidimensionales
    let matrix: number[][] = [
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, 9]
    ];
    console.log(users);
    console.log(scores);
    console.log(matrix);

    // Más verboso, dificil de leer
    let otherUsers: Array<string> = ['Alice', 'Bob'];
    let otherScores: Array<number> = [10, 20, 30];
    let otherMatrix: Array<Array<number>> = [
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, 9]
    ];
    console.log(otherUsers);
    console.log(otherScores);
    console.log(otherMatrix);

    //? Nomenclatura (Nombres)
    //? - Usa siempre plurales para el nombre de las variables de array
    let person: string[] = ["David", "Ana"]; // Mal! ¿person es un array o string?
    let persons: string[] = ["David", "Ana"]; // Bien! lista de personas.


    //? ¿Cuando usar el tipo genérico?
    //? - Necesites extender la clase Array
    class StringList extends Array<string> {
        getUpperCase(): string[] {
            return this.map(item => item.toUpperCase());
        }
    }
    class User { }
    class CustomList extends Array<User> { }
    // No puedes hacer esto:
    // class StringList extends string[] { }
    // class OtherStringList extends User[] {}

    //? - Trabajes con tipos complejos donde la sintaxis genérica sea más clara
    class Admin { }
    type UserOrAdmin = Array<User | Admin>;

    //? - Quieras mantener consistencia con otras estructuras genéricas en tu código
    // Todas usan sintaxis genérica
    const otheUsers: Array<User> = [];
    //const promisedUsers: Promise<Array<User>> = fetchUsers();
    const userMap: Map<string, User> = new Map();
    const userSet: Set<User> = new Set();

    /**
     * ! El Problema del Array Vacío
     */
    // ? Mal (Peligroso):
    let points = []; // ¿De qué tipo es este array? TS no sabe. Lo infiere como: any[] (un array de "cualquier cosa")

    points.push(100);     // OK
    points.push("hello"); // OK... No aparece ningun error pero tenemos ¡ERROR DE LÓGICA!

    // ? Bien (Seguro y Explícito)
    let otherPoints: number[] = []; // Le decimos a TS: "Voy a tener un array vacío, PERO será de números"
    otherPoints.push(100);     // OK
    // otherPoints.push("hello"); // ¡Error! Argument of type 'string' is not assignable to parameter of type 'number'.

    /**
     * ! Arrays de solo lectura
     * ? - Es un array al que se le han quitado los métodos que lo modifican como push, pop, splice, etc.
     * ? - Solo se puede leer sus datos e iterarlos
     * ? - Existen dos formas de declarar arrays inmutables
     */

    let brands: readonly string[] = ["Adidas", "Nike"] // Sintaxis con readonly
    let countries: ReadonlyArray<string> = ["Perú", "Argentina"] // Sintaxos genérica
    console.log(brands);
    console.log(countries);

    // brands.push("Puma"); // Error: Property 'push' does not exist
    // countries.push("Brasil"); // Error: Property 'push' does not exist

    // ? El Problema (Sin readonly)
    function printAndModify(numbers: number[]) {
        console.log(`El primer número es: ${numbers[0]}`);
        numbers.push(100); // ¡Esta función está modificando el array original! (Un efecto secundario)
    }
    let myNumbers = [1, 2, 3];
    console.log(`Original: ${myNumbers}`); // -> Original: [1, 2, 3]
    printAndModify(myNumbers);
    console.log(`Después: ${myNumbers}`); // -> Después: [1, 2, 3, 100]

    // ? La Solución (Con readonly o ReadonlyArray)
    // Usamos 'readonly' para GARANTIZAR que la función solo "lee"
    function printSafely(numbers: readonly number[]) {
        console.log(`El primer número es: ${numbers[0]}`);
        // numbers.push(100); // Error: La propiedad 'push' no existe en el tipo 'readonly number[]'.
        // numbers[0] = 10; // Error: El índice de tipo 'readonly number[]' solo es de lectura.
    }
    let otherMyNumbers = [1, 2, 3];
    console.log(`Original: ${otherMyNumbers}`); // -> Original: [1, 2, 3]
    printSafely(otherMyNumbers);
    console.log(`Después: ${otherMyNumbers}`); // -> Después: [1, 2, 3] ¡Perfecto!

    // ? ¿Que si podemos hacer con estos arrays, aparte de usarlos como solo lectura?
    // ? - Leer el tamaño del array
    console.log(otherMyNumbers.length);
    // ? - Usar métodos que devuelven un nuevo array (.map, .filter)
    let myNum = otherMyNumbers.map((num) => {
        if (num != 1) return 'Hola';
        return num;
    })
    console.log(myNum);

    let myNum2 = otherMyNumbers.filter((num) => {
        return num == 1;
    })
    console.log(myNum2);

    /**
     * ! let, const vs. readonly (Confusión Común)
     * ! Esto es muy importante
     * ! const: Previene que la variable sea reasignada
     * ! readonly - ReadonlyArray: Previene que el contenido del array sea modificado
     */

    // ! Ejemplo con let
    let otherBrands: readonly string[] = ["Adidas", "Nike"]
    let otherCountries: ReadonlyArray<string> = ["Perú", "Argentina"]
    otherBrands = ["Puma", "DC Shoes"];
    otherCountries = ["Brasil", "Colombia"]
    console.log(otherBrands);
    console.log(otherCountries);
    // * No sigue siendo mutable pero si reasignable ¿Porque?
    // * readonly - ReadonlyArray: solo protege el CONTENIDO del array
    // * let: Permite que la VARIABLE sea reasignada

    // ! Ejemplo con const
    const users2 = ["David", "Ana"];
    users2.push("Maria");
    console.log(users2);
    // users2 = ["Juan"]; // Error: No se puede asignar a 'users2' porque es una constante.
    // * Sigue siendo mutable, const NO previene esto
    // * No es posible reasingar la variable, const previene esto
    

    // ! Ejemplo con readonly (La verdadera inmutabilidad)
    // ! Para tener la máxima seguridad, usar ambos.
    const users3: readonly string[] = ["David", "Ana"];
    // users3.push("Maria"); // Error: La propiedad 'push' no existe en 'readonly string[]'
    // users3 = ["Juan"]; // Error: No se puede asignar a 'users3' porque es una constante
    // * 'const': No puedo reasignar la variable 'users3'
    // * 'readonly': No puedo mutar el contenido del array


})()