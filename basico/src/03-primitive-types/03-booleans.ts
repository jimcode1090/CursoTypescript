(() => {

    /**
      * ! BOOLEANOS: boolean
      * ? Es el tipo mas simple
      * ? Solo puede tener dos valores: true o false
      */

    let isActive = true;
    let hasPermission = false;
    console.log(isActive, hasPermission);

    /**
    * ? Buenas practicas (Clean Code):
    * 
    * ? Nombra tus boolean como preguntas, que respondan si o no.
    * ? Usa prefijos como is, has, can, should
    */

    // * Mal (Nombres ambiguos): ❌
    let status = true;   // ¿"true" es "activo" o "completado"?
    let login = false;   // ¿El formulario de login?
    let permission = true; // ¿El objeto permiso o el booleano?
    // * Bien (Nombres claros y precisos): ✅
    let isLoggedIn = false;
    let canExecute = false;
    let shouldRedirect = true;
    const canEdit: boolean = true;


    /**
     * ? Usar afimaciones positivas.
     */
    // Confuso - doble negativo
    const isNotValid: boolean = false;
    if (!isNotValid) { /* difícil de leer */ }

    // Claro - afirmación positiva
    const isValid: boolean = true;
    if (isValid) { /* fácil de leer */ }


    /**
     * ? Usa adjetivos, no acciones
     */
    //Parece una acción
    const sendEmail: boolean = true;
    const updateUser: boolean = false;

    //Describe un estado
    const emailIsSent: boolean = true;
    const userIsUpdated: boolean = false;


    /**
     * ? Tiempo presente
     */
    // Tiempo pasado innecesario
    const hasBeenSubscribed: boolean = true;
    const wasDeleted: boolean = false;

    // Tiempo presente
    const isSubscribed: boolean = true;
    const isDeleted: boolean = false;


    /**
     * ? Evita contexto redundante
     */

    // Redundante
    interface User {
        userIsActive: boolean;
        userHasAccess: boolean;
    }
    // Limpio
    interface User {
        isActive: boolean;
        hasAccess: boolean;
    }


    /**
     * ? Inicialización explícita
     */
    // Correcto
    let isLoading: boolean = false;
    let hasError: boolean = false;

    // Evita valores indefinidos
    // let isLoading: boolean;


    /**
  * ! OJO: Error de principante: boolean vs Boolean
  * ! Nunca usar el tipo Boolean.
  * ! Usar siempre boolean.
  */
    // ✅ Correcto
    //const isActive: boolean = true;

    // ❌ Incorrecto
    //const isActive: Boolean = true;



})()