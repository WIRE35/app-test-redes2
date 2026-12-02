const parcial3ExamenesAntiguos = {
  "id": "parcial3-antiguos",
  "tema": "Exámenes formato antiguo",
  "tests": [
    {
      "id": "examen-antiguo-a",
      "nombre": "Examen antiguo A — 30 preguntas",
      "preguntas": [
        {
          "question": "La sobrecarga en NAT permite el uso simultáneo de una única dirección pública de clase C de hasta:",
          "answers": [
            "Ninguna de las anteriores",
            "253 hosts internos",
            "1024 hosts internos.",
            "65,536 hosts internos."
          ],
          "correct": 3
        },
        {
          "question": "Indica la afirmación errónea respecto al protocolo TCP",
          "answers": [
            "Asignación de puertos puede ser estática o dinámica",
            "Los puertos TCP y UDP tienen rangos distintos",
            "Se puede utilizar el mismo puerto para TCP y UDP en el mismo momento",
            "Al igual que UDP utilizará el mecanismo de puertos"
          ],
          "correct": 1
        },
        {
          "question": "En la estimación del RTT, indica la formula utilizada",
          "answers": [
            "RTT_estimado = (1- alfa)*RTT_estimado + alfa*RTT_medido",
            "Ninguna de las anteriores",
            "RTT_estimado =alfa*RTT_medido",
            "RTT_estimado = (1+alfa)*RTT_estimado - alfa*RTT_medido"
          ],
          "correct": 0
        },
        {
          "question": "Indica el número de puerto para el protocolo DNS en escucha en un servidor",
          "answers": [
            "Ninguna de las anteriores",
            "UDP 53",
            "TCP 53",
            "TCP 7"
          ],
          "correct": 1
        },
        {
          "question": "Respecto al formato de trama de UDP, indica la afirmación errónea:",
          "answers": [
            "Los puertos de origen y destino son obligatorios",
            "La longitud incluye todo el mensaje",
            "Los mensajes UDP se dividen en dos partes: cabecera y campo de datos.",
            "El checksum es opcional. Cuando no se emplea se pone a cero."
          ],
          "correct": 0
        },
        {
          "question": "Respecto al protocolo TCP indica la afirmación errónea:",
          "answers": [
            "TCP utiliza el mecanismo de puertos.",
            "TCP ofrece un protocolo de transporte pero sin proporcionar fiabilidad",
            "Proporciona un servicio orientado a la conexión, fiable y ordenado",
            "Ninguno de los protocolos IPv4, IPv6 o UDP fiabilidad en la comunicación de datos"
          ],
          "correct": 1
        },
        {
          "question": "El campo en la cabecera de TCP que gestiona el control de flujo en TCP se denomina:,",
          "answers": [
            "RcvBuffer",
            "CongWin",
            "RcvWindow",
            "Ninguna de las anteriores"
          ],
          "correct": 2
        },
        {
          "question": "En UDP, el responsable de la corrección de los errores es :",
          "answers": [
            "El nivel de transporte",
            "El nivel de aplicacion",
            "El nivel de red",
            "TCP"
          ],
          "correct": 1
        },
        {
          "question": "El bit activado en el campo código cuando se requiere el establecimiento de conexión es:",
          "answers": [
            "ACK",
            "SYN",
            "PUSH",
            "URG"
          ],
          "correct": 1
        },
        {
          "question": "Respecto a el temporizador en una conexión TCP, indica la afirmación errónea:",
          "answers": [
            "Debe ser un valor mayor que RTT",
            "Si se elige un Timeout demasiado corto tendríamos Timeouts prematuros",
            "Como el RTT es estable a lo largo de una conexión TCP, este parámetro se define en el establecimiento de la conexión",
            "Si se elige un Timeout demasiado largo tendríamos una lenta reacción a los segmentos perdidos"
          ],
          "correct": 2
        },
        {
          "question": "En TCP, el flujo de datos es tratado como una secuencia de",
          "answers": [
            "bits",
            "bytes",
            "Ninguna de las anteriores",
            "segmentos"
          ],
          "correct": 1
        },
        {
          "question": "Cuando un servidor web recibe una petición de dirección que no localiza, devuelve el código:",
          "answers": [
            "505",
            "200",
            "400",
            "404"
          ],
          "correct": 3
        },
        {
          "question": "Si deseamos crear un dominio DNS de tipo alias , lo haremos mediante un registro de tipo",
          "answers": [
            "CNAME",
            "A",
            "MX",
            "Ninguna de las anteriores"
          ],
          "correct": 0
        },
        {
          "question": "Si necesitamos enviar información binaria en un correo (no ASCII), necesitamos hacer uso de:",
          "answers": [
            "Ninguna de las anteriores",
            "PGP",
            "MIME",
            "IMAP"
          ],
          "correct": 2
        },
        {
          "question": "La utilización de direcciones IPs dinámicas mediante DHCP implica la actualización de la base de datos del servidor:",
          "answers": [
            "Correo",
            "Ninguna de las anteriores",
            "DNS",
            "Web"
          ],
          "correct": 2
        },
        {
          "question": "La forma de especificar un objeto o un recurso en Internet se denomina:",
          "answers": [
            "Ninguna de las anteriores",
            "URL",
            "WWW",
            "LINK"
          ],
          "correct": 1
        },
        {
          "question": "Tanto el protocolo Telnet, y SMTP entre otros utilizan el formato de codificación denominado:",
          "answers": [
            "Ninguna de las anteriores",
            "UTF-8",
            "NVT",
            "ASCII-8"
          ],
          "correct": 2
        },
        {
          "question": "Respecto a FTP, indica la afirmación errónea:",
          "answers": [
            "Permite un acceso interactivo mediante un conjunto de comandos",
            "Define un sistema de autenticación y autorización",
            "Utiliza el puerto 21 de UTP",
            "Soluciona los problemas de transferencias y gestión de ficheros entre distintas plataformas."
          ],
          "correct": 2
        },
        {
          "question": "Indica el nombre de la primera aplicación que permitía charlas interactivas multiusuario.",
          "answers": [
            "Ninguna de las anteriores",
            "GOPHER",
            "IRC",
            "TALK"
          ],
          "correct": 2
        },
        {
          "question": "Indica cual de los siguientes NO es un protocolo para la asignación dinámica de direcciones IP:",
          "answers": [
            "RARP",
            "BOOTP",
            "DHCP",
            "DNS"
          ],
          "correct": 3
        },
        {
          "question": "En el protocolo DHCP, el primer mensaje que manda el cliente DHCP es:",
          "answers": [
            "Ninguna de las anteriores",
            "DHCPOFFER",
            "DHCPDISCOVER",
            "DHCPREQUEST"
          ],
          "correct": 2
        },
        {
          "question": "La dirección de bucle local en IPv6 es",
          "answers": [
            "::127:1",
            "Ninguna de las anteriores",
            "::1",
            "127::1"
          ],
          "correct": 2
        },
        {
          "question": "Indica cual de las siguientes no ha sido una motivación para el desarrollo de IPv6",
          "answers": [
            "Todas son razones que han motivado la aparición de IPv6",
            "Tablas de encaminamiento cada vez más grandes en IPv4",
            "Asignación de direcciones no coordinada de IPv4",
            "Escasez de direcciones"
          ],
          "correct": 0
        },
        {
          "question": "El ámbito relacionado con intranets y redes privadas es",
          "answers": [
            "global",
            "Ninguna de las anteriores",
            "de sitio",
            "de enlace"
          ],
          "correct": 2
        },
        {
          "question": "Indica cual de los siguientes campos ha sido eliminado de la cabecera fija en IPv6",
          "answers": [
            "TTL",
            "IP origen",
            "Versión",
            "Offset"
          ],
          "correct": 3
        },
        {
          "question": "En la terminología NAT, las direcciones que son sujetas a la traducción se denominan.",
          "answers": [
            "Ninguna de las anteriores",
            "Direcciones Dinámicas",
            "Direcciones Externas",
            "Direcciones Interiores"
          ],
          "correct": 3
        },
        {
          "question": "Las direcciones de IPv6 que se utilizan dentro de un mismo enlace o red local para gestión de la propia red se denominan",
          "answers": [
            "Local de Enlace",
            "Globales",
            "Local de Sitio",
            "De bucle interno"
          ],
          "correct": 0
        },
        {
          "question": "Dentro de NAT, la traducción que permite la sobrecarga de direcciones internas globales hace uso de:",
          "answers": [
            "Ninguna de las anteriores",
            "NAT Estatica",
            "PAT",
            "NAT Dinámica"
          ],
          "correct": 2
        },
        {
          "question": "Indica cual de los siguientes no es un ámbito válido para direcciones de IPv6",
          "answers": [
            "AnyCast",
            "Unicast",
            "Multicast",
            "BroadCast"
          ],
          "correct": 3
        },
        {
          "question": "Respecto a las características de IPv6, indica la afirmación errónea:",
          "answers": [
            "La cabecera es mas pequeña en tamaño que IPv4",
            "Utiliza un sistema de encaminamiento jerárquico",
            "Permite un formato más flexible de cabecera",
            "Establece un control de ámbitos"
          ],
          "correct": 0
        }
      ]
    },
    {
      "id": "examen-antiguo-c",
      "nombre": "Examen antiguo C — 30 preguntas",
      "preguntas": [
        {
          "question": "La dirección de bucle local en IPv6 es",
          "answers": [
            "Ninguna de las anteriores",
            "127::1",
            "::1",
            "::127:1"
          ],
          "correct": 2
        },
        {
          "question": "En TCP, el flujo de datos es tratado como una secuencia de",
          "answers": [
            "segmentos",
            "bytes",
            "Ninguna de las anteriores",
            "bits"
          ],
          "correct": 1
        },
        {
          "question": "Respecto al protocolo TCP indica la afirmación errónea:",
          "answers": [
            "Ninguno de los protocolos IPv4, IPv6 o UDP fiabilidad en la comunicación de datos",
            "TCP utiliza el mecanismo de puertos.",
            "Proporciona un servicio orientado a la conexión, fiable y ordenado",
            "TCP ofrece un protocolo de transporte pero sin proporcionar fiabilidad"
          ],
          "correct": 3
        },
        {
          "question": "En los números de secuencia y reconocimiento de un segmento TCP, indica la afirmación errónea:",
          "answers": [
            "El número de secuencia de envío se corresponde con el número de secuencia del primer octeto en el campo de datos del segmento",
            "El número de secuencia de envío se corresponde con el número de secuencia del primer octeto en el campo de datos del segmento",
            "Un reconocimiento de un byte posterior reconoce todos los bytes anteriores",
            "Todas son correctas"
          ],
          "correct": 3
        },
        {
          "question": "En el formato de un segmento TCP, indica la afirmación errónea:",
          "answers": [
            "Puerto fuente y puerto destino identifican a las aplicaciones, en los dos extremos de la conexión",
            "Número de secuencia identifica la secuencia del primer octeto de datos del segmento en el flujo de datos del emisor.",
            "La longitud de la cabecera (longc) se expresa en bytes",
            "Número de reconocimiento indica cual es el siguiente octeto de datos que se espera recibir"
          ],
          "correct": 2
        },
        {
          "question": "Indica la afirmación errónea de UDP",
          "answers": [
            "Permite comunicaciones broadcast/multicast",
            "No hay establecimiento de conexión (sin retardo adicional)",
            "Tamaño de cabecera reducido",
            "Protocolo complejo porque necesita almacenar el estado en emisor y receptor"
          ],
          "correct": 3
        },
        {
          "question": "Respecto al formato de trama de UDP, indica la afirmación errónea:",
          "answers": [
            "La longitud incluye todo el mensaje",
            "Los mensajes UDP se dividen en dos partes: cabecera y campo de datos.",
            "El checksum es opcional. Cuando no se emplea se pone a cero.",
            "Los puertos de origen y destino son obligatorios"
          ],
          "correct": 3
        },
        {
          "question": "En una conexión TCP, ante una llegada en orden de un segmento, donde no hay huecos y todo está previamente reconocido",
          "answers": [
            "Envío inmediato de un ACK, si el segmento comienza en la parte baja del hueco",
            "Enviar inmediatamente un ACK acumulativo.",
            "ACK retrasado. Espera 500ms al siguiente segmento. Si no se genera, envía ACK",
            "Envío de un ACK duplicado, indicando el número de secuencia esperado"
          ],
          "correct": 2
        },
        {
          "question": "Los puertos son un mecanismo para",
          "answers": [
            "Diferencias diferentes interfaces en un host",
            "Diferenciar direcciones ip",
            "Ninguna de las anteriores",
            "Diferenciar aplicaciones de red dentro de una misma máquina"
          ],
          "correct": 3
        },
        {
          "question": "Respecto a el temporizador en una conexión TCP, indica la afirmación errónea:",
          "answers": [
            "Como el RTT es estable a lo largo de una conexión TCP, este parámetro se define en el establecimiento de la conexión",
            "Si se elige un Timeout demasiado corto tendríamos Timeouts prematuros",
            "Debe ser un valor mayor que RTT",
            "Si se elige un Timeout demasiado largo tendríamos una lenta reacción a los segmentos perdidos"
          ],
          "correct": 0
        },
        {
          "question": "La conexión TCP es",
          "answers": [
            "Ninguna de las anteriores",
            "semi duplex",
            "full duplex",
            "half duplex"
          ],
          "correct": 2
        },
        {
          "question": "Respecto a FTP, indica la afirmación errónea:",
          "answers": [
            "Soluciona los problemas de transferencias y gestión de ficheros entre distintas plataformas.",
            "Permite un acceso interactivo mediante un conjunto de comandos",
            "Define un sistema de autenticación y autorización",
            "Utiliza el puerto 21 de UTP"
          ],
          "correct": 3
        },
        {
          "question": "Si deseamos crear un dominio DNS de tipo alias , lo haremos mediante un registro de tipo",
          "answers": [
            "CNAME",
            "MX",
            "A",
            "Ninguna de las anteriores"
          ],
          "correct": 0
        },
        {
          "question": "Indica cual de los siguientes NO es un protocolo para la asignación dinámica de direcciones IP:",
          "answers": [
            "BOOTP",
            "RARP",
            "DHCP",
            "DNS"
          ],
          "correct": 3
        },
        {
          "question": "En un servidor DNS, indica cómo se denomina el tipo de solicitud más eficiente de los vistos:",
          "answers": [
            "Solicitud Directa",
            "Ninguna de las anteriores",
            "Solicitud iterativa",
            "Solicitud recursiva"
          ],
          "correct": 2
        },
        {
          "question": "En el protocolo DHCP, el primer mensaje que manda el cliente DHCP es:",
          "answers": [
            "DHCPOFFER",
            "DHCPREQUEST",
            "Ninguna de las anteriores",
            "DHCPDISCOVER"
          ],
          "correct": 3
        },
        {
          "question": "Cuando un servidor web recibe una petición de dirección que no localiza, devuelve el código:",
          "answers": [
            "400",
            "200",
            "404",
            "505"
          ],
          "correct": 2
        },
        {
          "question": "Indica el nombre de la primera aplicación que permitía charlas interactivas multiusuario.",
          "answers": [
            "GOPHER",
            "Ninguna de las anteriores",
            "TALK",
            "IRC"
          ],
          "correct": 3
        },
        {
          "question": "La forma de especificar un objeto o un recurso en Internet se denomina:",
          "answers": [
            "Ninguna de las anteriores",
            "URL",
            "WWW",
            "LINK"
          ],
          "correct": 1
        },
        {
          "question": "Tanto el protocolo Telnet, y SMTP entre otros utilizan el formato de codificación denominado:",
          "answers": [
            "NVT",
            "UTF-8",
            "Ninguna de las anteriores",
            "ASCII-8"
          ],
          "correct": 0
        },
        {
          "question": "Indica qué tipo de Información DNS recoge la dirección IP de ese dominio:",
          "answers": [
            "CNAME",
            "IP",
            "PTR",
            "A"
          ],
          "correct": 3
        },
        {
          "question": "Dentro de NAT, la traducción que permite la sobrecarga de direcciones internas globales hace uso de:",
          "answers": [
            "NAT Dinámica",
            "PAT",
            "Ninguna de las anteriores",
            "NAT Estatica"
          ],
          "correct": 1
        },
        {
          "question": "Indica cual de los siguientes no es un ámbito válido para direcciones de IPv6",
          "answers": [
            "Multicast",
            "BroadCast",
            "Unicast",
            "AnyCast"
          ],
          "correct": 1
        },
        {
          "question": "El estandar que define el rango de direcciones privadas es:",
          "answers": [
            "Ninguna de las anteriores",
            "RFC 2321",
            "RFC 1221",
            "RFC 1918"
          ],
          "correct": 3
        },
        {
          "question": "El servicio que permite el acceso limitado a la LAN interna desde el exterior mediante el uso de puertos se denomina:",
          "answers": [
            "Port Filtering",
            "Ninguna de las anterioes",
            "Port Switching",
            "Port Forwarding"
          ],
          "correct": 3
        },
        {
          "question": "La longitud de la cabecera básica de IPv6 es",
          "answers": [
            "10 palabras de 32 bits",
            "5 palabras de 32 bits",
            "20 bytes",
            "Ninguna de las anteriores"
          ],
          "correct": 0
        },
        {
          "question": "Respecto a IPv6 indica la afirmación errónea",
          "answers": [
            "El orden de las cabeceras de extensión es fijo",
            "El número de campos en la cabecera fija es mayor",
            "La cabecera de extensión de encriptación no aparece en IPv4",
            "Se pueden realizar abreviaturas en la dirección de 128 bits"
          ],
          "correct": 1
        },
        {
          "question": "La sobrecarga en NAT permite el uso simultáneo de una única dirección pública de clase C de hasta:",
          "answers": [
            "Ninguna de las anteriores",
            "253 hosts internos",
            "1024 hosts internos.",
            "65,536 hosts internos."
          ],
          "correct": 3
        },
        {
          "question": "Respecto a las características de IPv6, indica la afirmación errónea:",
          "answers": [
            "Utiliza un sistema de encaminamiento jerárquico",
            "Establece un control de ámbitos",
            "Permite un formato más flexible de cabecera",
            "La cabecera es mas pequeña en tamaño que IPv4"
          ],
          "correct": 3
        },
        {
          "question": "Respecto a las generalidades de NAT, indica la afirmación errónea",
          "answers": [
            "Anterior a la definición de NAT",
            "Ninguna de la anteriores",
            "posterior a NAT.",
            "conjunta a NAT, es decir, se definieron simultaneamente."
          ],
          "correct": 0
        }
      ]
    },
    {
      "id": "examen-antiguo-d",
      "nombre": "Examen antiguo D — 30 preguntas",
      "preguntas": [
        {
          "question": "La dirección de bucle local en IPv6 es",
          "answers": [
            "::127:1",
            "127::1",
            "Ninguna de las anteriores",
            "::1"
          ],
          "correct": 3
        },
        {
          "question": "Indica la afirmación errónea respecto al protocolo TCP",
          "answers": [
            "Se puede utilizar el mismo puerto para TCP y UDP en el mismo momento",
            "Al igual que UDP utilizará el mecanismo de puertos",
            "Asignación de puertos puede ser estática o dinámica",
            "Los puertos TCP y UDP tienen rangos distintos"
          ],
          "correct": 3
        },
        {
          "question": "En TCP, el flujo de datos es tratado como una secuencia de",
          "answers": [
            "Ninguna de las anteriores",
            "bits",
            "bytes",
            "segmentos"
          ],
          "correct": 2
        },
        {
          "question": "El bit activado en el campo código cuando se requiere el establecimiento de conexión es:",
          "answers": [
            "SYN",
            "ACK",
            "PUSH",
            "URG"
          ],
          "correct": 0
        },
        {
          "question": "En el control de congestión de TCP, indica la afirmación errónea:",
          "answers": [
            "TCP puede ayudar a solucionar la congestión, reduciendo la inyección de segmentos en la red.",
            "El estándar actual recomienda dos técnicas, relacionadas y fáciles de implementar: Go back N (vuelta atras) y retransmision selectiva",
            "La congestión aparece por una sobrecarga en los nodos de conmutación (ej. routers) de una red",
            "La congestión provoca un incremento en las retransmisiones, que no hacen más que agravar la situación"
          ],
          "correct": 1
        },
        {
          "question": "Respecto a el temporizador en una conexión TCP, indica la afirmación errónea:",
          "answers": [
            "Debe ser un valor mayor que RTT",
            "Si se elige un Timeout demasiado largo tendríamos una lenta reacción a los segmentos perdidos",
            "Como el RTT es estable a lo largo de una conexión TCP, este parámetro se define en el establecimiento de la conexión",
            "Si se elige un Timeout demasiado corto tendríamos Timeouts prematuros"
          ],
          "correct": 2
        },
        {
          "question": "El campo en la cabecera de TCP que gestiona el control de flujo en TCP se denomina:,",
          "answers": [
            "RcvBuffer",
            "CongWin",
            "RcvWindow",
            "Ninguna de las anteriores"
          ],
          "correct": 2
        },
        {
          "question": "En los números de secuencia y reconocimiento de un segmento TCP, indica la afirmación errónea:",
          "answers": [
            "Un reconocimiento de un byte posterior reconoce todos los bytes anteriores",
            "El número de secuencia de envío se corresponde con el número de secuencia del primer octeto en el campo de datos del segmento",
            "Todas son correctas",
            "El número de secuencia de envío se corresponde con el número de secuencia del primer octeto en el campo de datos del segmento"
          ],
          "correct": 2
        },
        {
          "question": "En la estimación del RTT, indica la formula utilizada",
          "answers": [
            "RTT_estimado =alfa*RTT_medido",
            "RTT_estimado = (1- alfa)*RTT_estimado + alfa*RTT_medido",
            "Ninguna de las anteriores",
            "RTT_estimado = (1+alfa)*RTT_estimado - alfa*RTT_medido"
          ],
          "correct": 1
        },
        {
          "question": "Respecto al protocolo TCP indica la afirmación errónea:",
          "answers": [
            "Proporciona un servicio orientado a la conexión, fiable y ordenado",
            "TCP ofrece un protocolo de transporte pero sin proporcionar fiabilidad",
            "TCP utiliza el mecanismo de puertos.",
            "Ninguno de los protocolos IPv4, IPv6 o UDP fiabilidad en la comunicación de datos"
          ],
          "correct": 1
        },
        {
          "question": "El ámbito del protocolo de transporte es",
          "answers": [
            "host origen-host destino",
            "Ninguna de las anteriores",
            "router a router",
            "host-router"
          ],
          "correct": 0
        },
        {
          "question": "Cuando un servidor web recibe una petición de dirección que no localiza, devuelve el código:",
          "answers": [
            "505",
            "400",
            "200",
            "404"
          ],
          "correct": 3
        },
        {
          "question": "Si necesitamos enviar información binaria en un correo (no ASCII), necesitamos hacer uso de:",
          "answers": [
            "MIME",
            "IMAP",
            "PGP",
            "Ninguna de las anteriores"
          ],
          "correct": 0
        },
        {
          "question": "La utilización de direcciones IPs dinámicas mediante DHCP implica la actualización de la base de datos del servidor:",
          "answers": [
            "Web",
            "Correo",
            "Ninguna de las anteriores",
            "DNS"
          ],
          "correct": 3
        },
        {
          "question": "En un servidor DNS, indica cómo se denomina el tipo de solicitud más eficiente de los vistos:",
          "answers": [
            "Solicitud Directa",
            "Ninguna de las anteriores",
            "Solicitud recursiva",
            "Solicitud iterativa"
          ],
          "correct": 3
        },
        {
          "question": "Tanto el protocolo Telnet, y SMTP entre otros utilizan el formato de codificación denominado:",
          "answers": [
            "ASCII-8",
            "Ninguna de las anteriores",
            "NVT",
            "UTF-8"
          ],
          "correct": 2
        },
        {
          "question": "Indica qué tipo de Información DNS recoge la dirección IP de ese dominio:",
          "answers": [
            "A",
            "CNAME",
            "IP",
            "PTR"
          ],
          "correct": 0
        },
        {
          "question": "Dentro del servicio de correo de internet, el protocolo utilizado para gestionar el correo entrante de otros MTA's se denomina:",
          "answers": [
            "POP3",
            "HTTP",
            "NEWS",
            "SMTP"
          ],
          "correct": 3
        },
        {
          "question": "Indica cual de los siguientes NO es un protocolo para la asignación dinámica de direcciones IP:",
          "answers": [
            "BOOTP",
            "DHCP",
            "RARP",
            "DNS"
          ],
          "correct": 3
        },
        {
          "question": "La forma de especificar un objeto o un recurso en Internet se denomina:",
          "answers": [
            "Ninguna de las anteriores",
            "LINK",
            "URL",
            "WWW"
          ],
          "correct": 2
        },
        {
          "question": "En el protocolo DHCP, el primer mensaje que manda el cliente DHCP es:",
          "answers": [
            "DHCPOFFER",
            "DHCPDISCOVER",
            "DHCPREQUEST",
            "Ninguna de las anteriores"
          ],
          "correct": 1
        },
        {
          "question": "Indica cual de los siguientes campos ha sido eliminado de la cabecera fija en IPv6",
          "answers": [
            "Versión",
            "IP origen",
            "Offset",
            "TTL"
          ],
          "correct": 2
        },
        {
          "question": "En la terminología NAT, las direcciones que son sujetas a la traducción se denominan.",
          "answers": [
            "Direcciones Interiores",
            "Direcciones Dinámicas",
            "Direcciones Externas",
            "Ninguna de las anteriores"
          ],
          "correct": 0
        },
        {
          "question": "Respecto a IPv6 indica la afirmación errónea",
          "answers": [
            "Se pueden realizar abreviaturas en la dirección de 128 bits",
            "El número de campos en la cabecera fija es mayor",
            "El orden de las cabeceras de extensión es fijo",
            "La cabecera de extensión de encriptación no aparece en IPv4"
          ],
          "correct": 1
        },
        {
          "question": "Respecto a las características de IPv6, indica la afirmación errónea:",
          "answers": [
            "Utiliza un sistema de encaminamiento jerárquico",
            "Permite un formato más flexible de cabecera",
            "Establece un control de ámbitos",
            "La cabecera es mas pequeña en tamaño que IPv4"
          ],
          "correct": 3
        },
        {
          "question": "El ámbito relacionado con intranets y redes privadas es",
          "answers": [
            "global",
            "Ninguna de las anteriores",
            "de sitio",
            "de enlace"
          ],
          "correct": 2
        },
        {
          "question": "Indica cual de los siguientes no es un ámbito válido para direcciones de IPv6",
          "answers": [
            "Multicast",
            "BroadCast",
            "AnyCast",
            "Unicast"
          ],
          "correct": 1
        },
        {
          "question": "La longitud de la cabecera básica de IPv6 es",
          "answers": [
            "20 bytes",
            "10 palabras de 32 bits",
            "Ninguna de las anteriores",
            "5 palabras de 32 bits"
          ],
          "correct": 1
        },
        {
          "question": "Dentro de NAT, la traducción que permite la sobrecarga de direcciones internas globales hace uso de:",
          "answers": [
            "NAT Dinámica",
            "Ninguna de las anteriores",
            "NAT Estatica",
            "PAT"
          ],
          "correct": 3
        },
        {
          "question": "Respecto a las generalidades de NAT, indica la afirmación errónea",
          "answers": [
            "conjunta a NAT, es decir, se definieron simultaneamente.",
            "Ninguna de la anteriores",
            "Anterior a la definición de NAT",
            "posterior a NAT."
          ],
          "correct": 2
        }
      ]
    }
  ]
};
