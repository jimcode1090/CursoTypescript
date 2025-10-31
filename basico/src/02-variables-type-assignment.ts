(() => {
    /**
     * ! I.- VARIABLES (let) vs CONSTANTES (const)
     * ------------------------------------------
     * ? Para declarar una variable usamos la palabra reservada (let),
     * ? lo que significa que su valor puede cambiar con el tiempo.
     * 
     * ? Para declar una constante usamos la palabra reservada (const),
     * ? lo que significa que su valor no puede cambiar una vez asigando.
     * ? Es decir es de solo lectura.
     */

    let points: number = 100;
    console.log(points);

    points = 110;
    console.log(points);

    // TypeScript nos protege si intentamos cambiar el TIPO
    // points = '200'; //Error: El tipo 'string' no es asignable al tipo 'number'. 

    const PI: number = 3.14159;
    console.log(PI);

    const NAME_APP = "Sistema de Cursos Online"
    console.log(NAME_APP)

    // ¿Que pasa si intentamos reasignar un valor?
    // PI = 3.14; // Error: No se puede asignar a 'PI' porque es una constante.

    //! Regla de oro: 
    //! - Debemos usar (const) por defecto
    //! - Usar (let) solo cuando sepamos de manera explícita que el valor necesita cambiar o vaya a cambiar mas adelante.
    //! - Nunca usar (var).

    /**
     * ! II.- NOMENCLATURA: Esta es la base del Clean Code (Código Limpio)
     * ? Debemos de escribir código que entienda no solo la computadora, sino tambien otros humanos (includo nosotros).
     * 
     * ? 1.- VARIABLES, FUNCIONES Y MÉTODOS: camelCase
     * ?    - Empieza con minúscula y cada palabra nueva empieza con mayúscula
     * ?    - Variables: let myVariable = ...., const currentUser = ....
     * ?    - Funciones: function calculateTotal () {....}, const submitForm = () => {....}
     * 
     * ? 2.- CLASES, INTERFACES Y ALIAS DE TIPO: PascalCase - UpperCamelCase
     * ?    - Clases: class Car {....}, class FileManager {....}
     * ?    - Interfaces: interface User {....}, interface ProductOptions {....}
     * ?    - Tipos: type Color = "red" | "green";
     * 
     * ? 3.- CONSTANTES "MAGICAS" O VALORES FIJOS Y GLOBALES: UPPER_SNAKE_CASE
     * ?    - Valores constantes universales de nuestra applicación (claves de API, valores de configuracion, etc).
     * ?    - Constantes: const API_KEY = "123ABC"; const MAX_ATTEMPTS = 5;
     * 
     * ? 4.- ARCHIVOS: kebab-case
     * ?    - Todo en minúscula, separado de guiones (-)
     * ?    - calculate-total.ts
     * ?    - Excepciones: ReactJS PascalCase.tsx : ButtonSend.tsx
     */


    /**
     * ! III.- ASIGNACION DE TIPOS
     * ? Es el proceso de definir que "tipo" de datos:
     * ? - Puede almacenar una variable.
     * ? - Recibir una función como parámetro
     * ? - Devolver una función
     * 
     * ? - Ejm: ponerle una etiqueta a una caja 📦. 
     * ?   Si la etiqueta dice "Manzanas" 🍎, TypeScript te dará un error si intentas guardar una "Naranja" 🍊.
     */

    // ? 1.- INFERENCIA DE TIPOS (Implicita - Automática): La magia de Typescript
    // ? Significa que typescript es lo suficientemente inteligente para adivinar (inferir)
    // ? el tipo de una variable en base al valor que le ha sido asignado
    // ? Ejm: Pones algo en la caja y TypeScript escribe la etiqueta por ti.

    let typeDocumentIdentity = 'DNI'; // Typescript infiere que typeDocumentIdentity es string.
    console.log(typeDocumentIdentity);

    // ? 2.- ANOTACIÓN DE TIPOS (Explícita - Manual)
    // ? Es cuando nosotros le decimos explícitamente a Typescript que tipo de dato
    // ? debe tener la variable. Escribimos el tipo usando los dos puntos (:)

    let brand: string = 'Adidas';
    console.log(brand);

    // ? 3.- BUENAS PRACTICAS SOBRE ASIGNACIÓN DE TIPOS

    // ? Debemos de hacer esto (Tipado por inferencia)
    // ? Dejar que TypeScript infiera los tipos cuando declaras e inicializas en la misma línea.
    let firstName = 'Samantha'; // Tipo de string
    let age = 18; // Tipo number
    let isActive = true; // Tipo boolean
    // La protección sigue funcionando
    // fistName = 80 // Error: El tipo 'number' no es asignable al tipo 'string'.
    console.log(firstName, age, isActive);


    // ? No debemos de hacer esto (Tipado explícito redundante)
    // let firstName: string = 'Samantha';
    // let age: number = 18;
    // let isActive: boolean = true;

    // ? ¿Cuando no inferir y usar la anotación de tipos?
    // * 1.- Cuando declaramos una variable sin un valor inicial.
    let finalScore: number; // TS no puede adivinar, debemos de decirle el tipo
    finalScore = 100;
    console.log(finalScore);

    // * 2.- En los parametros de una funcion (!Siempre!)
    function sum(a: number, b: number) { // TS no puede saber qué tipo de datos recibirá esta función.
        return a + b;
    }

    /**
     * ! IV.- MODO ESTRICTO ("strict" : true)
     * ? Paquete de reglas de seguridad que activa todas las protecciones más fuertes de TS.
     * ? Nunca desactivar el modo strict.
     */


})()