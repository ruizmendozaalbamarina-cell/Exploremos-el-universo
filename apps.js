
// ========================================
// 🌌 UN RINCÓN DEL UNIVERSO PARA TI
// JAVASCRIPT PRINCIPAL
// ========================================


// ========================================
// DETECTAR PÁGINA
// ========================================

const paginaUniverso =
    document.body.classList.contains("pagina-universo");


// ========================================
// 🌠 PORTADA
// ========================================

if (!paginaUniverso) {

    const estrellas =
        document.getElementById("estrellas");

    const btnComenzar =
        document.getElementById("btnComenzar");

    const aviso =
        document.getElementById("aviso");

    const btnExplorar =
        document.getElementById("btnExplorar");


    // ========================================
    // CREAR ESTRELLAS
    // ========================================

    if (estrellas) {

        for (let i = 0; i < 120; i++) {

            const estrella =
                document.createElement("div");

            estrella.classList.add("estrella");

            estrella.style.left =
                Math.random() * 100 + "%";

            estrella.style.top =
                Math.random() * 100 + "%";

            const tamaño =
                Math.random() * 2.5 + 1;

            estrella.style.width =
                tamaño + "px";

            estrella.style.height =
                tamaño + "px";

            estrella.style.animationDelay =
                Math.random() * 4 + "s";

            estrella.style.animationDuration =
                Math.random() * 3 + 2 + "s";

            estrellas.appendChild(estrella);
        }
    }


    // ========================================
    // ABRIR AVISO
    // ========================================

    if (btnComenzar && aviso) {

        btnComenzar.addEventListener(
            "click",
            function () {

                aviso.classList.add("mostrar");

            }
        );

    }


    // ========================================
    // ENTRAR AL UNIVERSO
    // ========================================

    if (btnExplorar && aviso) {

        btnExplorar.addEventListener(
            "click",
            function () {

                aviso.classList.remove("mostrar");

                setTimeout(
                    function () {

                        window.location.href =
                            "universo.html";

                    },
                    500
                );

            }
        );

    }

}


// ========================================
// 🌌 UNIVERSO
// ========================================

if (paginaUniverso) {


    // ========================================
    // ELEMENTOS PRINCIPALES
    // ========================================

    const fondoEstrellas =
        document.getElementById("estrellas-fondo");

    const particulas =
        document.getElementById("particulas");

    const zonaEstrellas =
        document.getElementById("zona-estrellas");

    const luna =
        document.getElementById("luna-universo");

    const planeta1 =
        document.getElementById("planeta1");

    const planeta2 =
        document.getElementById("planeta2");

    const florRecuerdos =
        document.getElementById("flor-recuerdos");

    const libroRecuerdos =
        document.getElementById("libro-recuerdos");

    const libroCerrado =
        document.getElementById("libro-cerrado");

    const mensajeExploracion =
        document.getElementById("mensaje-exploracion");


    // ========================================
    // CONTADORES
    // ========================================

    const contadorEstrellas =
        document.getElementById("contador-estrellas");

    const contadorPlanetas =
        document.getElementById("contador-planetas");

    const diarioEstrellas =
        document.getElementById("diario-estrellas");

    const diarioPlanetas =
        document.getElementById("diario-planetas");


    // ========================================
    // ESTADOS DEL DIARIO
    // ========================================

    const estadoAcertijo =
        document.getElementById("estado-acertijo");

    const estadoLibro =
        document.getElementById("estado-libro");

    const estadoConstelacion =
        document.getElementById("estado-constelacion");

    const estadoCarta =
        document.getElementById("estado-carta");


    // ========================================
    // MODAL DESCUBRIMIENTO
    // ========================================

    const modalDescubrimiento =
        document.getElementById("modal-descubrimiento");

    const iconoDescubrimiento =
        document.getElementById("icono-descubrimiento");

    const tituloDescubrimiento =
        document.getElementById("titulo-descubrimiento");

    const textoDescubrimiento =
        document.getElementById("texto-descubrimiento");

    const btnContinuar =
        document.getElementById("btnContinuar");


    // ========================================
    // DIARIO
    // ========================================

    const btnDiario =
        document.getElementById("btnDiario");

    const modalDiario =
        document.getElementById("modal-diario");

    const cerrarDiario =
        document.getElementById("cerrarDiario");


    // ========================================
    // PISTA
    // ========================================

    const btnPista =
        document.getElementById("btnPista");

    const modalPista =
        document.getElementById("modal-pista");

    const cerrarPista =
        document.getElementById("cerrarPista");


    // ========================================
    // MENSAJE PLANETA
    // ========================================

    const mensajePlaneta =
        document.getElementById("mensaje-planeta");


    // ========================================
    // ESTADOS DEL UNIVERSO
    // ========================================

    let estrellasEncontradas = 0;

    let planetasEncontrados = 0;

    let estrellaActiva = null;

    let creandoEstrella = false;

    let acertijoResuelto = false;

    let libroDesbloqueado = false;

    let finalIniciado = false;


    // ========================================
    // MENSAJES DE LAS ESTRELLAS
    // ========================================

    const mensajesEstrellas = [

        "A veces las cosas más bonitas comienzan por una simple coincidencia.",

        "Hay personas que llegan sin avisar y terminan dejando una pequeña luz.",

        "Algunas historias comienzan de la forma más inesperada.",

        "Lo que empieza siendo pequeño no siempre termina siendo insignificante.",

        "Hay personas que hacen que ciertos días sean un poquito mejores.",

        "A veces seguir adelante también significa recordar todo lo que has superado.",

        "Nunca olvides todo lo que eres capaz de hacer.",

        "Incluso las estrellas necesitan oscuridad para poder brillar.",

        "Quizá algunas coincidencias no fueron coincidencias después de todo.",

        "Algunas luces aparecen justo cuando más las necesitamos."

    ];


    // ========================================
    // CREAR ESTRELLAS DEL FONDO
    // ========================================

    if (fondoEstrellas) {

        for (let i = 0; i < 180; i++) {

            const estrella =
                document.createElement("div");

            estrella.classList.add(
                "estrella-fondo"
            );

            estrella.style.left =
                Math.random() * 100 + "%";

            estrella.style.top =
                Math.random() * 100 + "%";

            estrella.style.setProperty(
                "--duracion",
                Math.random() * 4 + 2 + "s"
            );

            estrella.style.setProperty(
                "--retraso",
                Math.random() * 5 + "s"
            );

            fondoEstrellas.appendChild(
                estrella
            );

        }

    }


    // ========================================
    // CREAR PARTÍCULAS
    // ========================================

    if (particulas) {

        for (let i = 0; i < 35; i++) {

            const particula =
                document.createElement("div");

            particula.classList.add(
                "particula"
            );

            particula.style.left =
                Math.random() * 100 + "%";

            particula.style.setProperty(
                "--duracion",
                Math.random() * 15 + 10 + "s"
            );

            particula.style.setProperty(
                "--movimiento",
                Math.random() * 150 - 75 + "px"
            );

            particula.style.animationDelay =
                Math.random() * 10 + "s";

            particulas.appendChild(
                particula
            );

        }

    }


    // ========================================
    // OCULTAR MENSAJE INICIAL
    // ========================================

    setTimeout(
        function () {

            if (mensajeExploracion) {

                mensajeExploracion.classList.add(
                    "ocultar"
                );

            }

        },
        4500
    );


    // ========================================
    // ACTUALIZAR CONTADORES
    // ========================================

    function actualizarContadores() {

        if (contadorEstrellas) {

            contadorEstrellas.textContent =
                estrellasEncontradas + " / 10";

        }


        if (diarioEstrellas) {

            diarioEstrellas.textContent =
                estrellasEncontradas + " / 10";

        }


        if (contadorPlanetas) {

            contadorPlanetas.textContent =
                planetasEncontrados + " / 5";

        }


        if (diarioPlanetas) {

            diarioPlanetas.textContent =
                planetasEncontrados + " / 5";

        }


        if (estadoAcertijo) {

            estadoAcertijo.textContent =
                acertijoResuelto
                    ? "✨"
                    : "🔒";

        }


        if (estadoLibro) {

            estadoLibro.textContent =
                libroDesbloqueado
                    ? "✨"
                    : "🔒";

        }

    }


    // ========================================
    // MOSTRAR DESCUBRIMIENTO
    // ========================================

    function mostrarDescubrimiento(
        icono,
        titulo,
        texto,
        boton = "Continuar ✨"
    ) {

        if (iconoDescubrimiento) {

            iconoDescubrimiento.textContent =
                icono;

        }


        if (tituloDescubrimiento) {

            tituloDescubrimiento.textContent =
                titulo;

        }


        if (textoDescubrimiento) {

            textoDescubrimiento.textContent =
                texto;

        }


        if (btnContinuar) {

            btnContinuar.textContent =
                boton;

        }


        const opciones =
            document.getElementById(
                "opciones-acertijo"
            );


        if (opciones) {

            opciones.classList.add(
                "oculto"
            );

        }


        if (modalDescubrimiento) {

            modalDescubrimiento.classList.add(
                "mostrar"
            );

        }

    }


    // ========================================
    // CREAR ESTRELLA FUGAZ
    // ========================================

    function crearEstrellaFugaz() {

        if (!zonaEstrellas) {
            return;
        }


        if (estrellasEncontradas >= 10) {
            return;
        }


        if (estrellaActiva !== null) {
            return;
        }


        if (creandoEstrella) {
            return;
        }


        creandoEstrella = true;


        const estrella =
            document.createElement("div");

        estrella.classList.add(
            "estrella-fugaz"
        );


        estrella.style.left =
            (Math.random() * 45 + 45) + "%";

        estrella.style.top =
            (Math.random() * 30 + 15) + "%";


        zonaEstrellas.appendChild(
            estrella
        );


        estrellaActiva =
            estrella;

        creandoEstrella = false;


        estrella.addEventListener(
            "click",
            encontrarEstrella
        );


        estrella.addEventListener(
            "touchstart",
            encontrarEstrella,
            {
                passive: false
            }
        );


        setTimeout(
            function () {

                if (
                    estrellaActiva === estrella
                ) {

                    estrella.remove();

                    estrellaActiva = null;

                    programarSiguienteEstrella();

                }

            },
            8000
        );

    }


    // ========================================
    // ENCONTRAR ESTRELLA
    // ========================================

    function encontrarEstrella(evento) {

        if (evento) {

            if (evento.type === "touchstart") {
                evento.preventDefault();
            }

            evento.stopPropagation();

        }


        if (estrellaActiva === null) {
            return;
        }


        const estrella =
            estrellaActiva;


        estrella.remove();

        estrellaActiva = null;


        estrellasEncontradas++;


        actualizarContadores();


        mostrarDescubrimiento(

            "⭐",

            "Estrella " +
            estrellasEncontradas +
            " de 10",

            mensajesEstrellas[
                estrellasEncontradas - 1
            ]

        );


        // A las 3 estrellas aparece el planeta 1

        if (
            estrellasEncontradas === 3
        ) {

            desbloquearPlaneta1();

        }

    }


    // ========================================
    // SIGUIENTE ESTRELLA
    // ========================================

    function programarSiguienteEstrella() {

        if (estrellasEncontradas >= 10) {
            return;
        }


        setTimeout(
            function () {

                crearEstrellaFugaz();

            },
            3000
        );

    }


    // ========================================
    // BOTÓN CONTINUAR
    // ========================================

    if (btnContinuar) {

        btnContinuar.addEventListener(
            "click",
            function () {

                if (modalDescubrimiento) {

                    modalDescubrimiento.classList.remove(
                        "mostrar"
                    );

                }


                const opciones =
                    document.getElementById(
                        "opciones-acertijo"
                    );


                if (opciones) {

                    opciones.classList.add(
                        "oculto"
                    );

                }


                if (
                    estrellasEncontradas < 10
                ) {

                    programarSiguienteEstrella();

                }

            }
        );

    }


    // ========================================
    // PRIMERA ESTRELLA
    // ========================================

    setTimeout(
        function () {

            crearEstrellaFugaz();

        },
        3500
    );


    // ========================================
    // 🪐 PLANETA 1
    // ========================================

    function desbloquearPlaneta1() {

        if (!planeta1) {
            return;
        }


        if (
            planeta1.classList.contains(
                "visible"
            )
        ) {

            return;

        }


        planeta1.style.left =
            (Math.random() * 50 + 25) + "%";

        planeta1.style.top =
            (Math.random() * 40 + 30) + "%";


        planeta1.classList.remove(
            "oculto"
        );

        planeta1.classList.add(
            "visible"
        );


        planetasEncontrados = 1;


        actualizarContadores();


        if (mensajePlaneta) {

            setTimeout(
                function () {

                    mensajePlaneta.classList.add(
                        "mostrar"
                    );

                },
                1000
            );


            setTimeout(
                function () {

                    mensajePlaneta.classList.remove(
                        "mostrar"
                    );

                },
                5000
            );

        }

    }


    // ========================================
    // CLIC PLANETA 1
    // ========================================

    if (planeta1) {

        planeta1.addEventListener(
            "click",
            function (evento) {

                evento.stopPropagation();


                mostrarDescubrimiento(

                    "🪐",

                    "El comienzo",

                    "Hace tres años, en el colegio, " +
                    "dos personas que apenas hablaban " +
                    "terminaron formando parte del mismo " +
                    "grupo para hacer un trabajo. " +
                    "Probablemente ninguna de las dos " +
                    "imaginaba que aquel trabajo terminaría " +
                    "siendo el comienzo de una amistad " +
                    "tan importante."

                );

            }
        );

    }


    // ========================================
    // 🌙 LUNA
    // ========================================

    if (luna) {

        luna.addEventListener(
            "click",
            function (evento) {

                evento.stopPropagation();


                if (
                    estrellasEncontradas < 5
                ) {

                    mostrarDescubrimiento(

                        "🌙",

                        "Todavía no...",

                        "La Luna parece guardar un secreto.\n\n" +
                        "Primero debes descubrir al menos " +
                        "5 estrellas."

                    );

                    return;

                }


                mostrarDescubrimiento(

                    "🌙",

                    "Has encontrado algo",

                    "Hay cosas que no aparecen cuando las buscas...\n\n" +
                    "A veces tienes que volver a mirar " +
                    "lo que ya estaba ahí."

                );


                desbloquearPlaneta2();

            }
        );

    }


    // ========================================
    // 📜 DIARIO
    // ========================================

    if (btnDiario && modalDiario) {

        btnDiario.addEventListener(
            "click",
            function () {

                modalDiario.classList.add(
                    "mostrar"
                );

            }
        );

    }


    if (cerrarDiario && modalDiario) {

        cerrarDiario.addEventListener(
            "click",
            function () {

                modalDiario.classList.remove(
                    "mostrar"
                );

            }
        );

    }


    // ========================================
    // ✨ PISTA
    // ========================================

    if (btnPista && modalPista) {

        btnPista.addEventListener(
            "click",
            function () {

                modalPista.classList.add(
                    "mostrar"
                );

            }
        );

    }


    if (cerrarPista && modalPista) {

        cerrarPista.addEventListener(
            "click",
            function () {

                modalPista.classList.remove(
                    "mostrar"
                );

            }
        );

    }


    // ========================================
    // CERRAR MODALES
    // ========================================

    if (modalDiario) {

        modalDiario.addEventListener(
            "click",
            function (evento) {

                if (
                    evento.target === modalDiario
                ) {

                    modalDiario.classList.remove(
                        "mostrar"
                    );

                }

            }
        );

    }


    if (modalPista) {

        modalPista.addEventListener(
            "click",
            function (evento) {

                if (
                    evento.target === modalPista
                ) {

                    modalPista.classList.remove(
                        "mostrar"
                    );

                }

            }
        );

    }


    // ========================================
    // 🪐 PLANETA 2
    // ========================================

    const opcionesAcertijo =
        document.querySelectorAll(
            ".opcion-acertijo"
        );

    const contenedorAcertijo =
        document.getElementById(
            "opciones-acertijo"
        );


    if (planeta2) {

        planeta2.addEventListener(
            "click",
            function (evento) {

                evento.stopPropagation();


                mostrarDescubrimiento(

                    "🪐",

                    "Un pequeño acertijo",

                    "A veces me ves redonda, otras veces " +
                    "parezco un pequeño pedacito de luz.\n\n" +
                    "Acompaño tus noches y también puedo " +
                    "aparecer durante el día.\n\n" +
                    "¿Qué soy?"

                );


                if (contenedorAcertijo) {

                    contenedorAcertijo.classList.remove(
                        "oculto"
                    );

                }

            }
        );

    }


    // ========================================
    // 🧩 RESPUESTAS
    // ========================================

    opcionesAcertijo.forEach(
        function (opcion) {

            opcion.addEventListener(
                "click",
                function (evento) {

                    evento.stopPropagation();


                    const respuesta =
                        this.dataset.respuesta;


                    if (
                        respuesta === "luna"
                    ) {

                        acertijoResuelto = true;


                        if (contenedorAcertijo) {

                            contenedorAcertijo.classList.add(
                                "oculto"
                            );

                        }


                        planetasEncontrados = 2;


                        actualizarContadores();


                        mostrarDescubrimiento(

                            "🌙",

                            "¡Correcto! ✨",

                            "La respuesta era la Luna.\n\n" +
                            "Acabas de descubrir el segundo " +
                            "planeta de este pequeño universo."

                        );


                        setTimeout(
                            function () {

                                desbloquearFlorRecuerdos();

                            },
                            2500
                        );

                    }

                    else {

                        if (contenedorAcertijo) {

                            contenedorAcertijo.classList.add(
                                "oculto"
                            );

                        }


                        mostrarDescubrimiento(

                            "✨",

                            "Casi...",

                            "Esa no es la respuesta.\n\n" +
                            "Piensa un poquito más y vuelve " +
                            "a intentarlo."

                        );

                    }

                }
            );

        }
    );


    // ========================================
    // 🌷 FLOR DE LOS RECUERDOS
    // ========================================

    if (florRecuerdos) {

        florRecuerdos.addEventListener(
            "click",
            function (evento) {

                evento.stopPropagation();


                if (
                    florRecuerdos.classList.contains(
                        "flor-descubierta"
                    )
                ) {

                    return;

                }


                florRecuerdos.classList.add(
                    "flor-descubierta"
                );


                planetasEncontrados = 3;


                actualizarContadores();


                mostrarDescubrimiento(

                    "🌷",

                    "Los pequeños recuerdos",

                    "No todos los momentos importantes " +
                    "parecen importantes cuando están sucediendo.\n\n" +

                    "A veces son simplemente una conversación, " +
                    "una risa, un dibujo o un pequeño detalle.\n\n" +

                    "Y es después, cuando los recuerdas, " +
                    "que entiendes cuánto significaron."

                );


                // ====================================
                // FLOR DESAPARECE
                // ====================================

                setTimeout(
                    function () {

                        florRecuerdos.classList.add(
                            "oculto"
                        );


                        // ====================================
                        // APARECE EL LIBRO
                        // ====================================

                        setTimeout(
                            function () {

                                desbloquearLibroRecuerdos();

                            },
                            1200
                        );

                    },
                    500
                );

            }
        );

    }


    // ========================================
    // 📖 DESBLOQUEAR LIBRO
    // ========================================

    function desbloquearLibroRecuerdos() {

        if (!libroRecuerdos) {
            return;
        }


        if (
            libroRecuerdos.classList.contains(
                "libro-desbloqueado"
            )
        ) {

            return;

        }


        libroDesbloqueado = true;


        libroRecuerdos.style.left =
            "50%";

        libroRecuerdos.style.top =
            "50%";

        libroRecuerdos.style.transform =
            "translate(-50%, -50%)";


        libroRecuerdos.classList.remove(
            "oculto"
        );

        libroRecuerdos.classList.add(
            "libro-desbloqueado"
        );


        actualizarContadores();

    }


    // ========================================
    // 📖 CLIC EN LIBRO CERRADO
    // ========================================

    if (libroCerrado) {

        libroCerrado.addEventListener(
            "click",
            function (evento) {

                evento.stopPropagation();

                abrirLibro();

            }
        );


        libroCerrado.addEventListener(
            "touchstart",
            function (evento) {

                evento.preventDefault();

                evento.stopPropagation();

                abrirLibro();

            },
            {
                passive: false
            }
        );

    }


    // ========================================
    // 📖 ABRIR LIBRO
    // ========================================

    function abrirLibro() {

        if (!libroRecuerdos) {
            return;
        }


        if (
            document.getElementById(
                "libro-contenido"
            )
        ) {

            return;

        }


        libroRecuerdos.classList.add(
            "libro-abierto"
        );


        planetasEncontrados = 4;


        actualizarContadores();


        crearLibro();

    }


    // ========================================
    // 📚 CREAR LIBRO
    // ========================================

    function crearLibro() {

        if (
            document.getElementById(
                "libro-contenido"
            )
        ) {

            return;

        }


        const contenido =
            document.createElement("div");

        contenido.id =
            "libro-contenido";

        contenido.className =
            "libro-contenido";


        // ========================================
        // 📖 CONTENIDO DEL LIBRO
        // ========================================

        const paginas = [

            {
                titulo: "Un rincón para ti",

                texto:
                    "Hay personas que llegan a nuestra vida " +
                    "sin hacer demasiado ruido.\n\n" +

                    "No sabemos exactamente en qué momento " +
                    "comienzan a importar, ni cuándo una " +
                    "persona deja de ser simplemente alguien " +
                    "que conocemos para convertirse en alguien " +
                    "que recordamos con una sonrisa.\n\n" +

                    "Quizá este pequeño rincón existe por eso: " +
                    "para guardar algunas palabras que quizá " +
                    "merecían ser dichas."
            },


            {
                titulo: "El comienzo",

                texto:
                    "Todo comenzó de una manera bastante sencilla.\n\n" +

                    "Una coincidencia, un grupo, una conversación " +
                    "y dos personas que probablemente no imaginaban " +
                    "todo lo que llegarían a compartir.\n\n" +

                    "Es curioso cómo los recuerdos que terminan " +
                    "siendo importantes muchas veces comienzan " +
                    "con algo que parece completamente normal."
            },


            {
                titulo: "Las pequeñas cosas",

                texto:
                    "Con el tiempo aprendemos que no son solamente " +
                    "los grandes momentos los que permanecen.\n\n" +

                    "A veces es una conversación que duró unos minutos, " +
                    "una sonrisa que apareció en el momento indicado, " +
                    "una mirada, una broma o simplemente compartir " +
                    "un día cualquiera.\n\n" +

                    "Son esas pequeñas cosas las que sin pedir permiso " +
                    "terminan convirtiéndose en recuerdos."
            },


            {
                titulo: "Lo que no se dice",

                texto:
                    "Hay palabras que muchas veces se quedan guardadas.\n\n" +

                    "No porque no sean importantes, sino porque a veces " +
                    "no encontramos la manera correcta de decirlas.\n\n" +

                    "Por eso algunas cosas se escriben.\n\n" +

                    "Porque hay sentimientos, agradecimientos y deseos " +
                    "que merecen existir en algún lugar, aunque solamente " +
                    "sea entre unas cuantas páginas."
            },


            {
                titulo: "Una persona puede dejar huella",

                texto:
                    "No hace falta conocer a alguien durante toda una vida " +
                    "para que esa persona deje una huella.\n\n" +

                    "A veces basta con coincidir en el momento correcto, " +
                    "compartir algunas historias y aprender algo de ella.\n\n" +

                    "Y aunque los caminos cambien siempre queda una parte " +
                    "de nosotros que recuerda que alguna vez coincidimos."
            },


            {
                titulo: "Los días difíciles",

                texto:
                    "También existen días en los que todo pesa un poco más.\n\n" +

                    "Días en los que parece que avanzar cuesta demasiado " +
                    "y en los que uno puede llegar a olvidar todo lo que " +
                    "ya ha logrado superar.\n\n" +

                    "Si algún día tienes uno de esos días, recuerda esto:\n\n" +

                    "No necesitas tenerlo todo resuelto para seguir avanzando.\n" +
                    "A veces avanzar simplemente significa no rendirse hoy."
            },


            {
                titulo: "Nunca dudes de ti",

                texto:
                    "Quizá algún día mires hacia atrás y no puedas creer " +
                    "todo lo que conseguiste superar.\n\n" +

                    "Quizá también haya días en los que dudes de ti, " +
                    "de tus capacidades o del camino que estás tomando.\n\n" +

                    "Cuando eso suceda, recuerda que una mala etapa " +
                    "no define toda tu historia.\n\n" +

                    "Tú eres mucho más que uno de tus días difíciles."
            },


            {
                titulo: "Lo que llevas dentro",

                texto:
                    "Hay algo en ti que quizá no siempre puedas ver.\n\n" +

                    "Una forma particular de mirar las cosas, de sentir, " +
                    "de reír, de preocuparte y de hacer que los momentos " +
                    "sean diferentes.\n\n" +

                    "No pierdas eso intentando convertirte en alguien " +
                    "que los demás esperan que seas.\n\n" +

                    "Hay cosas que no necesitan cambiar para ser valiosas."
            },


            {
                titulo: "El tiempo",

                texto:
                    "El tiempo cambia muchas cosas.\n\n" +

                    "Cambian los lugares, las personas, las etapas " +
                    "y también nosotros mismos.\n\n" +

                    "Pero cambiar no significa perder todo lo anterior.\n\n" +

                    "A veces crecer significa llevar nuestros recuerdos " +
                    "con nosotros mientras aprendemos a construir otros nuevos."
            },


            {
                titulo: "Hay recuerdos que permanecen",

                texto:
                    "Quizá con los años olvidemos fechas, conversaciones " +
                    "o incluso algunos detalles.\n\n" +

                    "Pero hay recuerdos que permanecen de una manera extraña.\n\n" +

                    "No recordamos exactamente qué ocurrió, pero recordamos " +
                    "cómo nos hizo sentir.\n\n" +

                    "Y quizá eso sea lo verdaderamente importante."
            },


            {
                titulo: "Las personas que encontramos",

                texto:
                    "Cada persona que encontramos en el camino nos enseña algo.\n\n" +

                    "Algunas nos enseñan a reír.\n" +
                    "Otras a tener paciencia.\n" +
                    "Algunas nos enseñan a confiar.\n" +
                    "Y otras simplemente nos recuerdan que todavía existen " +
                    "cosas bonitas en el mundo.\n\n" +

                    "No todas las personas están destinadas a quedarse para siempre, " +
                    "pero eso no hace menos importante el tiempo que compartimos."
            },


            {
                titulo: "No olvides mirar al cielo",

                texto:
                    "Si alguna vez sientes que todo está demasiado oscuro " +
                    "mira el cielo.\n\n" +

                    "Las estrellas no aparecen porque la noche sea clara.\n" +
                    "Brillan precisamente porque existe oscuridad.\n\n" +

                    "Quizá nosotros también seamos un poco así.\n\n" +

                    "No necesitamos tener una vida perfecta para encontrar " +
                    "pequeñas razones para seguir brillando."
            },


            {
                titulo: "Lo que viene",

                texto:
                    "Todavía quedan muchísimas cosas que no conocemos.\n\n" +

                    "Lugares que todavía no hemos visitado, personas que aún " +
                    "no hemos conocido, historias que todavía no han comenzado " +
                    "y momentos que ni siquiera podemos imaginar.\n\n" +

                    "Por eso no tengas miedo de lo que viene.\n\n" +

                    "Todavía hay mucho por vivir."
            },


            {
                titulo: "Date tiempo",

                texto:
                    "No tienes que descubrir todas las respuestas de tu vida ahora.\n\n" +

                    "Puedes equivocarte.\n" +
                    "Puedes cambiar de opinión.\n" +
                    "Puedes comenzar de nuevo.\n" +
                    "Puedes tomar un descanso.\n\n" +

                    "No existe una única manera correcta de llegar a donde quieres.\n\n" +

                    "Ve a tu propio ritmo.\n" +
                    "Tu historia no necesita parecerse a la de nadie más."
            },


            {
                titulo: "Si algún día lo olvidas",

                texto:
                    "Si algún día olvidas lo mucho que vales, vuelve a estas palabras.\n\n" +

                    "Recuerda todas las veces que seguiste adelante cuando pensabas " +
                    "que no podías.\n\n" +

                    "Recuerda las veces que hiciste sonreír a alguien sin saberlo.\n\n" +

                    "Recuerda que no necesitas ser perfecta para ser importante.\n\n" +

                    "Y recuerda que incluso cuando tú no puedas ver tu propia luz, " +
                    "eso no significa que haya dejado de existir."
            },


            {
                titulo: "Para ti ✨",

                texto:
                    "Quizá este pequeño universo nunca pueda guardar todo lo que " +
                    "una persona puede significar.\n\n" +

                    "Pero quería dejar aquí unas palabras para que algún día " +
                    "cuando vuelvas a encontrarlas recuerdes algo muy sencillo:\n\n" +

                    "Has dejado recuerdos bonitos en este mundo.\n\n" +

                    "Has formado parte de momentos que alguien decidió guardar.\n\n" +

                    "Y aunque la vida cambie, aunque pasen los años y aunque " +
                    "cada quien siga su propio camino, siempre habrá pequeños " +
                    "instantes que merecieron haber existido.\n\n" +

                    "Gracias por haber sido parte de algunos de ellos.\n\n" +

                    "Y nunca olvides esto:\n\n" +

                    "Todavía te quedan muchísimas páginas por escribir.\n\n" +

                    "Haz que sean tuyas.\n\n" +

                    "Y cuando mires hacia atrás algún día, espero que puedas " +
                    "sonreír al recordar todo lo que llegaste a vivir. ✨"
            }

        ];


        // ========================================
        // CREAR PÁGINAS
        // ========================================

        paginas.forEach(
            function (pagina, indice) {

                const paginaElemento =
                    document.createElement("div");

                paginaElemento.className =
                    "pagina-libro";


                if (indice === 0) {

                    paginaElemento.classList.add(
                        "pagina-activa"
                    );

                }


                const numero =
                    document.createElement("span");

                numero.className =
                    "numero-pagina";

                numero.textContent =
                    indice + 1;


                const titulo =
                    document.createElement("h2");

                titulo.textContent =
                    pagina.titulo;


                const texto =
                    document.createElement("p");

                texto.textContent =
                    pagina.texto;


                paginaElemento.appendChild(
                    numero
                );

                paginaElemento.appendChild(
                    titulo
                );

                paginaElemento.appendChild(
                    texto
                );


                contenido.appendChild(
                    paginaElemento
                );

            }
        );


        // ========================================
        // NAVEGACIÓN DEL LIBRO
        // ========================================

        const navegacion =
            document.createElement("div");

        navegacion.className =
            "navegacion-libro";


        const btnAnterior =
            document.createElement("button");

        btnAnterior.id =
            "btnPaginaAnterior";

        btnAnterior.textContent =
            "← Anterior";


        const numeroPagina =
            document.createElement("span");

        numeroPagina.id =
            "numero-pagina";

        numeroPagina.textContent =
            "1 / 16";


        const btnSiguiente =
            document.createElement("button");

        btnSiguiente.id =
            "btnPaginaSiguiente";

        btnSiguiente.textContent =
            "Siguiente →";


        navegacion.appendChild(
            btnAnterior
        );

        navegacion.appendChild(
            numeroPagina
        );

        navegacion.appendChild(
            btnSiguiente
        );


        // ========================================
        // BOTÓN CERRAR
        // ========================================

        const btnCerrarLibro =
            document.createElement("button");

        btnCerrarLibro.id =
            "btnCerrarLibro";

        btnCerrarLibro.textContent =
            "Cerrar libro";


        contenido.appendChild(
            navegacion
        );

        contenido.appendChild(
            btnCerrarLibro
        );


        // ========================================
        // AGREGAR AL LIBRO
        // ========================================

        libroRecuerdos.appendChild(
            contenido
        );


        // ========================================
        // PÁGINA ACTUAL
        // ========================================

        let paginaActual = 0;


        // ========================================
        // MOSTRAR PÁGINA
        // ========================================

        function mostrarPagina(numero) {

            const paginasDOM =
                contenido.querySelectorAll(
                    ".pagina-libro"
                );


            if (
                numero < 0 ||
                numero >= paginasDOM.length
            ) {

                return;

            }


            paginasDOM.forEach(
                function (pagina) {

                    pagina.classList.remove(
                        "pagina-activa"
                    );

                }
            );


            paginasDOM[numero].classList.add(
                "pagina-activa"
            );


            numeroPagina.textContent =
                (numero + 1) +
                " / " +
                paginasDOM.length;


            btnAnterior.disabled =
                numero === 0;


            btnSiguiente.disabled =
                numero === paginasDOM.length - 1;


            paginaActual =
                numero;

        }


        // ========================================
        // BOTÓN ANTERIOR
        // ========================================

        btnAnterior.addEventListener(
            "click",
            function (evento) {

                evento.stopPropagation();


                if (
                    paginaActual > 0
                ) {

                    mostrarPagina(
                        paginaActual - 1
                    );

                }

            }
        );


        // ========================================
        // BOTÓN SIGUIENTE
        // ========================================

        btnSiguiente.addEventListener(
            "click",
            function (evento) {

                evento.stopPropagation();


                if (
                    paginaActual <
                    paginas.length - 1
                ) {

                    mostrarPagina(
                        paginaActual + 1
                    );

                }

            }
        );


        // ========================================
        // 📖 CERRAR LIBRO
        // ========================================

        btnCerrarLibro.addEventListener(
            "click",
            function (evento) {

                evento.preventDefault();

                evento.stopPropagation();


                if (finalIniciado) {
                    return;
                }


                libroRecuerdos.style.pointerEvents =
                    "none";


                libroRecuerdos.classList.remove(
                    "libro-abierto"
                );


                libroRecuerdos.classList.add(
                    "libro-cerrandose"
                );


                mostrarFraseFinal();


                // ====================================
                // ELIMINAR CONTENIDO
                // ====================================

                setTimeout(
                    function () {

                        if (contenido) {
                            contenido.remove();
                        }


                        libroRecuerdos.classList.remove(
                            "libro-cerrandose"
                        );


                        libroRecuerdos.style.pointerEvents =
                            "none";


                        // ====================================
                        // INICIAR SECUENCIA FINAL
                        // ====================================

                        setTimeout(
                            function () {

                                iniciarFinalUniverso();

                            },
                            7000
                        );

                    },
                    850
                );

            }
        );


        // ========================================
        // ESTADO INICIAL
        // ========================================

        mostrarPagina(0);

    }


    // ========================================
    // ✨ FRASE FINAL DEL LIBRO
    // ========================================

    function mostrarFraseFinal() {

        const fraseAnterior =
            document.getElementById(
                "frase-final-libro"
            );


        if (fraseAnterior) {
            fraseAnterior.remove();
        }


        const frase =
            document.createElement("div");

        frase.id =
            "frase-final-libro";


        frase.innerHTML = `

            <span class="frase-decoracion">
                ✦
            </span>

            <p>
                Hay palabras que se leen una vez,
                <br>
                pero se quedan para siempre
                en el corazón.
            </p>

            <span class="frase-decoracion">
                ✦
            </span>

        `;


        document.body.appendChild(
            frase
        );


        requestAnimationFrame(
            function () {

                frase.classList.add(
                    "mostrar"
                );

            }
        );


        setTimeout(
            function () {

                frase.classList.remove(
                    "mostrar"
                );

            },
            5000
        );


        setTimeout(
            function () {

                if (frase) {
                    frase.remove();
                }

            },
            6200
        );

    }


    // ========================================
    // ESTADO INICIAL
    // ========================================

    actualizarContadores();


    // ========================================
    // 🪐 DESBLOQUEAR PLANETA 2
    // ========================================

    function desbloquearPlaneta2() {

        if (!planeta2) {
            return;
        }


        if (
            planeta2.classList.contains(
                "planeta-desbloqueado"
            )
        ) {

            return;

        }


        planeta2.style.left =
            Math.random() * 50 + 35 + "%";

        planeta2.style.top =
            Math.random() * 40 + 25 + "%";


        planeta2.classList.remove(
            "oculto"
        );

        planeta2.classList.add(
            "planeta-desbloqueado"
        );

    }


    // ========================================
    // 🌷 DESBLOQUEAR FLOR
    // ========================================

    function desbloquearFlorRecuerdos() {

        const flor =
            document.getElementById(
                "flor-recuerdos"
            );


        if (!flor) {
            return;
        }


        if (
            flor.classList.contains(
                "flor-desbloqueada"
            )
        ) {

            return;

        }


        flor.style.left =
            Math.random() * 50 + 25 + "%";

        flor.style.top =
            Math.random() * 40 + 25 + "%";


        flor.classList.remove(
            "oculto"
        );

        flor.classList.add(
            "flor-desbloqueada"
        );

    }


    // ========================================
    // 🌷 ELEMENTOS DEL FINAL
    // ========================================

    const constelacionTulipan =
        document.getElementById(
            "constelacion-tulipan"
        );

    const estadoConstelacionFinal =
        document.getElementById(
            "estado-constelacion"
        );

    const mensajeTeQuiero =
        document.getElementById(
            "mensaje-te-quiero"
        );

    const cartaFinal =
        document.getElementById(
            "carta-final"
        );

    const amanecerFinal =
        document.getElementById(
            "amanecer-final"
        );

    const estadoCartaFinal =
        document.getElementById(
            "estado-carta"
        );

    const btnCerrarCarta =
        document.getElementById(
            "btnCerrarCarta"
        );


    function mostrarConstelacionTulipan() {

    if (!constelacionTulipan) {
        return;
    }

    // Limpiar contenido anterior
    constelacionTulipan.innerHTML = "";

    const escena = document.createElement("div");
    escena.className = "escena-ramo";

    // ========================================
    // ✨ ESTRELLAS ALREDEDOR
    // ========================================

    for (let i = 0; i < 24; i++) {

        const estrella = document.createElement("span");

        estrella.className = "estrella-ramo";

        estrella.style.left =
            Math.random() * 90 + 5 + "%";

        estrella.style.top =
            Math.random() * 80 + 5 + "%";

        estrella.style.animationDelay =
            Math.random() * 3 + "s";

        escena.appendChild(estrella);
    }

    // ========================================
    // 🌷 RAMO
    // ========================================

    const ramo = document.createElement("div");
    ramo.className = "ramo-tulipanes";

    // Orden de los tulipanes
    const tulipanes = [
        { color: "rojo", x: 50, y: 8, rot: 0 },
        { color: "rosa", x: 35, y: 15, rot: -10 },
        { color: "rojo", x: 65, y: 14, rot: 10 },
        { color: "blanco", x: 22, y: 27, rot: -15 },
        { color: "rosa", x: 42, y: 25, rot: -5 },
        { color: "rojo", x: 58, y: 25, rot: 5 },
        { color: "blanco", x: 78, y: 27, rot: 15 },
        { color: "rosa", x: 30, y: 38, rot: -12 },
        { color: "rojo", x: 50, y: 38, rot: 0 },
        { color: "rosa", x: 70, y: 39, rot: 12 },
        { color: "blanco", x: 43, y: 50, rot: -5 },
        { color: "rojo", x: 58, y: 50, rot: 7 }
    ];

    tulipanes.forEach(function (datos, indice) {

        const tallo = document.createElement("div");
        tallo.className = "tallo-tulipan";

        tallo.style.left = datos.x + "%";
        tallo.style.top = (datos.y + 8) + "%";

        tallo.style.transform =
            "rotate(" + datos.rot + "deg)";

        tallo.style.animationDelay =
            (indice * 0.12) + "s";

        ramo.appendChild(tallo);


        // HOJA

        const hoja = document.createElement("div");
        hoja.className = "hoja-tulipan";

        hoja.style.left = datos.x + "%";
        hoja.style.top = (datos.y + 18) + "%";

        hoja.style.transform =
            "rotate(" +
            (datos.rot - 25) +
            "deg)";

        hoja.style.animationDelay =
            (indice * 0.1) + "s";

        ramo.appendChild(hoja);


        // FLOR

        const flor = document.createElement("div");

        flor.className =
            "flor-tulipan " +
            datos.color;

        flor.style.left =
            datos.x + "%";

        flor.style.top =
            datos.y + "%";

        flor.style.transform =
            "translateX(-50%) rotate(" +
            datos.rot +
            "deg)";

        flor.style.animationDelay =
            (indice * 0.15) + "s";

        ramo.appendChild(flor);

    });


   

    // ========================================
    // TEXTO
    // ========================================

    const texto = document.createElement("div");

    texto.className = "texto-ramo";

    texto.innerHTML = `
        <span>✦</span>
        <h2>Un pequeño detalle para ti</h2>
        <p>
            Porque algunas flores no necesitan una ocasión especial
            para recordar lo bonita que puede ser una persona.
        </p>
        <span>✦</span>
    `;


    escena.appendChild(ramo);
    escena.appendChild(texto);

    constelacionTulipan.appendChild(escena);

    constelacionTulipanFinal =
        document.getElementById("estado-constelacion");

    if (constelacionTulipanFinal) {
        constelacionTulipanFinal.textContent = "✨";
    }

    constelacionTulipan.classList.remove("oculto");

    constelacionTulipan.classList.add(
        "constelacion-visible"
    );
}


    // ========================================
    // ❤️ MOSTRAR "TE QUIERO"
    // ========================================

    function mostrarTeQuiero() {

        // Ocultar tulipán

        if (constelacionTulipan) {

            constelacionTulipan.classList.remove(
                "constelacion-visible"
            );

            constelacionTulipan.classList.add(
                "oculto"
            );

        }


        if (!mensajeTeQuiero) {
            return;
        }


        mensajeTeQuiero.classList.remove(
            "oculto"
        );

        mensajeTeQuiero.classList.add(
            "te-quiero-visible"
        );

    }


    // ========================================
    // 💌 MOSTRAR CARTA
    // ========================================

    function mostrarCartaFinal() {

        // Ocultar "Te quiero"

        if (mensajeTeQuiero) {

            mensajeTeQuiero.classList.remove(
                "te-quiero-visible"
            );

            mensajeTeQuiero.classList.add(
                "oculto"
            );

        }


        if (!cartaFinal) {
            return;
        }


        cartaFinal.classList.remove(
            "oculto"
        );

        cartaFinal.classList.add(
            "carta-visible"
        );

    }


    // ========================================
    // 🌅 MOSTRAR AMANECER
    // ========================================

    function mostrarAmanecer() {

        // Ocultar carta

        if (cartaFinal) {

            cartaFinal.classList.remove(
                "carta-visible"
            );

            cartaFinal.classList.add(
                "oculto"
            );

        }


        if (!amanecerFinal) {
            return;
        }


        amanecerFinal.classList.remove(
            "oculto"
        );

        amanecerFinal.classList.add(
            "amanecer-visible"
        );

        // ========== // 🔙 BOTÓN REGRESAR A EXPLORAR // 
         if ( !amanecerFinal.querySelector( ".btn-regresar-explorar" ) 
        ) 
    { const botonExplorar = document.createElement("button"); 
        botonExplorar.className = "btn-regresar-explorar"; 
        botonExplorar.textContent = "← Regresar a explorar"; 
        botonExplorar.addEventListener( 
            "click", 
            function () { 

                window.location.href = "universo.html";
             }
             ); 
             amanecerFinal.appendChild( 
                botonExplorar 
            );
         }
    }




    // ========================================
    // 💌 CERRAR CARTA
    // ========================================

    if (btnCerrarCarta) {

        btnCerrarCarta.addEventListener(
            "click",
            function (evento) {

                evento.preventDefault();

                evento.stopPropagation();


                if (!cartaFinal) {
                    return;
                }


                cartaFinal.classList.remove(
                    "carta-visible"
                );


                cartaFinal.classList.add(
                    "carta-cerrada"
                );


                if (estadoCartaFinal) {

                    estadoCartaFinal.textContent =
                        "✨";

                }


                setTimeout(
                    function () {

                        cartaFinal.classList.add(
                            "oculto"
                        );


                        mostrarAmanecer();

                    },
                    1500
                );

            }
        );

    }


    // ========================================
    // 🌌 SECUENCIA FINAL
    // ========================================

    function iniciarFinalUniverso() {

        if (finalIniciado) {
            return;
        }


        finalIniciado = true;


        // ====================================
        // 🌷 ETAPA 1
        // ====================================

        mostrarConstelacionTulipan();


        // ====================================
        // ❤️ ETAPA 2
        // ====================================

        setTimeout(
            function () {

                mostrarTeQuiero();

            },
            30000
        );


        // ====================================
        // 💌 ETAPA 3
        // ====================================

        setTimeout(
            function () {

                mostrarCartaFinal();

            },
            45000
        );

    }

}

