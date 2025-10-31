(() => {

    /**
     * ! AUSENCIA DE VALOR: null y undefined
     * ? undefined (vacio por defecto) : Significa que una variable ha sido declarada. pero aún no tiene valor.
     * ? null (vacío explícito) : Significa que a una variable se le asignó intencionalmente el valor "nada"
     */

    let userName: string | undefined; // Variable declarada sin valor
    console.log(userName); // Output: undefined

    let userEmail: string | null = null; // Ausencia intencional
    console.log(userEmail); // Output: null

    /**
     * ! BUENAS PRACTICAS
     * 
     * ? Activar strictNullChecks: Ayuda a forzar el manejo explícito de de null y undefined.
     * ? TypeScript no permite asignar null o undefined a menos que lo declares explícitamente en el tipo
     */
    // Error con strictNullChecks
    //let name: string = null; // Error: El tipo 'null' no es asignable a 'string'.

    // Correcto - unión explícita
    let name: string | null = null; // Sé explícito con usando la unión de tipos (|)
    name = 'George';
    name = null;

    /**
     * ? Prefiere undefined sobre null
     * ? Lo recomienda la comunidad como valor predeterminado
     */
    // Recomendado - usa undefined
    type User = {
        name: string;
        email?: string; // Equivalente a: string | undefined
    }


    /**
     * ? Usar el operador (?) 
     * ? Para propiedades opcionales, es igual a añadir (| undefined) al tipo.
     */
    interface Store {
        currentUserId?: string; // Equivalente a: string | undefined
    }
    const store: Store = {}; // Válido sin currentUserId


    /**
     * ? Optional Chaining (?.) - Operador de encadenamiento opcional
     * ? Para acceder a propiedades que pueden no existir.
     */
    interface House {
        sqft: number;
        yard?: {
            sqft: number;
        };
    }

    function printYardSize(house: House) {
        const yardSize = house.yard?.sqft; // No genera error si yard es undefined

        if (yardSize === undefined) {
            console.log('No yard');
        } else {
            console.log(`Yard is ${yardSize} sqft`);
        }
    }

    printYardSize({ sqft: 1 });

    /**
     * ? Operador de coalescencia nula (??)
     * ? - Este operador evalúa valores nullish (null, undefined)
     * ? - Sirve proporcionar valores predeterminados solo cuando el valor sea null o undefined
     * ? - Retorna el primer valor definido
     * ? - Retorna el valor de la derecha si el valor de la izquierda es null o undefined
     */

    const otherUserName: string | null = null;
    const displayName = otherUserName ?? 'Guest';
    console.log(displayName); // Output: 'Guest'

    const userAge: number | undefined = undefined;
    const age = userAge ?? 18;
    console.log(age); // Output: 18

    const otherName = "";
    const otherDisplayName = otherName ?? "Anonymous";
    console.log(otherDisplayName); // Output: "" (string vacío NO es null/undefined)

    const isEnabled = false;
    const enabled = isEnabled ?? true;
    console.log(enabled); // Output: false (false NO es null/undefined)

    const score = NaN;
    const finalScore = score ?? 100;
    console.log(finalScore); // Output: NaN (NaN NO es null/undefined)

    /**
     * ? Diferencia con el operador ||
     * ? - Este operador evalúa valores falsy
     * ? - falsy: aquellos que JS considera como "falsos" en contextos booleanos
     * ? - Estos valores son: false, 0, -0, ""(string vacío), null, undefined, NaN
     * ? - Retorna el primero valor "verdadero", si el valor de la izquiera es falsy, retorna el valor de la derecha.
     */

    const count = 0;
    const result1 = count || 10;
    console.log(result1); // Output: retorna 10  porque 0 es falsy

    const firstName = '';
    const displayFirstName = firstName || "Anónimo"
    console.log(displayFirstName); // Output: retorna "Anónimo" poque '' es falsy

    const isActive = false;
    const active = isActive || true;
    console.log(active); // Output: retorna true porque false es falsy

    const otherScore = NaN;
    const finalOtherScore = score || 100;
    console.log(finalOtherScore); // Output: retorna 100 porque NaN es falsy


    //? Comparación directa
    // Caso 1: valor es 0
    const value1 = 0;
    console.log(value1 || 100);  // Output: 100 (0 es falsy)
    console.log(value1 ?? 100);  // Output: 0 (0 no es null/undefined)

    // Caso 2: valor es ""
    const value2 = "";
    console.log(value2 || "default");  // Output: "default" ("" es falsy)
    console.log(value2 ?? "default");  // Output: "" ("" no es null/undefined)

    // Caso 3: valor es false
    const value3 = false;
    console.log(value3 || true);  // Output: true (false es falsy)
    console.log(value3 ?? true);  // Output: false (false no es null/undefined)

    // Caso 4: valor es null
    const value4 = null;
    console.log(value4 || "default");  // Output: "default" (null es falsy)
    console.log(value4 ?? "default");  // Output: "default" (null ES nullish)

    // Caso 5: valor es undefined
    const value5 = undefined;
    console.log(value5 || "default");  // Output: "default" (undefined es falsy)
    console.log(value5 ?? "default");  // Output: "default" (undefined ES nullish)

    //? Casos de uso práctico:

    //? Usa ?? cuando valores como 0, "", o false sean válidos
    // Correcto con ?? para números
    interface Product {
        price: number | null;
        discount: number | undefined;
    }

    const product: Product = {
        price: 0,      // Precio de 0 es válido (gratis)
        discount: undefined
    };

    const finalPrice = product.price ?? 100;
    console.log(finalPrice) // Output: 0 (correcto)
    const appliedDiscount = product.discount ?? 0;
    console.log(appliedDiscount) // Output: 0 (correcto)

    // Incorrecto con ||
    const wrongPrice = product.price || 100;
    console.log(wrongPrice) // Output: 100 (incorrecto, 0 es válido)

    //? Usa || cuando quieras reemplazar cualquier valor falsy
    // Correcto con || para validar strings no vacíos
    function greetUser(name: string | null | undefined) {
        const displayName = name || "Guest";
        return `Hello, ${displayName}`;
    }

    console.log(greetUser(""))  // Output: "Hello, Guest"       
    console.log(greetUser(null)); // Output: "Hello, Guest"
    console.log(greetUser(undefined)); // Output: "Hello, Guest"

    // Si usaras ??, "" no se reemplazaría
    function greetUserWrong(name: string | null | undefined) {
        const displayName = name ?? "Guest";
        return `Hello, ${displayName}`;
    }

    console.log(greetUserWrong("")); // Output: "Hello, "



    /**
     * ! OJO: 
     * ! Prefiere ?? en la mayoría de casos porque es más preciso y previene bugs cuando valores como 0, "", o false son válidos para tu lógica​.
     * ! Solo usa || cuando específicamente necesites rechazar todos los valores falsy​.
     */



})()