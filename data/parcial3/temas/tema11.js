const tema11 = {
  "id": "tema11",
  "tema": "Tema 11 — Administración de Seguridad en LAN. Listas de Acceso y Firewalls",
  "tests": [
    {
      "id": "t11-1",
      "nombre": "Test T11.1 - UDP, puertos y RTP",
      "preguntas": [
        {
          "question": "¿Entre qué entidades opera el nivel de transporte?",
          "answers": [
            "Entre los hosts extremos",
            "Entre routers consecutivos",
            "Entre todos los routers del camino",
            "Entre interfaces de una misma subred"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué servicio de transporte ofrece TCP?",
          "answers": [
            "Servicio de datagramas sin conexión",
            "Servicio orientado a conexión",
            "Servicio de encaminamiento de paquetes",
            "Servicio de acceso a la subred"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué permite distinguir aplicaciones dentro de un mismo host?",
          "answers": [
            "Los puertos",
            "Los identificadores de red",
            "Las direcciones MAC",
            "Las direcciones IP"
          ],
          "correct": 0
        },
        {
          "question": "¿Sobre qué protocolo se transportan los mensajes UDP?",
          "answers": [
            "ICMP",
            "TCP",
            "IP",
            "ARP"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué tipo de servicio proporciona UDP?",
          "answers": [
            "Flujo fiable de bytes",
            "Conexiones con entrega ordenada",
            "Datagramas de usuario",
            "Circuitos virtuales fiables"
          ],
          "correct": 2
        },
        {
          "question": "¿Quién debe implementar la recuperación de errores si se necesita sobre UDP?",
          "answers": [
            "La interfaz de red",
            "El router de destino",
            "El protocolo IP",
            "La aplicación"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué característica de UDP evita el retardo de apertura de una conexión?",
          "answers": [
            "Utiliza reconocimientos acumulativos",
            "No requiere establecimiento previo",
            "Negocia una ventana de recepción",
            "Mantiene conexiones persistentes"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué información de estado mantiene UDP sobre una conexión entre extremos?",
          "answers": [
            "La ventana de transmisión",
            "Los números de secuencia enviados",
            "Los reconocimientos pendientes",
            "Ninguna"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué modalidad de comunicación admite UDP además de unicast?",
          "answers": [
            "Broadcast y circuitos virtuales",
            "Multicast y conexiones TCP",
            "Circuitos virtuales y conexiones TCP",
            "Broadcast y multicast"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué mecanismo de regulación del ritmo de envío proporciona UDP por sí mismo?",
          "answers": [
            "Ventana de congestión",
            "Ningún control de flujo",
            "Control por créditos",
            "Ventana deslizante"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué garantía ofrece UDP respecto al orden de entrega?",
          "answers": [
            "No garantiza el orden",
            "Reordena antes de entregar",
            "Conserva el orden de emisión",
            "Descarta los mensajes desordenados"
          ],
          "correct": 0
        },
        {
          "question": "¿En qué orden se encapsula un mensaje UDP al enviarlo por Ethernet?",
          "answers": [
            "UDP, Ethernet, IP",
            "UDP, IP, Ethernet",
            "Ethernet, UDP, IP",
            "IP, UDP, Ethernet"
          ],
          "correct": 1
        },
        {
          "question": "¿Cuánto ocupa la cabecera UDP?",
          "answers": [
            "32 bytes",
            "8 bytes",
            "16 bytes",
            "20 bytes"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué campo no pertenece a la cabecera UDP?",
          "answers": [
            "Suma de comprobación",
            "Longitud del mensaje",
            "Puerto de destino",
            "Número de secuencia"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué incluye el campo longitud de UDP?",
          "answers": [
            "Datos UDP exclusivamente",
            "Cabecera y datos UDP",
            "Cabecera IP y datos UDP",
            "Cabeceras IP y UDP sin datos"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué indica el puerto origen UDP cuando se utiliza?",
          "answers": [
            "El identificador de la interfaz receptora",
            "El puerto al que enviar respuestas",
            "El puerto del servicio remoto",
            "El número de protocolo de transporte"
          ],
          "correct": 1
        },
        {
          "question": "En UDP sobre IPv4, ¿qué valor indica que no se utiliza checksum?",
          "answers": [
            "1",
            "65535",
            "0",
            "17"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué información cubre el cálculo del checksum UDP?",
          "answers": [
            "Datagrama IP completo y trama",
            "Datos UDP sin ninguna cabecera",
            "Únicamente la cabecera UDP",
            "Mensaje UDP y pseudocabecera"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué ocurre con la pseudocabecera UDP durante la transmisión?",
          "answers": [
            "Se transmite como opción de UDP",
            "No se transmite",
            "Se añade detrás de los datos",
            "Se envía antes de la cabecera IP"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué finalidad tiene incluir las direcciones IP en la pseudocabecera UDP?",
          "answers": [
            "Seleccionar el siguiente router",
            "Asignar dinámicamente los puertos",
            "Determinar la ventana de recepción",
            "Verificar el destino del datagrama"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué valor identifica UDP en el campo Proto de la pseudocabecera?",
          "answers": [
            "53",
            "1",
            "17",
            "6"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué función tiene el campo de ceros de la pseudocabecera UDP?",
          "answers": [
            "Relleno para ajustar la longitud",
            "Identificar el puerto de origen",
            "Indicar ausencia de checksum",
            "Señalar el final de los datos"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué caracteriza la asignación estática de puertos?",
          "answers": [
            "El software selecciona un puerto libre",
            "El router asigna un puerto por paquete",
            "Un servicio utiliza un puerto conocido",
            "El puerto cambia en cada petición"
          ],
          "correct": 2
        },
        {
          "question": "¿Quién asigna un puerto disponible en la asignación dinámica?",
          "answers": [
            "El servidor de aplicaciones remoto",
            "El software de red local",
            "El servidor DNS remoto",
            "El router de acceso a Internet"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué servicio utiliza el puerto UDP 69 según el temario?",
          "answers": [
            "Echo",
            "TFTP",
            "DNS",
            "Daytime"
          ],
          "correct": 1
        },
        {
          "question": "¿Sobre qué protocolo de transporte se presenta RTP en el temario?",
          "answers": [
            "TCP",
            "ICMP",
            "UDP",
            "ARP"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué tipo de aplicaciones se asocia a RTP?",
          "answers": [
            "Aplicaciones de asignación de direcciones",
            "Aplicaciones multimedia",
            "Aplicaciones de resolución de nombres",
            "Aplicaciones de encaminamiento"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué par de campos forma parte de la cabecera RTP?",
          "answers": [
            "Longitud UDP y checksum UDP",
            "Puerto origen y puerto destino",
            "Dirección IP origen y dirección IP destino",
            "Número de secuencia y timestamp"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué describe el jitter en una comunicación multimedia?",
          "answers": [
            "Tamaño medio de los paquetes",
            "Pérdida total de paquetes",
            "Variación del retardo de llegada",
            "Velocidad nominal del enlace"
          ],
          "correct": 2
        },
        {
          "question": "¿Para qué se utiliza un búfer de reproducción en RTP?",
          "answers": [
            "Aumentar el ancho de banda del enlace",
            "Regularizar la entrega para reproducir",
            "Retransmitir todos los paquetes perdidos",
            "Reducir el tamaño de las cabeceras"
          ],
          "correct": 1
        }
      ]
    },
    {
      "id": "t11-2",
      "nombre": "Test T11.2 - TCP, control de flujo y retransmisiones",
      "preguntas": [
        {
          "question": "¿Qué propiedades ofrece TCP además de estar orientado a conexión?",
          "answers": [
            "Entrega fiable y ordenada",
            "Entrega ordenada sin recuperación de errores",
            "Entrega fiable sin garantía de orden",
            "Entrega por datagramas independientes"
          ],
          "correct": 0
        },
        {
          "question": "¿Cómo interpreta TCP los datos entregados por la aplicación?",
          "answers": [
            "Como una serie de datagramas IP completos",
            "Como un flujo de bytes",
            "Como una secuencia de mensajes indivisibles",
            "Como bloques de longitud fija"
          ],
          "correct": 1
        },
        {
          "question": "¿Quién decide cómo agrupar o dividir los datos de aplicación en TCP?",
          "answers": [
            "El servidor de resolución de nombres",
            "El router de la red de destino",
            "El software del protocolo TCP",
            "El protocolo de enlace de datos"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué relación existe entre los espacios de puertos TCP y UDP?",
          "answers": [
            "Comparten una única tabla de conexiones",
            "Reservan los mismos puertos dinámicos para cada sesión",
            "Deben utilizar rangos de puertos disjuntos",
            "Pueden utilizar el mismo número de puerto"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué información distingue una conexión TCP de otra?",
          "answers": [
            "Las IP y los puertos de ambos extremos",
            "Los puertos de origen y destino exclusivamente",
            "La IP y el puerto del servidor exclusivamente",
            "Las IP de ambos extremos sin considerar puertos"
          ],
          "correct": 0
        },
        {
          "question": "¿Cómo se denomina la unidad de datos de TCP?",
          "answers": [
            "Trama",
            "Mensaje ICMP",
            "Segmento",
            "Datagrama UDP"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué mecanismo emplea TCP para el control de flujo extremo a extremo?",
          "answers": [
            "Ventana deslizante",
            "Asignación estática de intervalos de envío",
            "Reserva fija de ancho de banda",
            "Parada y espera obligatoria"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué valor puede alcanzar el tamaño máximo de la ventana de transmisión TCP?",
          "answers": [
            "Cero",
            "Como mínimo el tamaño de la cabecera TCP",
            "Como mínimo un segmento completo",
            "Como mínimo un octeto por segmento"
          ],
          "correct": 0
        },
        {
          "question": "¿A qué nivel se realizan los reconocimientos TCP?",
          "answers": [
            "A nivel de segmentos completos",
            "A nivel de datagramas IP",
            "A nivel de octetos",
            "A nivel de mensajes de aplicación"
          ],
          "correct": 2
        },
        {
          "question": "¿Cuántos flujos de datos independientes tiene una conexión TCP full-duplex?",
          "answers": [
            "Uno",
            "Cuatro",
            "Tres",
            "Dos"
          ],
          "correct": 3
        },
        {
          "question": "¿Cuántas ventanas se consideran en total en una conexión TCP full-duplex según el temario?",
          "answers": [
            "Ocho",
            "Cuatro",
            "Dos",
            "Seis"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué identifica el número de secuencia de un segmento TCP con datos?",
          "answers": [
            "El último octeto de sus datos",
            "El siguiente octeto esperado del otro extremo",
            "La posición del segmento dentro de la conexión",
            "El primer octeto de sus datos"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué indica el número de reconocimiento TCP?",
          "answers": [
            "El siguiente byte esperado",
            "El primer byte del último segmento recibido",
            "El último byte enviado por el receptor",
            "El número de segmentos recibidos correctamente"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué implica que los ACK de TCP sean acumulativos?",
          "answers": [
            "Reconocen cada segmento mediante un identificador propio",
            "Reconocen todos los bytes posteriores al indicado",
            "Reconocen únicamente el último segmento recibido",
            "Reconocen todos los bytes anteriores al indicado"
          ],
          "correct": 3
        },
        {
          "question": "¿Quién determina cómo tratar los segmentos TCP recibidos fuera de orden según el temario?",
          "answers": [
            "La implementación de TCP",
            "La aplicación que asigna los puertos",
            "El protocolo de acceso al medio físico",
            "El protocolo IP del router intermedio"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué permite detectar datos duplicados tras una retransmisión TCP?",
          "answers": [
            "Los tiempos de propagación medidos",
            "Los números de secuencia",
            "Los tamaños de ventana anunciados",
            "Los números de puerto de origen"
          ],
          "correct": 1
        },
        {
          "question": "¿Cuál es el objetivo del control de flujo TCP?",
          "answers": [
            "Adaptar el envío a la capacidad del receptor",
            "Reservar capacidad de enlace para cada conexión",
            "Garantizar un retardo constante en la red",
            "Adaptar el envío a la carga de los routers"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué representa RcvBuffer?",
          "answers": [
            "El tamaño máximo de un segmento TCP",
            "El tamaño del búfer TCP receptor",
            "La cantidad de datos pendientes de ACK",
            "El espacio libre actual del búfer receptor"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué representa RcvWindow?",
          "answers": [
            "El espacio ocupado por datos ya recibidos",
            "El espacio libre del búfer receptor",
            "La capacidad total del búfer receptor",
            "La cantidad de datos pendientes de retransmisión"
          ],
          "correct": 1
        },
        {
          "question": "¿Cómo comunica el receptor TCP el espacio libre de su búfer?",
          "answers": [
            "Mediante el campo de puntero urgente",
            "Mediante el campo de ventana de recepción",
            "Mediante el campo de longitud de cabecera",
            "Mediante el campo de número de secuencia"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué limita el emisor según la última RcvWindow anunciada?",
          "answers": [
            "Los datos recibidos y entregados a la aplicación",
            "Los datos enviados aún sin reconocer",
            "El número de conexiones abiertas con el receptor",
            "El total de datos enviados desde la apertura"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué problema causa un timeout TCP demasiado corto?",
          "answers": [
            "Retraso en la detección de conexiones cerradas",
            "Recuperación tardía de segmentos perdidos",
            "Incremento del tamaño del búfer receptor",
            "Retransmisiones innecesarias"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué problema causa un timeout TCP demasiado largo?",
          "answers": [
            "Reducción inmediata de la ventana receptora",
            "Reconocimientos duplicados en cada transmisión",
            "Retransmisiones prematuras de segmentos",
            "Reacción lenta ante pérdidas"
          ],
          "correct": 3
        },
        {
          "question": "¿Cómo se obtiene una muestra del RTT según el temario?",
          "answers": [
            "Midiendo el intervalo entre dos envíos consecutivos",
            "Midiendo el intervalo entre envío y ACK",
            "Midiendo el tiempo entre dos retransmisiones",
            "Midiendo el tiempo de procesamiento del receptor"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué método utiliza el temario para estimar el RTT?",
          "answers": [
            "Media aritmética de todas las muestras",
            "Máximo de los retardos de la conexión",
            "Media móvil ponderada",
            "Mediana de las últimas retransmisiones"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué ocurre con el peso de una muestra antigua en la estimación del RTT?",
          "answers": [
            "Se iguala al peso de la muestra más reciente",
            "Aumenta linealmente con cada muestra",
            "Permanece constante durante la conexión",
            "Disminuye exponencialmente"
          ],
          "correct": 3
        },
        {
          "question": "¿Cómo afecta una mayor variación del RTT al margen de seguridad del timeout?",
          "answers": [
            "Debe aumentar",
            "Debe eliminarse de la estimación",
            "Debe reducirse proporcionalmente",
            "Debe mantenerse fijo durante la conexión"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué dificultad presenta un ACK tras retransmitir un segmento?",
          "answers": [
            "No se puede determinar la longitud del segmento",
            "No se sabe qué copia reconoce",
            "No se conoce el puerto al que corresponde",
            "No se sabe qué ventana anunció el receptor"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué hace el algoritmo de Karn con el RTT de un segmento retransmitido?",
          "answers": [
            "Lo mide desde la primera transmisión",
            "Promedia los tiempos de todas las copias",
            "Lo ignora y aplica back-off",
            "Lo mide desde la última retransmisión"
          ],
          "correct": 2
        },
        {
          "question": "¿Cuándo deja de aplicarse el back-off según el algoritmo de Karn descrito?",
          "answers": [
            "Al transmitir con éxito en el primer intento",
            "Al enviar un segmento por segunda vez",
            "Al reducirse a cero la ventana de recepción",
            "Al recibir cualquier ACK de un segmento retransmitido"
          ],
          "correct": 0
        }
      ]
    },
    {
      "id": "t11-3",
      "nombre": "Test T11.3 - Control de congestión y cabecera TCP",
      "preguntas": [
        {
          "question": "¿Dónde se origina la congestión descrita en TCP?",
          "answers": [
            "En la negociación de opciones TCP",
            "En los búferes de aplicación del emisor",
            "En la asignación de puertos del receptor",
            "En los nodos de conmutación sobrecargados"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué efecto tiene el desbordamiento de los búferes de los routers?",
          "answers": [
            "Disminución de las retransmisiones",
            "Aumento de la ventana receptora",
            "Reducción del RTT",
            "Pérdida de paquetes"
          ],
          "correct": 3
        },
        {
          "question": "¿Por qué aumentan los retardos durante la congestión?",
          "answers": [
            "Por el cálculo de la pseudocabecera",
            "Por la acumulación de paquetes en colas",
            "Por la asignación dinámica de puertos",
            "Por la negociación del tamaño de segmento"
          ],
          "correct": 1
        },
        {
          "question": "¿Cómo pueden afectar las retransmisiones a una red congestionada?",
          "answers": [
            "Pueden reducir la carga de la red",
            "Pueden aumentar la ventana del receptor",
            "Pueden ampliar el búfer de los routers",
            "Pueden agravar la congestión"
          ],
          "correct": 3
        },
        {
          "question": "¿Cómo contribuye TCP a aliviar la congestión?",
          "answers": [
            "Reduciendo la inyección de segmentos",
            "Reduciendo el intervalo de retransmisión",
            "Incrementando el tamaño de los segmentos",
            "Ampliando la ventana de recepción"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué determina la ventana de transmisión permitida?",
          "answers": [
            "El mínimo de las ventanas de recepción y congestión",
            "La diferencia entre las ventanas de recepción y congestión",
            "El máximo de las ventanas de recepción y congestión",
            "La suma de las ventanas de recepción y congestión"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué indica el vencimiento del timeout en el control de congestión?",
          "answers": [
            "Una negociación correcta del MSS",
            "Una ampliación del búfer receptor",
            "Un posible evento de pérdida",
            "Una confirmación de entrega de datos"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué valor inicial toma CongWin en Slow Start según el algoritmo del temario?",
          "answers": [
            "La mitad de la ventana receptora",
            "1 segmento",
            "2 segmentos",
            "El tamaño de la ventana receptora"
          ],
          "correct": 1
        },
        {
          "question": "¿Cómo aumenta CongWin durante Slow Start?",
          "answers": [
            "Una unidad por cada RTT completo",
            "Una unidad por cada ACK duplicado",
            "Una unidad por segmento reconocido",
            "Una unidad por cada timeout vencido"
          ],
          "correct": 2
        },
        {
          "question": "¿Cómo evoluciona la ventana de congestión por RTT durante Slow Start?",
          "answers": [
            "Exponencialmente",
            "Linealmente",
            "De forma constante",
            "De forma logarítmica"
          ],
          "correct": 0
        },
        {
          "question": "¿Cuál es el umbral inicial de Slow Start según el temario?",
          "answers": [
            "El tamaño de la ventana de recepción",
            "El doble de la ventana de recepción",
            "La mitad de la ventana de recepción",
            "La mitad del tamaño máximo de segmento"
          ],
          "correct": 2
        },
        {
          "question": "¿Cuándo termina Slow Start según el algoritmo presentado?",
          "answers": [
            "Al superar el umbral o detectar una pérdida",
            "Al recibir el primer ACK de la conexión",
            "Al alcanzar la mitad del umbral establecido",
            "Al completar cada intervalo de RTT"
          ],
          "correct": 0
        },
        {
          "question": "¿Cómo crece CongWin en Congestion Avoidance?",
          "answers": [
            "Al doble de su valor por RTT",
            "Dos unidades por segmento reconocido",
            "Una unidad por RTT",
            "Una unidad por segmento enviado"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué significa AIMD?",
          "answers": [
            "Incremento aditivo y decremento aditivo",
            "Incremento multiplicativo y decremento multiplicativo",
            "Incremento multiplicativo y decremento aditivo",
            "Incremento aditivo y decremento multiplicativo"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué valor toma el umbral tras una pérdida según el algoritmo de Congestion Avoidance?",
          "answers": [
            "El doble de la ventana receptora",
            "El doble de CongWin",
            "La mitad de la ventana receptora",
            "La mitad de CongWin"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué técnica aplica TCP Reno tras tres ACK duplicados en lugar de reiniciar Slow Start?",
          "answers": [
            "Renegociación de la ventana receptora",
            "Back-off exponencial del timeout",
            "Fast Recovery",
            "Congestion Slow Start"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué evento de pérdida destaca el temario para TCP Tahoe?",
          "answers": [
            "La activación del indicador PUSH",
            "El vencimiento del timeout",
            "La negociación de un nuevo MSS",
            "La recepción de un ACK válido"
          ],
          "correct": 1
        },
        {
          "question": "¿Dónde se encapsula el segmento TCP?",
          "answers": [
            "En el campo de opciones del datagrama IP",
            "En la cabecera de la trama de enlace",
            "En la cabecera del datagrama IP",
            "En el campo de datos del datagrama IP"
          ],
          "correct": 3
        },
        {
          "question": "¿En qué unidades se expresa el campo longc de TCP?",
          "answers": [
            "Palabras de 32 bits",
            "Bloques de 64 bits",
            "Octetos de 8 bits",
            "Palabras de 16 bits"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué partes del segmento cubre el checksum TCP?",
          "answers": [
            "Solo los datos de aplicación",
            "Cabecera IP y opciones TCP exclusivamente",
            "Cabecera y datos",
            "Solo la cabecera TCP"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué información adicional se utiliza al calcular el checksum TCP?",
          "answers": [
            "La cabecera de la trama",
            "La ventana de congestión",
            "El búfer del receptor",
            "La pseudocabecera"
          ],
          "correct": 3
        },
        {
          "question": "¿Para qué se utiliza el campo de opciones TCP?",
          "answers": [
            "Para indicar el final de los datos urgentes",
            "Para negociar parámetros de la conexión",
            "Para almacenar el checksum del segmento",
            "Para identificar los datos ya reconocidos"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué parámetro puede negociarse mediante opciones al establecer una conexión TCP?",
          "answers": [
            "RTT estimado",
            "Umbral de congestión",
            "CongWin",
            "MSS"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué bit indica que el número de reconocimiento es válido?",
          "answers": [
            "ACK",
            "URG",
            "SYN",
            "PSH"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué bit valida el puntero a datos urgentes?",
          "answers": [
            "RST",
            "FIN",
            "URG",
            "ACK"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué indica el puntero a datos urgentes?",
          "answers": [
            "Dónde comienza la ventana de recepción",
            "Dónde finaliza el segmento anterior",
            "Dónde finalizan los datos urgentes",
            "Dónde comienza la cabecera TCP"
          ],
          "correct": 2
        },
        {
          "question": "¿Cómo se transportan los datos urgentes en TCP?",
          "answers": [
            "En una conexión UDP independiente",
            "En el campo reservado de la cabecera",
            "Entre los datos del segmento",
            "En las opciones del datagrama IP"
          ],
          "correct": 2
        },
        {
          "question": "¿De qué depende la forma de notificar los datos urgentes a la aplicación?",
          "answers": [
            "Del sistema operativo",
            "Del valor del checksum del segmento",
            "Del tamaño de la ventana de congestión",
            "Del protocolo de encaminamiento utilizado"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué permite la operación PUSH en el emisor TCP?",
          "answers": [
            "Aumentar el MSS durante cada transmisión",
            "Enviar los datos acumulados sin esperar al MSS",
            "Enviar datos sin establecer una conexión TCP",
            "Retransmitir todos los datos pendientes de ACK"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué debe hacer el TCP receptor ante una operación PUSH?",
          "answers": [
            "Retener los datos hasta recibir un segmento FIN",
            "Solicitar la retransmisión de los datos acumulados",
            "Esperar a llenar completamente el búfer receptor",
            "Entregar los datos a la aplicación cuanto antes"
          ],
          "correct": 3
        }
      ]
    },
    {
      "id": "t11-4",
      "nombre": "Test T11.4 - Establecimiento y cierre de conexiones TCP",
      "preguntas": [
        {
          "question": "¿Qué finalidad tiene la sincronización inicial de una conexión TCP?",
          "answers": [
            "Verificar la integridad de todos los datagramas",
            "Preparar un diálogo fiable entre extremos",
            "Reservar ancho de banda en los routers",
            "Determinar la ruta IP de menor coste"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué ocurre con los recursos reservados al establecer una conexión tras su cierre?",
          "answers": [
            "Se transfieren a la siguiente conexión",
            "Se liberan",
            "Se asignan al puerto del otro extremo",
            "Se mantienen hasta reiniciar el equipo"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué caracteriza a una apertura pasiva TCP?",
          "answers": [
            "Confirmar el cierre de una conexión",
            "Enviar una solicitud de conexión",
            "Retransmitir una solicitud de cierre",
            "Esperar una solicitud de conexión"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué caracteriza a una apertura activa TCP?",
          "answers": [
            "Confirmar datos de una conexión anterior",
            "Esperar solicitudes en un puerto local",
            "Aceptar una petición de cierre remoto",
            "Solicitar el establecimiento de conexión"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué tipo de puerto utiliza normalmente el extremo que realiza una apertura pasiva en una aplicación servidor?",
          "answers": [
            "Un puerto asignado dinámicamente",
            "Un puerto bien conocido",
            "Un puerto reservado para otra conexión",
            "Un puerto elegido por el cliente remoto"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué tipo de puerto utiliza típicamente el cliente al realizar una apertura activa?",
          "answers": [
            "Un puerto fijo común a todos los clientes",
            "El puerto de escucha de su servicio local",
            "El puerto bien conocido del servidor",
            "Un puerto asignado dinámicamente"
          ],
          "correct": 3
        },
        {
          "question": "¿Por qué pueden aparecer segmentos duplicados durante una comunicación TCP?",
          "answers": [
            "Por el cierre independiente de cada sentido",
            "Por la negociación del tamaño de ventana",
            "Por la selección de puertos bien conocidos",
            "Por temporizadores y retardos no acotados"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué se hace con un duplicado de establecimiento perteneciente a una conexión activa?",
          "answers": [
            "Se descarta",
            "Se reinicia la conexión",
            "Se cambia el número de secuencia inicial",
            "Se establece una segunda conexión"
          ],
          "correct": 0
        },
        {
          "question": "¿Cuándo puede causar problemas un duplicado de datos de una conexión activa?",
          "answers": [
            "Cuando se confirma la recepción de un FIN",
            "Cuando cambia el tamaño de la cabecera IP",
            "Cuando se repiten los números de secuencia",
            "Cuando se reduce el tamaño de la ventana de envío"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué campo IP limita la permanencia de los datagramas en la red según el temario?",
          "answers": [
            "TTL",
            "Desplazamiento de fragmento",
            "Longitud total",
            "Identificación"
          ],
          "correct": 0
        },
        {
          "question": "¿Cuántos valores distintos permite el espacio de números de secuencia TCP?",
          "answers": [
            "2^16",
            "2^24",
            "2^64",
            "2^32"
          ],
          "correct": 3
        },
        {
          "question": "¿En qué caso puede aceptarse erróneamente un duplicado de datos de una conexión anterior?",
          "answers": [
            "Distinto identificador y secuencia fuera de la ventana receptora",
            "Mismo identificador y secuencia dentro de la ventana receptora",
            "Distinto identificador y secuencia dentro de la ventana receptora",
            "Mismo identificador y secuencia fuera de la ventana receptora"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué medida reduce el riesgo de confundir datos de conexiones TCP sucesivas?",
          "answers": [
            "Elegir aleatoriamente la secuencia inicial",
            "Mantener fijo el tamaño de la ventana",
            "Seleccionar siempre el mismo puerto local",
            "Reutilizar siempre la secuencia inicial"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué problema presenta el protocolo de establecimiento a dos bandas?",
          "answers": [
            "No permite distinguir los puertos de origen y destino",
            "No permite liberar los recursos de una conexión activa",
            "Impide la transmisión de datos en ambos sentidos",
            "Puede aceptar una solicitud antigua retrasada"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué información se reconoce en el protocolo a tres bandas para sincronizar ambos extremos?",
          "answers": [
            "Los tamaños de las cabeceras de transporte",
            "Los valores de los temporizadores de cierre",
            "Los tamaños máximos de los datagramas IP",
            "Los números de secuencia iniciales"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué segmento inicia normalmente el establecimiento TCP?",
          "answers": [
            "FIN",
            "ACK",
            "RST",
            "SYN"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué combinación de bits utiliza el servidor al responder a un SYN en el establecimiento normal?",
          "answers": [
            "PSH y ACK",
            "RST y ACK",
            "FIN y ACK",
            "SYN y ACK"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué segmento completa normalmente el establecimiento a tres bandas?",
          "answers": [
            "SYN",
            "FIN",
            "RST",
            "ACK"
          ],
          "correct": 3
        },
        {
          "question": "Si un extremo recibe un SYN con número de secuencia n, ¿qué reconocimiento envía en la respuesta normal?",
          "answers": [
            "n - 1",
            "n + 1",
            "n + 2",
            "n"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué debe hacer un extremo ante un SYN+ACK inesperado que corresponde a una conexión inexistente, según el esquema del temario?",
          "answers": [
            "Enviar un RST",
            "Confirmar el establecimiento",
            "Repetir el SYN original",
            "Enviar un FIN"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué bit solicita el cierre ordenado de un sentido de la conexión TCP?",
          "answers": [
            "FIN",
            "SYN",
            "RST",
            "URG"
          ],
          "correct": 0
        },
        {
          "question": "¿Por qué se asigna un número de secuencia al FIN?",
          "answers": [
            "Para reiniciar la numeración de los datos",
            "Para negociar otro puerto de destino",
            "Para modificar el tamaño de la ventana",
            "Para evitar una entrega desordenada"
          ],
          "correct": 3
        },
        {
          "question": "¿Cómo se cierran los dos sentidos de una conexión TCP ordenada?",
          "answers": [
            "Mediante un único FIN obligatorio",
            "Mediante un RST simultáneo",
            "Al recibir el primer ACK de datos",
            "De forma independiente"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué puede hacer un extremo que ha recibido un FIN pero aún no ha cerrado su propio sentido de envío?",
          "answers": [
            "Iniciar otra conexión con el mismo FIN",
            "Enviar los datos pendientes",
            "Reiniciar los números de secuencia de la conexión",
            "Descartar todos los reconocimientos recibidos"
          ],
          "correct": 1
        },
        {
          "question": "¿Por qué no puede garantizarse absolutamente un cierre ordenado mediante intercambio de mensajes?",
          "answers": [
            "Puede cambiar el puerto bien conocido del servidor",
            "Puede negociarse una ventana de tamaño diferente",
            "Puede perderse el último reconocimiento",
            "Puede aumentar el número de secuencia inicial"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué mecanismo se utiliza para gestionar la pérdida de mensajes durante el cierre TCP?",
          "answers": [
            "Temporizadores de cierre",
            "Selección de otra dirección de destino",
            "Negociación de puertos dinámicos",
            "Aumento de la ventana de congestión"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué situación puede originar una conexión semiabierta según el temario?",
          "answers": [
            "La negociación del tamaño máximo de segmento",
            "La apertura pasiva de un puerto de escucha",
            "La recepción normal de un ACK de datos",
            "La caída inesperada de uno de los hosts"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué mecanismo propone el temario para detectar conexiones semiabiertas tras la caída de un host?",
          "answers": [
            "Temporizadores de inactividad e intercambio de ACK",
            "Aumento del tamaño de segmento y envío de PSH",
            "Reducción del tamaño de ventana y envío de FIN",
            "Renegociación de puertos y envío de SYN"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué comprueba el receptor antes de aceptar un RST en el cierre abrupto descrito?",
          "answers": [
            "Secuencia y reconocimiento",
            "TTL y longitud de la cabecera IP",
            "Puerto de escucha y tamaño de ventana",
            "Tamaño máximo de segmento y datos urgentes"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué efecto tiene un RST aceptado sobre los sentidos de comunicación?",
          "answers": [
            "Cierra únicamente el sentido de envío local",
            "Cierra únicamente el sentido de recepción local",
            "Mantiene ambos sentidos hasta recibir dos FIN",
            "Aborta ambos sentidos"
          ],
          "correct": 3
        }
      ]
    },
    {
      "id": "t11-5",
      "nombre": "Test T11.5 - Política de seguridad y tipos de ataque",
      "preguntas": [
        {
          "question": "¿Qué objetivo tiene el diseño de un sistema de seguridad?",
          "answers": [
            "Centralizar todos los servicios de red",
            "Reducir el número de protocolos activos",
            "Cerrar las posibles vías de ataque",
            "Aumentar la capacidad de los enlaces"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué información resulta útil durante el reconocimiento previo de una red?",
          "answers": [
            "Exclusivamente los tamaños de las tramas",
            "Solamente las métricas de congestión",
            "Únicamente los puertos de origen TCP",
            "Topología, rangos IP y sistemas operativos"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué función desempeña CERT/CC según el temario?",
          "answers": [
            "Informar sobre técnicas de ataque y novedades",
            "Asignar certificados a todos los usuarios",
            "Gestionar las direcciones IP de Internet",
            "Administrar las ACL de redes corporativas"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué medida corresponde al nivel de seguridad del sistema operativo?",
          "answers": [
            "Filtrado perimetral de paquetes",
            "Selección de rutas entre redes",
            "Permisos de archivos",
            "Asignación de puertos de transporte"
          ],
          "correct": 2
        },
        {
          "question": "¿Dónde deben reflejarse las medidas de seguridad de los distintos niveles?",
          "answers": [
            "En el registro de conexiones TCP",
            "En la configuración del servidor DNS",
            "En la política de seguridad",
            "En la tabla de encaminamiento"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué herramienta se asocia a la fase de monitorizar y reaccionar?",
          "answers": [
            "VPN",
            "IDS",
            "ACL",
            "PKI"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué actividad corresponde a la fase de comprobación de la seguridad?",
          "answers": [
            "Establecimiento de túneles cifrados",
            "Asignación de permisos a usuarios",
            "Escaneo de vulnerabilidades",
            "Emisión de certificados digitales"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué caracteriza al sniffing pasivo?",
          "answers": [
            "Suplantación de nombres mediante respuestas DNS",
            "Saturación de servicios mediante conexiones TCP",
            "Escucha del tráfico sin interferir en la conexión",
            "Alteración de rutas mediante mensajes de control"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué pretende identificar un barrido de puertos?",
          "answers": [
            "Permisos locales de los usuarios",
            "Rutas alternativas hacia el destino",
            "Certificados instalados en el sistema",
            "Servicios abiertos TCP y UDP"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué medida ayuda a proteger frente a la explotación de errores de software?",
          "answers": [
            "Aumentar el número de puertos abiertos",
            "Actualizar los servicios con parches",
            "Desactivar los registros de actividad",
            "Ampliar la confianza entre equipos"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué se denomina exploit en el temario?",
          "answers": [
            "Registro de los accesos realizados a un servicio",
            "Código o secuencia que aprovecha una vulnerabilidad",
            "Mecanismo de autenticación entre equipos remotos",
            "Programa destinado a verificar firmas digitales"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué defecto puede facilitar un desbordamiento de pila?",
          "answers": [
            "No comprobar la longitud de los datos de entrada",
            "No actualizar las métricas de encaminamiento",
            "No renovar periódicamente los certificados digitales",
            "No limitar la duración de las conexiones inactivas"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué caracteriza a un caballo de Troya?",
          "answers": [
            "Se presenta como un programa distinto del que realmente es",
            "Se dedica a identificar los puertos abiertos de un servidor",
            "Se basa en modificar las rutas anunciadas por los routers",
            "Se limita a observar el tráfico de una conexión existente"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué medida permite detectar modificaciones no autorizadas de aplicaciones?",
          "answers": [
            "Comprobar la integridad de los ficheros",
            "Ampliar el tiempo de vida de la caché DNS",
            "Cambiar las métricas de los protocolos de routing",
            "Aumentar la ventana de recepción TCP"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué distingue a un ataque dirigido por datos?",
          "answers": [
            "Depende de modificar físicamente el cableado de red",
            "Se activa al interpretar los datos recibidos",
            "Requiere mantener una sesión interactiva con la víctima",
            "Exige establecer una relación de confianza entre hosts"
          ],
          "correct": 1
        },
        {
          "question": "¿Cuál es el objetivo principal de una denegación de servicio?",
          "answers": [
            "Impedir el acceso de usuarios legítimos",
            "Interceptar una sesión ya autenticada",
            "Modificar la identidad de un servidor DNS",
            "Obtener las contraseñas de los usuarios"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué recurso se agota típicamente en un ataque SYN Flooding?",
          "answers": [
            "Entradas de la caché de nombres DNS",
            "Conexiones TCP medio abiertas",
            "Certificados de autenticación del servidor",
            "Permisos de acceso al sistema de archivos"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué servicio se intenta saturar mediante mail bombing?",
          "answers": [
            "DNS",
            "SSH",
            "FTP",
            "SMTP"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué protocolos distinguen los ataques Smurf y Fraggle, respectivamente?",
          "answers": [
            "ICMP y UDP",
            "UDP y TCP",
            "TCP e ICMP",
            "UDP e ICMP"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué medida contempla el temario ante la saturación del ancho de banda de un enlace?",
          "answers": [
            "Aumentar la confianza entre hosts",
            "Ampliar la caché de resolución DNS",
            "Modificar los permisos de archivos",
            "Aplicar QoS en el enlace"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué aprovecha principalmente la ingeniería social?",
          "answers": [
            "Los fallos de encaminamiento dinámico",
            "Los errores de fragmentación IP",
            "La gestión de ventanas TCP",
            "La confianza de los usuarios"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué medida protege directamente frente al acceso físico no autorizado?",
          "answers": [
            "Restringir el acceso a los servidores",
            "Cifrar las consultas de aplicaciones remotas",
            "Filtrar los puertos de transporte abiertos",
            "Verificar los certificados de los servicios"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué práctica favorece la adivinación de contraseñas?",
          "answers": [
            "Mantener contraseñas por defecto",
            "Actualizar los servicios instalados",
            "Exigir autenticación a los usuarios",
            "Revisar los permisos de las cuentas"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué concepto describe la suplantación de la identidad de otro sistema?",
          "answers": [
            "Sniffing",
            "Port scanning",
            "Spoofing",
            "Mail bombing"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué asociación se altera en ARP Spoofing?",
          "answers": [
            "Puerto UDP y dirección de red",
            "Dirección MAC y número de secuencia",
            "Dirección IP y dirección MAC",
            "Nombre DNS y puerto TCP"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué información se falsifica en DNS Spoofing?",
          "answers": [
            "El tamaño de la ventana TCP",
            "La resolución de nombres",
            "El estado de las conexiones TCP",
            "La longitud de los fragmentos IP"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué riesgo presenta la confianza transitiva entre hosts?",
          "answers": [
            "Propagar el acceso indebido a otros equipos de confianza",
            "Impedir el intercambio de datos entre equipos autenticados",
            "Bloquear la resolución de nombres de equipos remotos",
            "Aumentar el número de retransmisiones en los enlaces"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué caracteriza al hijacking de una conexión?",
          "answers": [
            "Tomar el control de una sesión ya autenticada",
            "Saturar el servidor con solicitudes de conexión nuevas",
            "Alterar los permisos locales antes de iniciar una sesión",
            "Descubrir servicios antes de iniciar una conexión"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué medida propone el temario frente al abuso del enrutamiento fuente?",
          "answers": [
            "Aumentar el tiempo de espera de las conexiones",
            "Deshabilitar dicha opción en el router",
            "Permitir mensajes de redirección de cualquier origen",
            "Activar relaciones de confianza entre los hosts"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué efecto puede tener un mensaje ICMP Redirect malicioso?",
          "answers": [
            "Alterar la ruta hacia un destino",
            "Cambiar el puerto de escucha de un servicio",
            "Invalidar el certificado digital de una aplicación",
            "Modificar los permisos de un archivo remoto"
          ],
          "correct": 0
        }
      ]
    },
    {
      "id": "t11-6",
      "nombre": "Test T11.6 - VPN, IPsec y protocolos seguros",
      "preguntas": [
        {
          "question": "¿Qué permite un túnel de comunicaciones?",
          "answers": [
            "Asignar puertos a las aplicaciones",
            "Negociar ventanas de recepción TCP",
            "Transportar un protocolo sobre otro",
            "Resolver nombres de equipos remotos"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué infraestructura utiliza normalmente una VPN?",
          "answers": [
            "Una infraestructura pública compartida",
            "Una red local sin interconexión",
            "Un enlace dedicado por cada usuario",
            "Una infraestructura física exclusiva"
          ],
          "correct": 0
        },
        {
          "question": "¿Cómo se relaciona el direccionamiento privado de una VPN con el del ISP?",
          "answers": [
            "Es independiente",
            "Se integra en su tabla local",
            "Se asigna mediante sus rutas públicas",
            "Es necesariamente idéntico"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué técnica permite transportar paquetes privados por una red pública?",
          "answers": [
            "Fragmentación",
            "Encapsulación",
            "Multiplexación de puertos",
            "Resolución de nombres"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué tipos de extremos pueden conectar los túneles VPN descritos?",
          "answers": [
            "Sólo routers del mismo enlace",
            "Sólo servidores de nombres",
            "Usuarios u oficinas remotas",
            "Equipos de una única LAN física"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué diferencia una VPN de una infraestructura privada dedicada?",
          "answers": [
            "Utiliza únicamente circuitos reservados",
            "Puede simularla sobre una red compartida",
            "Necesita enlaces físicos exclusivos",
            "Requiere un medio físico independiente"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué protocolos dieron origen a L2TP?",
          "answers": [
            "AH e IKE",
            "SSL y TLS",
            "GRE y ESP",
            "L2F y PPTP"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué característica comparten L2TP y GRE por sí solos?",
          "answers": [
            "No proporcionan cifrado",
            "Cifran la cabecera IP original",
            "Autentican mediante certificados",
            "Sólo admiten tráfico TCP"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué protocolo de túnel se describe como multiprotocolo y compatible con multicast?",
          "answers": [
            "AH",
            "GRE",
            "TLS",
            "ESP"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué protocolo se presenta como estándar abierto de seguridad IP?",
          "answers": [
            "PPTP",
            "IPsec",
            "L2F",
            "GRE"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué relación tiene IPsec con los algoritmos de cifrado?",
          "answers": [
            "Es independiente del algoritmo",
            "Requiere un algoritmo fijo",
            "Utiliza únicamente cifrado DES",
            "Depende del algoritmo de transporte"
          ],
          "correct": 0
        },
        {
          "question": "¿Cómo se integra IPsec en las redes existentes según su diseño?",
          "answers": [
            "Modificando todas las aplicaciones",
            "De forma transparente",
            "Sustituyendo el protocolo IP",
            "Eliminando el nivel de transporte"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué protocolo IPsec verifica el origen y la integridad del datagrama?",
          "answers": [
            "GRE",
            "AH",
            "L2TP",
            "IKE"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué servicio aporta ESP para impedir que terceros interpreten el contenido?",
          "answers": [
            "Control de acceso físico",
            "Confidencialidad",
            "Resolución de direcciones",
            "Control de congestión"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué función adicional puede incorporar ESP según el temario?",
          "answers": [
            "Asignación dinámica de IP",
            "Autenticación",
            "Detección de rutas alternativas",
            "Traducción de direcciones"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué mecanismo se asocia a AH para verificar la autenticidad?",
          "answers": [
            "Código de fragmentación IP",
            "Checksum UDP",
            "Número de secuencia TCP",
            "MAC criptográfico"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué protocolo se relaciona con la gestión de asociaciones de seguridad y claves?",
          "answers": [
            "SOCKS",
            "ISAKMP",
            "GRE",
            "L2TP"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué significa la sigla IKE?",
          "answers": [
            "Internet Key Exchange",
            "Internet Key Enforcement",
            "Internet Kernel Encryption",
            "Integrated Key Encapsulation"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué algoritmo se menciona en relación con el intercambio de claves de IPsec?",
          "answers": [
            "Diffie-Hellman",
            "AIMD",
            "Karn",
            "Slow Start"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué ventaja ofrece desplegar IPsec en pasarelas de seguridad para una VPN entre oficinas?",
          "answers": [
            "Impide utilizar redes públicas",
            "Elimina la necesidad de encapsular",
            "Suprime el direccionamiento privado",
            "Evita modificar los hosts finales"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué protocolos seguros se presentan como independientes del protocolo de aplicación?",
          "answers": [
            "SSH y Telnet",
            "GRE y L2TP",
            "SSL y TLS",
            "RSH y RLOGIN"
          ],
          "correct": 2
        },
        {
          "question": "¿Sobre qué interfaz de programación sitúa el temario SSL y TLS?",
          "answers": [
            "Interfaz de acceso al medio",
            "Interfaz de resolución ARP",
            "BSD Sockets",
            "Tabla de encaminamiento IP"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué servicios de seguridad ofrecen SSL y TLS según el temario?",
          "answers": [
            "Compresión y asignación de IP",
            "Cifrado y autenticación",
            "Encaminamiento y fragmentación",
            "Filtrado y traducción de puertos"
          ],
          "correct": 1
        },
        {
          "question": "¿En qué capa se sitúa Secure Shell en el temario?",
          "answers": [
            "Red",
            "Enlace",
            "Aplicación",
            "Física"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué problema de Telnet motivó inicialmente el desarrollo de SSH?",
          "answers": [
            "El envío inseguro de contraseñas",
            "La falta de direcciones de destino",
            "La ausencia de puertos de origen",
            "La fragmentación de sus cabeceras"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué tráfico puede transportar SSH mediante túneles según el temario?",
          "answers": [
            "Únicamente datagramas UDP",
            "Exclusivamente mensajes ICMP",
            "Tramas Ethernet sin encapsular",
            "Protocolos sobre TCP"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué puerto utiliza habitualmente SSH?",
          "answers": [
            "23",
            "21",
            "22",
            "25"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué información conserva el cliente SSH sobre los servidores conocidos?",
          "answers": [
            "Sus claves públicas",
            "Sus claves privadas",
            "Sus contraseñas locales",
            "Sus claves de sesión permanentes"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué decisión puede solicitar el cliente SSH en una primera conexión sin certificado?",
          "answers": [
            "Si confía en la clave del servidor",
            "Si modifica la clave privada remota",
            "Si desactiva el cifrado del servidor",
            "Si cambia el puerto de escucha remoto"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué componente de SSH se dedica a la autenticación del usuario?",
          "answers": [
            "SSH (servicio de túnel)",
            "SSH-USERAUTH",
            "SSH-TRANS",
            "SSH-CONN"
          ],
          "correct": 1
        }
      ]
    },
    {
      "id": "t11-7",
      "nombre": "Test T11.7 - Cortafuegos, ACL e inspección de estados",
      "preguntas": [
        {
          "question": "¿Qué objetivo tiene concentrar la seguridad perimetral en un único punto?",
          "answers": [
            "Delegar la inspección en los clientes",
            "Separar los servicios por protocolo",
            "Centralizar el control del tráfico",
            "Distribuir el filtrado entre todos los hosts"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué tráfico debe atravesar el punto de control perimetral descrito?",
          "answers": [
            "Solo el saliente hacia Internet",
            "El entrante y el saliente",
            "El interno entre equipos de la LAN",
            "Solo el entrante desde Internet"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué debe redactarse antes de analizar la topología de una red que se quiere proteger?",
          "answers": [
            "La tabla de sesiones activas",
            "La política de seguridad",
            "La lista de puertos abiertos",
            "El informe de vulnerabilidades"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué tarea precede a la auditoría en la metodología de seguridad descrita?",
          "answers": [
            "Conocer la estructura de la red",
            "Instalar las pasarelas de aplicación",
            "Modificar las reglas de filtrado",
            "Cerrar los servicios públicos"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué fichero permite consultar la asociación de servicios conocidos con puertos?",
          "answers": [
            "/etc/passwd",
            "/etc/hosts",
            "/etc/resolv.conf",
            "/etc/services"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué se comprueba al auditar la estructura de ficheros de un servidor?",
          "answers": [
            "La capacidad de encaminamiento",
            "La latencia de las conexiones",
            "La integridad del sistema",
            "La ocupación de los puertos TCP"
          ],
          "correct": 2
        },
        {
          "question": "¿Dónde se sitúa un cortafuegos perimetral?",
          "answers": [
            "Entre la red interna y la exterior",
            "Entre la aplicación y el transporte",
            "Entre dos procesos de un mismo host",
            "Entre el servidor y su almacenamiento"
          ],
          "correct": 0
        },
        {
          "question": "¿En qué se basa la decisión de reenviar paquetes en un cortafuegos?",
          "answers": [
            "En la velocidad de llegada del paquete",
            "En el orden de apertura de los puertos",
            "En criterios previamente establecidos",
            "En la carga del equipo de destino"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué velocidad de procesamiento recomienda el temario para evitar que el cortafuegos sea un cuello de botella?",
          "answers": [
            "Inferior a la del router de acceso",
            "Igual o superior a la del router",
            "Igual a la del servidor más lento",
            "Proporcional al número de clientes"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué debe tenerse en cuenta al diseñar un cortafuegos?",
          "answers": [
            "Los servicios y accesos necesarios",
            "Únicamente las conexiones entrantes",
            "Los servicios instalados en el router",
            "Únicamente los servicios públicos"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué funciones adicionales puede integrar un cortafuegos según el temario?",
          "answers": [
            "DNS y DHCP exclusivamente",
            "RTP y control de congestión",
            "NAT y proxy",
            "ARP y resolución inversa de nombres"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué información se utiliza en el filtrado a nivel de red?",
          "answers": [
            "Puertos TCP y tipo de conexión",
            "Números de secuencia y ventana TCP",
            "Direcciones IP e interfaz de entrada",
            "Contenido y comandos de aplicación"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué datos se emplean en el filtrado a nivel de transporte?",
          "answers": [
            "Direcciones IP e interfaz de llegada",
            "Contenido de los mensajes HTTP",
            "Nombres de dominio y registros DNS",
            "Puertos y tipo de conexión"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué distingue al filtrado a nivel de aplicación?",
          "answers": [
            "Examina datos y protocolos de aplicación",
            "Examina la interfaz física de entrada",
            "Examina únicamente la cabecera IP",
            "Examina los puertos sin guardar contexto"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué elemento se asocia al filtrado de aplicación en el temario?",
          "answers": [
            "Una pasarela de aplicación",
            "Una interfaz de router sin filtros",
            "Una lista de rutas estáticas",
            "Una tabla de resolución ARP"
          ],
          "correct": 0
        },
        {
          "question": "¿Cómo se ejecutan las órdenes de una ACL?",
          "answers": [
            "Secuencialmente",
            "En orden aleatorio",
            "Por orden de llegada de las sesiones",
            "En paralelo para todas las conexiones"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué acciones básicas contemplan las listas de acceso?",
          "answers": [
            "Accept y reset de TCP",
            "Permit y deny",
            "Open y close",
            "SYN y ACK"
          ],
          "correct": 1
        },
        {
          "question": "¿En qué puntos del router pueden aplicarse las ACL descritas?",
          "answers": [
            "En las aplicaciones del sistema final",
            "Solo en la entrada de la interfaz WAN",
            "En la entrada o salida de interfaces",
            "Solo en la salida de la interfaz LAN"
          ],
          "correct": 2
        },
        {
          "question": "¿Por qué suelen ser rápidas las ACL frente a otras técnicas de filtrado?",
          "answers": [
            "Analizan el contenido de cada aplicación",
            "Se ejecutan en el propio router",
            "Delegan las decisiones en un servidor externo",
            "Mantienen un historial de cada conexión"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué limitación tienen las ACL sin estado respecto al contexto?",
          "answers": [
            "Relacionan automáticamente conexiones de datos",
            "Procesan cada paquete de forma independiente",
            "Conservan el historial completo de cada sesión",
            "Evalúan el contenido de cada protocolo de aplicación"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué dificultad operativa atribuye el temario a las listas de acceso?",
          "answers": [
            "Aplicarlas a interfaces de salida",
            "Seguir su ejecución",
            "Identificar direcciones IP",
            "Distinguir puertos TCP y UDP"
          ],
          "correct": 1
        },
        {
          "question": "¿Dónde recomienda el temario colocar los filtros?",
          "answers": [
            "Siempre en el router más alejado",
            "Cerca del elemento que se protege",
            "Solo en los servidores de aplicaciones",
            "En el extremo externo de cada enlace"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué recomienda el temario respecto al filtrado repetido del mismo tráfico?",
          "answers": [
            "Aplicar siempre dos filtros consecutivos",
            "Duplicar las reglas en cada interfaz",
            "Filtrarlo en cada salto del recorrido",
            "Evitar filtrarlo más de una vez"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué problema puede surgir al permitir entradas solo a puertos conocidos?",
          "answers": [
            "Bloquear respuestas a puertos dinámicos",
            "Impedir la asignación de direcciones IP",
            "Modificar el protocolo de transporte usado",
            "Eliminar los puertos reservados del servidor"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué información mantiene un cortafuegos stateful para permitir tráfico posterior?",
          "answers": [
            "Un registro de rutas por cada usuario",
            "Una tabla de nombres de aplicaciones",
            "Una lista de direcciones MAC reservadas",
            "Una tabla de sesiones permitidas"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué protocolos de transporte contempla la tabla de sesiones descrita?",
          "answers": [
            "TCP y UDP",
            "IP y Ethernet exclusivamente",
            "UDP y ARP exclusivamente",
            "TCP e ICMP exclusivamente"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué combinación identifica el segmento inicial de una apertura TCP normal?",
          "answers": [
            "SYN=0 y ACK=0",
            "SYN=0 y ACK=1",
            "SYN=1 y ACK=0",
            "SYN=1 y ACK=1"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué hace el cortafuegos stateful al recibir el paquete inicial de una sesión permitida?",
          "answers": [
            "Crea una ruta estática hacia el cliente",
            "Registra la sesión en su tabla",
            "Elimina las reglas de esa interfaz",
            "Abre todos los puertos del servidor"
          ],
          "correct": 1
        },
        {
          "question": "¿Por qué puede fallar FTP activo si se prohíben nuevas conexiones desde el exterior?",
          "answers": [
            "El servidor inicia la conexión de datos",
            "El servidor responde por la conexión de control",
            "El cliente utiliza un puerto local no reservado",
            "El cliente inicia la conexión de control"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué característica de FTP pasivo facilita su uso con ese filtrado de conexiones entrantes?",
          "answers": [
            "El cliente inicia también la conexión de datos",
            "El servidor abre la conexión de datos hacia el cliente",
            "El canal de datos sustituye al canal de control",
            "El servidor inicia ambas conexiones TCP"
          ],
          "correct": 0
        }
      ]
    },
    {
      "id": "t11-8",
      "nombre": "Test T11.8 - Arquitecturas de cortafuegos y DMZ",
      "preguntas": [
        {
          "question": "¿Qué elemento realiza el filtrado de paquetes en un Screened Host?",
          "answers": [
            "El cliente de la red interna",
            "El router de filtrado",
            "La pasarela de aplicación",
            "El servidor proxy del bastión"
          ],
          "correct": 1
        },
        {
          "question": "¿A qué equipo puede dirigir el router Screened Host el tráfico entrante autorizado?",
          "answers": [
            "A cualquier servidor de gestión",
            "Al host bastión",
            "A cualquier estación interna",
            "Al router de la red remota"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué componente presta los servicios proxy en un Screened Host?",
          "answers": [
            "El conmutador interno",
            "El bastión",
            "El router exterior",
            "El cliente remoto"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué ventaja de implementación presenta Screened Host?",
          "answers": [
            "Es relativamente sencillo",
            "Requiere dos routers de filtrado",
            "Aísla el bastión en una DMZ",
            "Duplica las redes perimetrales"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué riesgo presenta un Screened Host si se compromete su bastión?",
          "answers": [
            "El tráfico se desvía a otro bastión",
            "La red interna queda expuesta",
            "El router interior aísla el ataque",
            "Se pierde únicamente la red DMZ"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué permite Screened Host cuando se justifica la conectividad transparente?",
          "answers": [
            "La sustitución del bastión por un cliente",
            "El paso directo de tráfico autorizado",
            "El acceso directo a todos los equipos",
            "La eliminación del filtrado del router"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué efecto tiene colocar el bastión fuera del router que protege la red interna?",
          "answers": [
            "Elimina la necesidad de filtrado",
            "Aumenta su exposición a ataques",
            "Reduce su exposición frente al router",
            "Convierte la red interna en zona pública"
          ],
          "correct": 1
        },
        {
          "question": "¿Por qué es arriesgado utilizar el bastión como router interior de una DMZ?",
          "answers": [
            "Impide separar las redes mediante IP",
            "Impide instalar servicios de aplicación",
            "Obliga a eliminar el router exterior",
            "Su compromiso afecta a la red interna"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué riesgo introduce el routing dinámico en una configuración perimetral inadecuada?",
          "answers": [
            "Usar la DMZ como red de tránsito",
            "Impedir toda comunicación entre routers",
            "Eliminar las rutas hacia redes externas",
            "Convertir los proxies en filtros físicos"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué caracteriza físicamente a un Dual-homed Gateway?",
          "answers": [
            "Dos routers y un bastión independiente",
            "Dos bastiones con una interfaz cada uno",
            "Un bastión con dos interfaces de red",
            "Un router con dos servidores proxy"
          ],
          "correct": 2
        },
        {
          "question": "¿A qué redes se conectan las interfaces de un Dual-homed Gateway?",
          "answers": [
            "A dos puertos del mismo servidor",
            "A dos redes diferentes",
            "A dos redes exclusivamente externas",
            "A dos segmentos de la misma LAN"
          ],
          "correct": 1
        },
        {
          "question": "¿Hasta qué capa puede filtrar el bastión de un Dual-homed Gateway?",
          "answers": [
            "Red",
            "Transporte",
            "Aplicación",
            "Enlace"
          ],
          "correct": 2
        },
        {
          "question": "¿Cómo se prestan los servicios en el modelo Dual-homed Gateway descrito?",
          "answers": [
            "Mediante rutas directas",
            "Mediante túneles obligatorios",
            "Mediante difusión de paquetes",
            "Mediante proxies"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué ventaja económica presenta Dual-homed Gateway?",
          "answers": [
            "Bajo coste de implementación",
            "Duplicación de servidores públicos",
            "Separación mediante dos cortafuegos",
            "Redundancia de routers exteriores"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué herramienta de Linux menciona el temario para filtrar paquetes en el bastión?",
          "answers": [
            "NFS",
            "SSH",
            "iptables",
            "swatch"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué arquitectura sitúa una DMZ entre dos routers?",
          "answers": [
            "Proxy de aplicación aislado",
            "Screened Subnet",
            "Screened Host",
            "Dual-homed Gateway"
          ],
          "correct": 1
        },
        {
          "question": "¿Dónde se sitúa el bastión en una Screened Subnet?",
          "answers": [
            "En una red externa remota",
            "En el enlace exterior a los routers",
            "En la red interna protegida",
            "En la DMZ"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué elementos filtran paquetes en una Screened Subnet?",
          "answers": [
            "Las pasarelas proxy exclusivamente",
            "Los routers",
            "Los servidores de correo",
            "Los clientes internos"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué inconveniente presenta Screened Subnet frente a Screened Host?",
          "answers": [
            "Imposibilidad de prestar servicios proxy",
            "Mayor coste y complejidad",
            "Ausencia de filtrado de paquetes",
            "Menor separación entre las redes"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué barrera permanece entre un bastión comprometido y la intranet en Screened Subnet?",
          "answers": [
            "El servidor DNS público",
            "El proxy del bastión comprometido",
            "El router interior",
            "El router exterior exclusivamente"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué ventaja aporta separar la DMZ de la red interna frente al sniffing desde el bastión?",
          "answers": [
            "Replica el tráfico interno en la DMZ",
            "Limita la observación del tráfico interno",
            "Permite capturar todas las tramas internas",
            "Hace innecesario el filtrado entre redes"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué otra denominación recibe la DMZ en el temario?",
          "answers": [
            "Virtual Private Network (VPN)",
            "Free Trade Zone (FTZ)",
            "Network Access Point (NAP)",
            "Local Area Network (LAN)"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué medida anti-spoofing se recomienda en el router perimetral?",
          "answers": [
            "Aceptar paquetes internos con destino externo",
            "Rechazar paquetes internos con destino externo",
            "Rechazar paquetes externos con origen interno",
            "Aceptar paquetes externos con origen interno"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué mensajes se recomienda no atender mediante respuesta en el router?",
          "answers": [
            "UDP de respuesta DNS",
            "TCP SYN-ACK",
            "ICMP Redirect",
            "ICMP Echo Reply"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué medida se recomienda para el acceso administrativo externo al router?",
          "answers": [
            "Compartir el acceso con servicios públicos",
            "Utilizar el mismo acceso que los clientes",
            "Deshabilitar Telnet",
            "Habilitar Telnet sin restricciones"
          ],
          "correct": 2
        },
        {
          "question": "¿Cómo se recomienda organizar el tráfico de gestión y de servicio?",
          "answers": [
            "Separarlo mediante direcciones o ubicación",
            "Mezclarlo en la misma sesión de usuario",
            "Redirigirlo al mismo servicio de aplicación",
            "Unificarlo en una única dirección pública"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué medida reduce la superficie de ataque de un bastión UNIX?",
          "answers": [
            "Deshabilitar servicios innecesarios",
            "Conservar ejecutables no esenciales",
            "Permitir conexiones administrativas por Telnet",
            "Habilitar todos los servicios disponibles"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué medida protege los sistemas de archivos del bastión cuando es posible?",
          "answers": [
            "Compartirlos mediante servicios remotos",
            "Montarlos en modo de solo lectura",
            "Montarlos con escritura para todos",
            "Desactivar la comprobación de integridad"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué limitación presentan los cortafuegos ante accesos por vías no controladas?",
          "answers": [
            "El filtrado se aplica también fuera del perímetro",
            "Las ACL se actualizan automáticamente",
            "El tráfico puede eludir su protección",
            "El bastión intercepta cualquier acceso remoto"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué contrapartida puede tener incorporar filtrado de aplicación y antivirus al cortafuegos?",
          "answers": [
            "La imposibilidad de configurar reglas",
            "La pérdida obligatoria de todos los proxies",
            "Una reducción de prestaciones",
            "La eliminación de la política de seguridad"
          ],
          "correct": 2
        }
      ]
    },
    {
      "id": "t11-9",
      "nombre": "Test T11.9 - Detección de intrusos y Honeypots",
      "preguntas": [
        {
          "question": "¿Por qué un IDS complementa a un cortafuegos?",
          "answers": [
            "Determina las rutas de los paquetes permitidos",
            "Sustituye las reglas de filtrado del cortafuegos",
            "Puede detectar ataques ocultos en tráfico permitido",
            "Cifra las conexiones admitidas por el cortafuegos"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué disponibilidad se considera deseable en un IDS?",
          "answers": [
            "Ejecución en horas punta",
            "Activación durante auditorías",
            "Arranque tras cada incidente",
            "Funcionamiento continuo"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué debe poder detectar un IDS al analizarse a sí mismo?",
          "answers": [
            "Errores de cifrado en aplicaciones remotas",
            "Cambios de dirección de los clientes DHCP",
            "Modificaciones realizadas por un atacante",
            "Cambios de ruta en todos los routers"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué consumo de recursos se busca en un IDS?",
          "answers": [
            "Equivalente al del cortafuegos",
            "Proporcional al número de usuarios",
            "El mínimo posible",
            "Constante para cualquier carga"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué capacidad facilita la adaptación de un IDS a cambios de usuarios y sistemas?",
          "answers": [
            "Aplicar siempre el mismo perfil de tráfico",
            "Reiniciar los sensores periódicamente",
            "Mantener una configuración invariable",
            "Aprender de su experiencia"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué significa CERT?",
          "answers": [
            "Computer Event Recovery Tool",
            "Computer Emergency Response Team",
            "Central Emergency Routing Team",
            "Computer Ethernet Response Terminal"
          ],
          "correct": 1
        },
        {
          "question": "¿En qué se basa la clasificación NIDS/HIDS?",
          "answers": [
            "En el modelo estadístico empleado",
            "En el tipo de alarma generada",
            "En la localización de la detección",
            "En la respuesta ante una intrusión"
          ],
          "correct": 2
        },
        {
          "question": "¿Dónde se sitúa el sensor de un NIDS?",
          "answers": [
            "En la consola de usuario",
            "En cada aplicación cliente",
            "En un segmento de red",
            "En cada proceso del servidor"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué ventaja de instalación presenta un NIDS?",
          "answers": [
            "No necesita sensores en los segmentos de red",
            "No requiere una consola de administración",
            "No requiere software adicional en cada servidor",
            "No necesita configuración de los sensores"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué limita la cobertura de un sensor NIDS?",
          "answers": [
            "El sistema operativo de cada cliente",
            "La cantidad de comandos registrados",
            "El segmento de red que observa",
            "El número de cuentas del servidor"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué dificultad presenta el tráfico cifrado para un NIDS que no lo descifra?",
          "answers": [
            "No puede identificar ningún protocolo de transporte",
            "No puede analizar su contenido",
            "No puede registrar ninguna dirección IP",
            "No puede observar la longitud de los paquetes"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué analiza un HIDS según el temario?",
          "answers": [
            "El tráfico de todos los segmentos",
            "Las rutas de los routers externos",
            "Las alarmas de todas las consolas",
            "La actividad sobre un servidor"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué información destaca el temario como ventaja de un HIDS?",
          "answers": [
            "Las rutas BGP anunciadas",
            "Las consultas de todos los clientes DNS",
            "Las tramas de todos los segmentos remotos",
            "Los comandos utilizados"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué modelo identifica secuencias de ataque previamente conocidas?",
          "answers": [
            "Detección de mal uso",
            "Detección por respuesta reactiva",
            "Detección de uso anómalo",
            "Detección por localización"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué referencia utiliza la detección de uso anómalo?",
          "answers": [
            "El comportamiento normal de la red",
            "El catálogo de exploits conocidos",
            "La lista de conexiones rechazadas",
            "La configuración de rutas estáticas"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué criterio puede utilizarse para construir un perfil de uso normal?",
          "answers": [
            "El nombre de la consola",
            "Las franjas horarias",
            "El formato de las alarmas",
            "El fabricante del cortafuegos"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué modelo permite identificar un barrido de puertos por desviación del uso habitual?",
          "answers": [
            "Filtrado estático por dirección IP",
            "Detección de uso anómalo",
            "Clasificación de sensores por localización",
            "Detección basada en exploits conocidos"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué hace un IDS pasivo al detectar una violación?",
          "answers": [
            "Rechaza la conexión mediante el cortafuegos",
            "Registra el evento y genera una alerta",
            "Cancela la sesión y modifica el filtrado",
            "Interrumpe el tráfico del segmento afectado"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué actuación caracteriza a un IDS reactivo?",
          "answers": [
            "Notificar la violación sin alterar la conexión",
            "Archivar el evento para revisión posterior",
            "Registrar una alarma sin intervenir",
            "Anular una sesión detectada como atacante"
          ],
          "correct": 3
        },
        {
          "question": "¿Puede un NIDS clasificarse también como reactivo?",
          "answers": [
            "No, solo los HIDS pueden ser reactivos",
            "No, los NIDS son siempre pasivos",
            "Sí, pero deja de ser un NIDS",
            "Sí, son criterios de clasificación distintos"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué componente del NIDS mantiene la base de datos de tipos de ataques en la arquitectura descrita?",
          "answers": [
            "El servidor protegido",
            "El router de acceso",
            "La consola de usuario",
            "El sensor IDS"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué componente gestiona los sensores remotos?",
          "answers": [
            "El sistema de administración IDS",
            "El cortafuegos del segmento observado",
            "El sistema experto de cada sensor",
            "El servidor objeto de monitorización"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué tarea corresponde a la administración central de un NIDS?",
          "answers": [
            "Ejecutar los comandos del servidor protegido",
            "Controlar las configuraciones de los sensores",
            "Descifrar todos los paquetes de la red",
            "Capturar directamente cada trama del segmento"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué tipo de sensor se asocia a la protección integrada de un conmutador?",
          "answers": [
            "Host Sensor",
            "Switch Sensor",
            "Router Sensor",
            "Firewall Sensor"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué tipo de sensor se orienta a proteger servidores y aplicaciones?",
          "answers": [
            "Firewall Sensor",
            "Switch Sensor",
            "Host Sensor",
            "Router Sensor"
          ],
          "correct": 2
        },
        {
          "question": "¿Cuál es la finalidad de un honeypot?",
          "answers": [
            "Distribuir las claves de autenticación",
            "Centralizar el filtrado de conexiones legítimas",
            "Aprender de la actividad de los atacantes",
            "Sustituir los servidores de producción"
          ],
          "correct": 2
        },
        {
          "question": "¿Cómo se monitoriza el acceso al honeypot en el modelo descrito?",
          "answers": [
            "Mediante un proxy que cifra las sesiones",
            "Mediante un servidor DNS que registra dominios",
            "Mediante un router que descarta las tramas",
            "Mediante un puente que registra paquetes"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué indicio de ataque al honeypot menciona el temario?",
          "answers": [
            "La renovación de una concesión DHCP",
            "La modificación de la estructura de archivos",
            "La actualización de una tabla de rutas",
            "La recepción de una consulta DNS habitual"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué información permite recomponer la traza del atacante en el honeypot?",
          "answers": [
            "El inventario de aplicaciones instaladas",
            "La tabla de rutas del servidor",
            "La secuencia de paquetes registrados",
            "La lista de usuarios autorizados"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué resultado puede obtenerse del análisis forense de un ataque nuevo al honeypot?",
          "answers": [
            "Una nueva concesión de dirección IP",
            "Una nueva ruta predeterminada",
            "Una nueva asociación de puertos NAT",
            "Una nueva regla de detección"
          ],
          "correct": 3
        }
      ]
    },
    {
      "id": "t11-10",
      "nombre": "Test T11.10 - Protección de sistemas, proxies y TCP Wrappers",
      "preguntas": [
        {
          "question": "¿Qué modificación de los archivos puede ocultar indicios de un ataque?",
          "answers": [
            "El tamaño de bloque",
            "La cuota de disco",
            "La fecha de acceso",
            "El tipo de partición"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué acción sobre los registros puede dificultar una investigación?",
          "answers": [
            "Aumentar el espacio de registro",
            "Rotar los logs periódicamente",
            "Archivar los logs en otro equipo",
            "Eliminar entradas de los logs"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué mecanismo de registro menciona el temario como susceptible de quedar invalidado por saturación de búfer?",
          "answers": [
            "syslog",
            "inetd",
            "SOCKS",
            "TCP Wrappers"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué medida permite recuperar información tras una pérdida de datos?",
          "answers": [
            "Actualizar las reglas de acceso",
            "Aplicar filtros de paquetes",
            "Comprobar los puertos abiertos",
            "Realizar copias de seguridad"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué comprobación ayuda a descubrir alteraciones del sistema?",
          "answers": [
            "La integridad del sistema",
            "La disponibilidad de direcciones",
            "La capacidad de la subred",
            "La latencia de los enlaces"
          ],
          "correct": 0
        },
        {
          "question": "¿Cómo recomienda el temario conservar los logs para facilitar su análisis?",
          "answers": [
            "En un único fichero temporal",
            "En una única sesión de usuario",
            "En el directorio de cada cliente",
            "En diferentes localizaciones"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué fichero se menciona para configurar el registro mediante syslog?",
          "answers": [
            "/etc/syslog.conf",
            "/etc/hosts.allow",
            "/etc/hosts.deny",
            "/etc/inetd.conf"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué medida aborda directamente vulnerabilidades conocidas del software?",
          "answers": [
            "Modificar los tiempos de conexión",
            "Ampliar la capacidad del disco",
            "Cambiar los puertos de escucha",
            "Aplicar parches adecuados"
          ],
          "correct": 3
        },
        {
          "question": "¿En qué nivel actúan los envolventes descritos para proteger el sistema operativo?",
          "answers": [
            "Red",
            "Aplicación",
            "Enlace",
            "Transporte"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué ventaja ofrecen los envolventes cuando no se dispone del código fuente del servicio?",
          "answers": [
            "Reescribir su código de red",
            "Modificar sus funciones internas",
            "Recompilar el servicio original",
            "Añadir controles de seguridad"
          ],
          "correct": 3
        },
        {
          "question": "¿Dónde se encapsula la lógica de seguridad al utilizar un envolvente?",
          "answers": [
            "En el núcleo del servicio",
            "En el controlador de red",
            "En el cliente de la aplicación",
            "En el propio envolvente"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué permite la separación entre el envolvente y el programa envuelto?",
          "answers": [
            "Actualizar ambos obligatoriamente a la vez",
            "Actualizar ambos por separado",
            "Compartir siempre el mismo código fuente",
            "Ejecutar ambos como un único programa"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué llamada al sistema se cita para invocar el programa envuelto?",
          "answers": [
            "exec()",
            "accept()",
            "bind()",
            "listen()"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué posibilidad ofrece reutilizar un mismo envolvente?",
          "answers": [
            "Asignar una IP por servicio",
            "Eliminar los permisos del sistema",
            "Controlar varios programas",
            "Unificar los protocolos de transporte"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué conexión intercepta un servidor proxy de aplicación?",
          "answers": [
            "La conexión cliente-servidor",
            "La conexión entre routers de tránsito",
            "La conexión entre interfaces de enlace",
            "La conexión de gestión del conmutador"
          ],
          "correct": 0
        },
        {
          "question": "En el modelo de proxy de aplicación descrito, ¿cómo se organizan los proxies según el servicio?",
          "answers": [
            "Un proxy distinto por interfaz física",
            "Un proxy distinto por dirección MAC",
            "Un proxy distinto por servicio",
            "Un proxy distinto por segmento TCP"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué percepción puede ofrecer un proxy a los extremos de la comunicación?",
          "answers": [
            "Que se comunican directamente",
            "Que pertenecen a la misma subred",
            "Que utilizan el mismo puerto local",
            "Que comparten una interfaz física"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué puede requerir un proxy que no sea transparente al usuario?",
          "answers": [
            "Un cambio de máscara en el servidor",
            "Una nueva cabecera de enlace",
            "Una modificación del protocolo IP",
            "Configuración adicional del cliente"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué demonio inicia TCP Wrappers en el modelo descrito?",
          "answers": [
            "inetd",
            "named",
            "syslog",
            "sshd"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué puede enviar TCP Wrappers al cliente que se conecta?",
          "answers": [
            "Una clave de cifrado IPsec",
            "Una configuración de subred",
            "Una tabla de rutas",
            "Un aviso legal"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué consulta utiliza TCP Wrappers para comprobar la identidad de red del equipo remoto según el temario?",
          "answers": [
            "Una consulta ARP gratuita",
            "Una consulta DHCP de renovación",
            "Una consulta DNS inversa",
            "Una consulta DNS de tipo MX"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué par se compara con las listas de acceso de TCP Wrappers?",
          "answers": [
            "Ordenador y servicio",
            "Router y máscara",
            "Interfaz y VLAN",
            "Proceso y fichero"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué fichero consulta primero TCP Wrappers?",
          "answers": [
            "/etc/hosts.deny",
            "/etc/syslog.conf",
            "/etc/hosts.allow",
            "/etc/inetd.conf"
          ],
          "correct": 2
        },
        {
          "question": "¿Cuándo se consulta hosts.deny en el procedimiento descrito?",
          "answers": [
            "Antes de examinar hosts.allow",
            "Si hay una coincidencia en hosts.allow",
            "Si no hay coincidencia en hosts.allow",
            "Después de aceptar la conexión"
          ],
          "correct": 2
        },
        {
          "question": "Si un par ordenador-servicio coincide en hosts.allow y hosts.deny, ¿qué ocurre según el orden de evaluación descrito?",
          "answers": [
            "Se rechaza la conexión",
            "Se aplaza la decisión de acceso",
            "Se permite la conexión",
            "Se solicita otra autenticación"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué sucede si el par ordenador-servicio no coincide en ninguno de los dos ficheros de TCP Wrappers?",
          "answers": [
            "Se rechaza por defecto",
            "Se permite la conexión",
            "Se repite la búsqueda indefinidamente",
            "Se exige una regla adicional"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué función desempeña SOCKS respecto a un servidor remoto?",
          "answers": [
            "Servidor de nombres autoritativo",
            "Router de encaminamiento dinámico",
            "Representante local",
            "Servidor de asignación de direcciones"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué conjunto de datos puede utilizar SOCKS para filtrar una conexión según el temario?",
          "answers": [
            "VLAN, prioridad, CRC y dirección MAC",
            "Puerto, origen, destino y clave de usuario",
            "Ventana, MSS, RTT y reconocimiento",
            "Máscara, MTU, TTL y número de secuencia"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué hace el servidor SOCKS tras admitir una conexión?",
          "answers": [
            "Reemplaza la conexión por una consulta DNS",
            "Entrega la conexión y abandona el camino",
            "Transfiere el filtrado al servidor remoto",
            "La puentea y permanece como intermediario"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué servicios de seguridad atribuye el temario a SOCKS en los cortafuegos?",
          "answers": [
            "Distribución y renovación de claves",
            "Cifrado y firma de paquetes IP",
            "Autenticación y control de acceso",
            "Integridad y cifrado de tramas"
          ],
          "correct": 2
        }
      ]
    }
  ]
};
