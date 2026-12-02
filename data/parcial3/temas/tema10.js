const tema10 = {
  "id": "tema10",
  "tema": "Tema 10 — Gestión del direccionamiento de red",
  "tests": [
    {
      "id": "t10-1",
      "nombre": "Test T10.1 - NAT y direccionamiento privado",
      "preguntas": [
        {
          "question": "¿Qué problema motivó el desarrollo de NAT?",
          "answers": [
            "La escasez de direcciones IPv4 públicas",
            "La ausencia de rutas por defecto",
            "La longitud de las direcciones MAC",
            "La escasez de números de puerto TCP"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué significa NAT?",
          "answers": [
            "Network Access Transport",
            "Network Address Transfer",
            "Network Address Translation",
            "Network Application Translation"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué información ayuda a ocultar NAT?",
          "answers": [
            "La topología de la red interna",
            "Los prefijos públicos anunciados por el ISP",
            "Las direcciones de los servidores externos",
            "La topología de todos los AS externos"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué ventaja de gestión aporta NAT ante un cambio de ISP?",
          "answers": [
            "Conservar el direccionamiento privado",
            "Eliminar la tabla de encaminamiento",
            "Mantener todas las conexiones TCP activas",
            "Conservar necesariamente el prefijo público"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué documento define los bloques IPv4 de uso privado?",
          "answers": [
            "RFC 768",
            "RFC 793",
            "RFC 791",
            "RFC 1918"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué prefijo pertenece al espacio privado IPv4?",
          "answers": [
            "12.0.0.0/8",
            "20.0.0.0/8",
            "10.0.0.0/8",
            "11.0.0.0/8"
          ],
          "correct": 2
        },
        {
          "question": "¿Cuál es el prefijo privado que comienza en 172.16.0.0?",
          "answers": [
            "/24",
            "/8",
            "/12",
            "/16"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué bloque privado comprende desde 192.168.0.0 hasta 192.168.255.255?",
          "answers": [
            "192.168.0.0/12",
            "192.168.0.0/24",
            "192.168.0.0/16",
            "192.168.0.0/20"
          ],
          "correct": 2
        },
        {
          "question": "¿Cuál es el límite superior del bloque privado 172.16.0.0/12?",
          "answers": [
            "172.32.255.255",
            "172.16.255.255",
            "172.31.255.255",
            "172.63.255.255"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué debe hacer un AS respecto a los prefijos RFC 1918 en Internet?",
          "answers": [
            "Evitar anunciarlos",
            "Publicarlos con una métrica mayor",
            "Anunciarlos como rutas externas",
            "Redistribuirlos entre todos los AS"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué tratamiento reciben normalmente los paquetes con direcciones privadas al atravesar routers de Internet?",
          "answers": [
            "Se encapsulan en datagramas IPv6",
            "Se reenvían mediante rutas públicas específicas",
            "Se bloquean",
            "Se traducen automáticamente en cada salto"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué distingue a una dirección interior en la terminología NAT?",
          "answers": [
            "Pertenece a la red interna",
            "Identifica un servidor del proveedor de acceso",
            "Pertenece al host remoto de Internet",
            "Identifica siempre la interfaz externa del router"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué representa una dirección interna local?",
          "answers": [
            "La IP real de un host externo",
            "La IP asignada al host interno",
            "La IP del host externo vista desde dentro",
            "La IP del host interno vista desde Internet"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué representa una dirección interna global?",
          "answers": [
            "La IP del host interno vista desde fuera",
            "La IP privada configurada en el host interno",
            "La IP del host remoto vista desde dentro",
            "La IP configurada en el host remoto"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué representa una dirección externa local?",
          "answers": [
            "La IP configurada en el host interno",
            "La IP real asignada al host externo",
            "La IP del host interno vista desde fuera",
            "La IP del host externo vista desde dentro"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué representa una dirección externa global?",
          "answers": [
            "La IP traducida del host interno",
            "La IP con que el host interno se identifica localmente",
            "La IP privada del host interno",
            "La IP asignada al host externo"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué entidad asigna habitualmente las direcciones internas globales para acceder a Internet?",
          "answers": [
            "El ISP",
            "El host externo",
            "El conmutador de acceso",
            "El servidor de correo"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué términos indican la pertenencia del host a una red en NAT?",
          "answers": [
            "Estática y dinámica",
            "Origen y destino",
            "Local y global",
            "Interna y externa"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué pareja describe dos representaciones de un mismo host externo?",
          "answers": [
            "Interna global y externa global",
            "Interna local y externa global",
            "Interna local y externa local",
            "Externa local y externa global"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué campo IP traduce NAT en un paquete saliente de una red privada hacia Internet, en la traducción de origen?",
          "answers": [
            "Dirección de destino",
            "Tiempo de vida",
            "Dirección de origen",
            "Longitud de cabecera"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué campo se traduce al recibir la respuesta dirigida a la dirección pública de un host interno?",
          "answers": [
            "Dirección de destino",
            "Dirección de origen",
            "Identificador del datagrama",
            "Campo de protocolo"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué función de NAT permite gestionar redes con direccionamientos coincidentes?",
          "answers": [
            "Asignar máscaras mediante DHCP",
            "Distribuir prefijos mediante DNS",
            "Gestionar redes superpuestas",
            "Agrupar rutas de distintos protocolos"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué traducción permite distribuir carga TCP según el temario?",
          "answers": [
            "Traducción estática del origen",
            "Traducción del identificador IP",
            "Traducción dinámica del destino",
            "Traducción fija del puerto origen"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué modalidad de NAT establece una correspondencia fija entre direcciones?",
          "answers": [
            "NAT dinámico",
            "NAT con distribución de carga",
            "PAT con sobrecarga",
            "NAT estático"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué relación existe entre direcciones internas locales y globales en NAT estático?",
          "answers": [
            "Una a una",
            "Muchas a una",
            "Muchas a muchas sin asignación fija",
            "Una a muchas simultáneamente"
          ],
          "correct": 0
        },
        {
          "question": "¿Dónde se establece la correspondencia específica de NAT estático?",
          "answers": [
            "En la tabla de vecinos del host",
            "En la caché de resolución DNS",
            "En la tabla de direcciones MAC",
            "En la tabla de traducción"
          ],
          "correct": 3
        },
        {
          "question": "¿Cuántas direcciones internas globales requiere NAT estático para traducir 20 direcciones internas locales distintas?",
          "answers": [
            "40",
            "20",
            "10",
            "1"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué recurso utiliza NAT dinámico para asignar direcciones traducidas?",
          "answers": [
            "Un conjunto de direcciones exteriores",
            "Una lista de servidores DNS públicos",
            "Un conjunto de direcciones MAC de destino",
            "Una dirección fija por cada host preconfigurado"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué diferencia a NAT dinámico de NAT estático?",
          "answers": [
            "La obligación de compartir una única IP pública",
            "La ausencia de traducción de direcciones IP",
            "La asignación desde un rango disponible",
            "La correspondencia fija preconfigurada por host"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué criterio permite seleccionar los paquetes que se traducirán mediante NAT dinámico de origen?",
          "answers": [
            "La coincidencia de la IP de origen",
            "La coincidencia de la longitud del datagrama",
            "La coincidencia del número de secuencia TCP",
            "La coincidencia del identificador DNS"
          ],
          "correct": 0
        }
      ]
    },
    {
      "id": "t10-2",
      "nombre": "Test T10.2 - PAT y Port Forwarding",
      "preguntas": [
        {
          "question": "¿Qué significan las siglas PAT?",
          "answers": [
            "Port Address Translation",
            "Packet Address Transfer",
            "Port Access Transfer",
            "Private Address Translation"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué relación de traducción caracteriza a PAT?",
          "answers": [
            "Muchos a muchos obligatoriamente",
            "Muchos a uno",
            "Uno a muchos",
            "Uno a uno"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué protocolos de transporte contempla PAT en el temario?",
          "answers": [
            "TCP y UDP",
            "UDP e IGMP",
            "TCP e ICMP",
            "ICMP e IGMP"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué campo de transporte modifica PAT en el tráfico saliente?",
          "answers": [
            "Puerto destino",
            "Tamaño de ventana",
            "Número de secuencia",
            "Puerto origen"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué recurso permite ahorrar PAT frente a NAT uno a uno?",
          "answers": [
            "Direcciones MAC internas",
            "Direcciones IPv4 públicas",
            "Puertos de los servidores remotos",
            "Entradas de encaminamiento estático"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué información permite distinguir flujos que comparten una IP pública?",
          "answers": [
            "El tamaño de los datos",
            "El TTL de los paquetes",
            "Los puertos traducidos",
            "La máscara de la LAN"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué dirección se traduce al salir de la LAN mediante PAT?",
          "answers": [
            "La IP origen privada",
            "La IP de difusión de la LAN",
            "La IP del servidor DNS",
            "La IP destino remota"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué ocurre con la IP destino remota en una traducción PAT saliente ordinaria?",
          "answers": [
            "Se convierte en una dirección multicast",
            "Se conserva",
            "Se sustituye por la IP privada local",
            "Se sustituye por la IP pública local"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué ocurre con el puerto destino del servicio remoto en PAT saliente ordinario?",
          "answers": [
            "Se conserva",
            "Se cambia por el puerto origen",
            "Se asigna desde la tabla de rutas",
            "Se sustituye por el puerto de gestión"
          ],
          "correct": 0
        },
        {
          "question": "¿En qué cabecera se encuentra la dirección origen que modifica PAT?",
          "answers": [
            "Cabecera TCP",
            "Cabecera IP",
            "Cabecera UDP",
            "Cabecera de aplicación"
          ],
          "correct": 1
        },
        {
          "question": "¿En qué cabecera se encuentra el puerto origen de un segmento TCP?",
          "answers": [
            "Cabecera de aplicación",
            "Cabecera TCP",
            "Cabecera Ethernet",
            "Cabecera IP"
          ],
          "correct": 1
        },
        {
          "question": "¿A qué dirección llega inicialmente una respuesta externa a un flujo traducido por PAT?",
          "answers": [
            "A la dirección de difusión interna",
            "A la IP pública utilizada en la traducción",
            "A la IP privada original del cliente",
            "A la IP privada del servidor remoto"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué puerto de una respuesta entrante identifica el puerto origen previamente traducido?",
          "answers": [
            "Puerto destino",
            "Puerto origen",
            "Puerto de gestión",
            "Puerto de escucha del servidor remoto"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué debe recuperar PAT para entregar una respuesta al cliente interno?",
          "answers": [
            "La máscara y puerta de enlace remotas",
            "El TTL y la longitud originales",
            "Su IP y puerto originales",
            "La IP y puerto del servidor DNS"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué campo de la respuesta identifica al servidor remoto a nivel IP?",
          "answers": [
            "Dirección IP destino",
            "Puerto UDP destino",
            "Dirección IP origen",
            "Puerto TCP destino"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué ventaja ofrece PAT cuando varios clientes acceden al mismo servicio remoto?",
          "answers": [
            "Permite distinguir sus flujos mediante puertos",
            "Elimina la necesidad de direcciones privadas",
            "Asigna un puerto de escucha distinto al servidor",
            "Exige una IP pública distinta para cada cliente"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué diferencia a PAT de NAT con correspondencia uno a uno?",
          "answers": [
            "PAT traduce únicamente direcciones destino",
            "PAT exige una IP pública por equipo",
            "PAT permite compartir una IP pública",
            "PAT evita modificar los puertos origen"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué espacio de numeración limita la cantidad de puertos disponibles para PAT?",
          "answers": [
            "El de 16 bits",
            "El de 48 bits",
            "El de 8 bits",
            "El de 32 bits"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué palabra clave identifica la sobrecarga PAT en Cisco IOS?",
          "answers": [
            "inside",
            "overload",
            "outside",
            "permit"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué función cumple ip nat inside en Cisco IOS?",
          "answers": [
            "Identifica una interfaz externa",
            "Activa el reenvío de puertos",
            "Identifica una interfaz interna",
            "Define un conjunto de IP públicas"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué función cumple ip nat outside en Cisco IOS?",
          "answers": [
            "Identifica una interfaz externa",
            "Reserva las direcciones privadas",
            "Define el puerto de destino interno",
            "Selecciona los hosts internos autorizados"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué determina la lista de acceso asociada a una regla PAT en Cisco?",
          "answers": [
            "Qué rutas externas se anuncian",
            "Qué servidores internos reciben conexiones entrantes",
            "Qué puertos remotos escuchan conexiones",
            "Qué direcciones origen se traducen"
          ],
          "correct": 3
        },
        {
          "question": "¿Cuál es la finalidad del Port Forwarding?",
          "answers": [
            "Resolver nombres de servidores de la red local",
            "Asignar direcciones privadas a los clientes internos",
            "Permitir acceso externo limitado a servicios internos",
            "Seleccionar rutas alternativas hacia redes externas"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué identifica la IP destino configurada en una regla de Port Forwarding?",
          "answers": [
            "La dirección de difusión externa",
            "El cliente externo iniciador",
            "El servidor DNS público",
            "El servidor interno receptor"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué identifica el puerto destino de una regla de Port Forwarding?",
          "answers": [
            "El puerto de origen del servidor remoto",
            "El puerto del servicio interno",
            "El puerto efímero del cliente externo",
            "El puerto de gestión del router"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué parámetro selecciona el servicio expuesto hacia el exterior en una regla de Port Forwarding?",
          "answers": [
            "El puerto externo configurado",
            "El TTL de los paquetes entrantes",
            "La dirección MAC del servidor interno",
            "La máscara del cliente remoto"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué mecanismo permite publicar un servidor web interno para conexiones iniciadas desde Internet?",
          "answers": [
            "Resolución inversa de DNS",
            "Port Forwarding",
            "Asignación dinámica de IP privada",
            "PAT saliente sin regla de entrada"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué puerto se asocia al servicio web HTTP en el temario?",
          "answers": [
            "80",
            "53",
            "20",
            "25"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué puerto se asocia al servicio SMTP en el temario?",
          "answers": [
            "53",
            "110",
            "25",
            "80"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué RFC se cita como documento sobre las implicaciones arquitectónicas de NAT?",
          "answers": [
            "RFC 3027",
            "RFC 1631",
            "RFC 2993",
            "RFC 1918"
          ],
          "correct": 2
        }
      ]
    },
    {
      "id": "t10-3",
      "nombre": "Test T10.3 - Fundamentos y cabecera IPv6",
      "preguntas": [
        {
          "question": "¿Qué problema impulsó el desarrollo de IPv6?",
          "answers": [
            "La escasez de puertos de transporte",
            "El agotamiento de las direcciones IPv4",
            "La duplicación de las direcciones MAC",
            "La saturación de los nombres de dominio"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué característica de IPv6 facilita la incorporación de opciones?",
          "answers": [
            "Los campos de longitud variable obligatorios",
            "Los campos de fragmentación fijos",
            "Las clases de direccionamiento",
            "Las cabeceras de extensión"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué servicio contempla IPv6 para el tráfico multimedia?",
          "answers": [
            "La diferenciación de flujos y prioridades",
            "La traducción de puertos de transporte",
            "La asignación de una clase de red por aplicación",
            "La reserva de direcciones MAC por flujo"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué servicios de seguridad contempla el diseño de IPv6?",
          "answers": [
            "Resolución y asignación de nombres",
            "Compresión y multiplexación de puertos",
            "Traducción y encapsulado NAT",
            "Autenticación y cifrado"
          ],
          "correct": 3
        },
        {
          "question": "¿Cuántos bits tiene una dirección IPv6?",
          "answers": [
            "256",
            "32",
            "128",
            "64"
          ],
          "correct": 2
        },
        {
          "question": "¿Cuántos octetos ocupa una dirección IPv6?",
          "answers": [
            "8",
            "32",
            "40",
            "16"
          ],
          "correct": 3
        },
        {
          "question": "¿Cómo se determina la separación entre red y host en IPv6?",
          "answers": [
            "Mediante la longitud del prefijo",
            "Mediante la etiqueta de flujo",
            "Mediante el valor del último octeto",
            "Mediante la clase de la dirección"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué clases de direccionamiento utiliza IPv6?",
          "answers": [
            "No utiliza clases",
            "Clases C y D únicamente",
            "Clases A y B únicamente",
            "Clases A, B y C"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué base numérica se emplea habitualmente para representar IPv6?",
          "answers": [
            "Decimal",
            "Octal",
            "Hexadecimal",
            "Binaria"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué representa el símbolo :: en una dirección IPv6?",
          "answers": [
            "El límite entre el prefijo y el host",
            "El comienzo de una dirección multicast",
            "Una secuencia de grupos de unos",
            "Una secuencia de grupos de ceros"
          ],
          "correct": 3
        },
        {
          "question": "¿Cuántas veces puede aparecer :: en una misma dirección IPv6?",
          "answers": [
            "Una como máximo",
            "Ocho como máximo",
            "Cuatro como máximo",
            "Dos como máximo"
          ],
          "correct": 0
        },
        {
          "question": "¿Cómo pueden organizarse las direcciones IPv6?",
          "answers": [
            "En varios niveles jerárquicos",
            "En tres clases de tamaño fijo",
            "En grupos definidos por puertos TCP",
            "En dos niveles de longitud invariable"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué tipo de dirección IPv6 identifica a un único destinatario?",
          "answers": [
            "Unicast",
            "Broadcast",
            "Anycast",
            "Multicast"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué tipo de dirección permite entregar un paquete a todos los miembros de un grupo IPv6?",
          "answers": [
            "Multicast",
            "Broadcast",
            "Unicast",
            "Anycast"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué tipo de dirección IPv6 permite entregar un paquete a un miembro de un grupo?",
          "answers": [
            "Broadcast",
            "Unicast",
            "Multicast",
            "Anycast"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué diferencia existe entre la longitud de las direcciones IPv4 e IPv6?",
          "answers": [
            "IPv6 utiliza cuatro veces más bits",
            "IPv6 utiliza ocho veces más bits",
            "Ambas utilizan el mismo número de bits",
            "IPv6 utiliza dos veces más bits"
          ],
          "correct": 0
        },
        {
          "question": "¿Cómo es la longitud de la cabecera básica IPv6?",
          "answers": [
            "Variable según el protocolo de transporte",
            "Variable según las opciones",
            "Variable según el prefijo",
            "Fija"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué campo de comprobación de errores de IPv4 desaparece de la cabecera básica IPv6?",
          "answers": [
            "Longitud de datos",
            "Límite de saltos",
            "Dirección de origen",
            "Checksum de cabecera"
          ],
          "correct": 3
        },
        {
          "question": "¿En qué nivel sitúa el temario la comprobación de errores eliminada de la cabecera IPv6?",
          "answers": [
            "Sesión",
            "Enlace",
            "Aplicación",
            "Red"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué campos de fragmentación conserva la cabecera básica IPv6?",
          "answers": [
            "Identificador y posición del fragmento",
            "Identificador y flags",
            "Flags y posición del fragmento",
            "Ninguno"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué mecanismo permite determinar el tamaño máximo de paquete adecuado para el camino en IPv6?",
          "answers": [
            "Negociación de puertos de transporte",
            "Descubrimiento del prefijo de destino",
            "Descubrimiento de la MTU del camino",
            "Resolución de nombres del destino"
          ],
          "correct": 2
        },
        {
          "question": "¿Cuánto ocupa la cabecera básica IPv6?",
          "answers": [
            "40 octetos",
            "32 octetos",
            "20 octetos",
            "60 octetos"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué campo de IPv6 sustituye al tiempo de vida de IPv4?",
          "answers": [
            "Etiqueta de flujo",
            "Límite de saltos",
            "Longitud de datos",
            "Clase de tráfico"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué campo de IPv6 se relaciona con el campo ToS de IPv4?",
          "answers": [
            "Siguiente cabecera",
            "Clase de tráfico",
            "Longitud de datos",
            "Límite de saltos"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué campo permite identificar flujos de tráfico en IPv6?",
          "answers": [
            "Etiqueta de flujo",
            "Clase de tráfico",
            "Longitud de datos",
            "Límite de saltos"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué campo de IPv6 indica la longitud de lo que sigue a la cabecera básica?",
          "answers": [
            "Longitud de cabecera",
            "Siguiente cabecera",
            "Etiqueta de flujo",
            "Longitud de datos"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué campo sustituye al campo Protocolo de la cabecera IPv4?",
          "answers": [
            "Límite de saltos",
            "Siguiente cabecera",
            "Etiqueta de flujo",
            "Clase de tráfico"
          ],
          "correct": 1
        },
        {
          "question": "¿Dónde se sitúan las cabeceras de extensión IPv6 cuando existen?",
          "answers": [
            "Después de los datos del nivel de transporte",
            "Entre la cabecera básica y los datos de transporte",
            "Dentro del campo de dirección de destino",
            "Antes de la cabecera básica del paquete"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué identifica Siguiente cabecera si no existen extensiones y se transporta TCP?",
          "answers": [
            "La cabecera básica IPv6",
            "La cabecera de encaminamiento",
            "La cabecera de fragmentación",
            "TCP"
          ],
          "correct": 3
        },
        {
          "question": "¿Cómo se enlazan las sucesivas cabeceras de extensión IPv6?",
          "answers": [
            "Mediante el campo Límite de saltos",
            "Mediante el campo Clase de tráfico",
            "Mediante el campo Longitud de datos",
            "Mediante el campo Siguiente cabecera"
          ],
          "correct": 3
        }
      ]
    },
    {
      "id": "t10-4",
      "nombre": "Test T10.4 - Cabeceras de extensión IPv6",
      "preguntas": [
        {
          "question": "¿Qué cabecera de extensión aparece más cerca de la cabecera básica en el orden estudiado?",
          "answers": [
            "Opciones para el destinatario",
            "Autenticación (AH)",
            "Encriptación de carga (ESP)",
            "Opciones salto a salto"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué campo permite identificar la cabecera que sigue a una cabecera de opciones?",
          "answers": [
            "Límite de saltos",
            "Siguiente cabecera",
            "Longitud de cabecera",
            "Etiqueta de flujo"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué cabecera proporciona autenticación del remitente e integridad de los datos?",
          "answers": [
            "Fragmentación",
            "Encaminamiento",
            "AH",
            "ESP"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué cabecera se asocia específicamente con la ocultación de los datos mediante cifrado?",
          "answers": [
            "AH",
            "Opciones de destino",
            "Encaminamiento",
            "ESP"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué cabecera contiene opciones destinadas a los nodos intermedios según el temario?",
          "answers": [
            "Cabecera de autenticación",
            "Opciones para destinatario",
            "Cabecera de fragmentación",
            "Opciones salto a salto"
          ],
          "correct": 3
        },
        {
          "question": "¿En qué cabecera se contempla la opción de carga jumbo?",
          "answers": [
            "Opciones para destinatario",
            "Opciones salto a salto",
            "Cabecera de fragmentación",
            "Cabecera de encaminamiento"
          ],
          "correct": 1
        },
        {
          "question": "¿En qué unidades se expresa la longitud de la cabecera de opciones salto a salto?",
          "answers": [
            "64 bits",
            "128 bits",
            "16 bits",
            "32 bits"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué parte se excluye al calcular el campo de longitud de la cabecera de opciones salto a salto?",
          "answers": [
            "Los primeros 32 bits",
            "Los primeros 64 bits",
            "Los últimos 64 bits",
            "Los últimos 32 bits"
          ],
          "correct": 1
        },
        {
          "question": "¿Quién examina las opciones para el destinatario según el temario?",
          "answers": [
            "Los routers del último enlace",
            "Los nodos finales",
            "Todos los routers intermedios",
            "Los routers del primer enlace"
          ],
          "correct": 1
        },
        {
          "question": "¿Cuántas opciones puede contener una cabecera de opciones para destinatario?",
          "answers": [
            "Exactamente dos",
            "Una o más",
            "Exactamente una",
            "Ninguna o una"
          ],
          "correct": 1
        },
        {
          "question": "¿Para qué sirve la cabecera de encaminamiento descrita en el tema?",
          "answers": [
            "Descubrir la MTU del camino",
            "Limitar la longitud del paquete",
            "Fijar la ruta en origen",
            "Autenticar el nodo de origen"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué routers procesan la cabecera de encaminamiento descrita en el temario?",
          "answers": [
            "Todos los routers del camino",
            "Sólo los del primer enlace",
            "Sólo los del último enlace",
            "Los incluidos en la lista"
          ],
          "correct": 3
        },
        {
          "question": "¿Con qué opción de IPv4 se relaciona la cabecera de encaminamiento estudiada?",
          "answers": [
            "Encaminamiento en origen",
            "Marca de tiempo de Internet",
            "Identificación de fragmentos",
            "Registro de ruta recorrida"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué indica el campo de nodos restantes por visitar de la cabecera de encaminamiento?",
          "answers": [
            "Los routers ajenos a la ruta fijada",
            "Los saltos máximos del datagrama",
            "Los nodos de la lista aún pendientes",
            "Los nodos que ya han sido visitados"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué información incluye la lista de la cabecera de encaminamiento?",
          "answers": [
            "Métricas de los enlaces del camino",
            "MTU de los enlaces del camino",
            "Direcciones de los nodos de paso",
            "Puertos de los nodos de paso"
          ],
          "correct": 2
        },
        {
          "question": "¿Dónde puede realizarse la fragmentación de un datagrama IPv6?",
          "answers": [
            "En el nodo origen",
            "En cualquier router intermedio",
            "En el router del último enlace",
            "En el nodo destinatario"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué característica tiene la longitud de la cabecera de fragmentación?",
          "answers": [
            "Varía con la carga de datos",
            "Depende del número de saltos",
            "Es fija",
            "Depende del número de fragmentos"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué indica el offset del fragmento?",
          "answers": [
            "El tamaño de la cabecera básica",
            "Su posición en el paquete original",
            "El número de saltos recorridos",
            "Su tamaño total en bits"
          ],
          "correct": 1
        },
        {
          "question": "¿En qué unidades se expresa el offset de fragmentación?",
          "answers": [
            "128 bits",
            "16 bits",
            "32 bits",
            "64 bits"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué campo comparten los fragmentos de un mismo datagrama para su identificación?",
          "answers": [
            "Longitud de la carga",
            "Offset del fragmento",
            "Indicador de más fragmentos",
            "Identificador del datagrama"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué direcciones comparten los fragmentos de un mismo datagrama?",
          "answers": [
            "Destino y siguiente salto",
            "Origen y último router",
            "Origen y destino",
            "Origen y siguiente salto"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué valor inicial de PMTU supone el origen en el procedimiento estudiado?",
          "answers": [
            "La MTU del último salto",
            "La MTU máxima de IPv6",
            "La MTU media del camino",
            "La MTU del primer salto"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué mensaje ICMPv6 provoca una reducción de la PMTU?",
          "answers": [
            "Time Exceeded",
            "Echo Reply",
            "Destination Unreachable",
            "Packet Too Big"
          ],
          "correct": 3
        },
        {
          "question": "¿En qué información se basa la reducción de PMTU tras recibir Packet Too Big?",
          "answers": [
            "La dirección del router que responde",
            "La longitud de la cabecera ICMPv6",
            "El tamaño indicado en el mensaje",
            "El número de saltos recorridos"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué hace el origen si no recibe Packet Too Big según el procedimiento estudiado?",
          "answers": [
            "Continúa transmitiendo",
            "Reduce siempre la PMTU",
            "Fragmenta todos los paquetes",
            "Reinicia la conexión de transporte"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué comprobación periódica contempla el procedimiento PMTUD del tema?",
          "answers": [
            "Reducir la PMTU a la mitad",
            "Probar una PMTU mayor",
            "Cambiar la dirección de destino",
            "Reiniciar el límite de saltos"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué parte del datagrama protege IPsec en modo transporte según el temario?",
          "answers": [
            "El datagrama IP completo",
            "La PDU de transporte",
            "La cabecera básica exclusivamente",
            "Las direcciones del siguiente salto"
          ],
          "correct": 1
        },
        {
          "question": "¿Entre qué nodos se establece el modo transporte descrito?",
          "answers": [
            "Entre routers del mismo enlace",
            "Entre routers intermedios exclusivamente",
            "Entre el origen y cualquier router",
            "Entre nodos extremos"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué protege IPsec en modo túnel según el temario?",
          "answers": [
            "Sólo la PDU de transporte",
            "Sólo las opciones de destino",
            "Sólo la cabecera básica IPv6",
            "El datagrama IP completo"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué direcciones utiliza la cabecera exterior cuando el túnel IPsec se establece entre routers?",
          "answers": [
            "Las de los equipos finales originales",
            "Las de los servidores de nombres",
            "Las de los extremos del túnel",
            "Las de todos los routers del camino"
          ],
          "correct": 2
        }
      ]
    },
    {
      "id": "t10-5",
      "nombre": "Test T10.5 - Direccionamiento IPv6 e ICMPv6",
      "preguntas": [
        {
          "question": "¿Qué indica el número situado tras la barra en un prefijo IPv6?",
          "answers": [
            "La longitud del identificador en octetos",
            "La longitud del prefijo en bits",
            "El número de interfaces del enlace",
            "El número de subredes disponibles"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué ceros pueden omitirse dentro de un grupo hexadecimal IPv6?",
          "answers": [
            "Todos los ceros del grupo",
            "Los ceros intermedios",
            "Los ceros finales",
            "Los ceros iniciales"
          ],
          "correct": 3
        },
        {
          "question": "¿Cuántos bits representa cada grupo hexadecimal de una dirección IPv6?",
          "answers": [
            "64",
            "8",
            "16",
            "32"
          ],
          "correct": 2
        },
        {
          "question": "¿Cuántos grupos contiene una dirección IPv6 sin comprimir?",
          "answers": [
            "6",
            "16",
            "8",
            "4"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué modalidad de direccionamiento de IPv4 no existe en IPv6?",
          "answers": [
            "Unicast",
            "Broadcast",
            "Multicast",
            "Direccionamiento jerárquico"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué prefijo identifica el espacio de direcciones unicast globales indicado en el temario?",
          "answers": [
            "2000::/3",
            "FE80::/10",
            "FF00::/8",
            "FC00::/7"
          ],
          "correct": 0
        },
        {
          "question": "¿Cuántos bits ocupa el identificador de interfaz en el formato unicast global estudiado?",
          "answers": [
            "16",
            "64",
            "48",
            "32"
          ],
          "correct": 1
        },
        {
          "question": "¿Cuántos bits ocupa el identificador de subred en el formato unicast global estudiado?",
          "answers": [
            "16",
            "64",
            "48",
            "32"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué parte del formato unicast global estudiado representa la topología pública?",
          "answers": [
            "La dirección local de enlace",
            "El identificador de interfaz del nodo",
            "El prefijo de encaminamiento global",
            "El identificador de subred del sitio"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué prefijo corresponde a las direcciones unicast locales de enlace?",
          "answers": [
            "FF00::/8",
            "2000::/3",
            "FEC0::/10",
            "FE80::/10"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué hacen los routers con paquetes destinados a direcciones locales de enlace?",
          "answers": [
            "No los encaminan fuera del enlace",
            "Los encaminan dentro de toda la organización",
            "Los encaminan mediante el prefijo global",
            "Los encaminan hacia otros enlaces locales"
          ],
          "correct": 0
        },
        {
          "question": "¿Cómo se configuran las direcciones locales de enlace según el temario?",
          "answers": [
            "Automáticamente",
            "Mediante asignación global de IANA",
            "Mediante traducción de direcciones IPv4",
            "Mediante asignación manual obligatoria"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué protocolo necesita las direcciones locales de enlace según el tema?",
          "answers": [
            "Network Address Translation",
            "Multicast Listener Discovery",
            "Internet Group Management Protocol",
            "Neighbor Discovery"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué ámbito tenían las direcciones unicast locales de sitio, actualmente obsoletas?",
          "answers": [
            "Una organización o sitio privado",
            "La totalidad de Internet",
            "Una única interfaz del nodo",
            "Un único enlace físico"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué dirección IPv6 indica la ausencia de una dirección?",
          "answers": [
            "FF02::1",
            "FE80::1",
            "::",
            "::1"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué dirección corresponde al bucle local IPv6?",
          "answers": [
            "FF02::1",
            "::1",
            "::",
            "FE80::1"
          ],
          "correct": 1
        },
        {
          "question": "¿A qué dirección IPv4 equivale la dirección IPv6 no especificada?",
          "answers": [
            "169.254.0.1",
            "255.255.255.255",
            "0.0.0.0",
            "127.0.0.1"
          ],
          "correct": 2
        },
        {
          "question": "¿Para qué se definieron históricamente las direcciones IPv4-compatible IPv6?",
          "answers": [
            "Para túneles automáticos IPv6 sobre IPv4",
            "Para identificar grupos multicast de ámbito local",
            "Para asignar prefijos globales a redes privadas",
            "Para representar internamente nodos IPv4 en formato IPv6"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué formato identifica una dirección IPv4-mapped IPv6, siendo x.y.z.w una dirección IPv4?",
          "answers": [
            "::x.y.z.w",
            "::FFFF:x.y.z.w",
            "FE80::x.y.z.w",
            "2000::x.y.z.w"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué prefijo identifica las direcciones multicast IPv6?",
          "answers": [
            "FE80::/10",
            "2000::/3",
            "FEC0::/10",
            "FF00::/8"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué dirección multicast identifica a todos los routers del enlace?",
          "answers": [
            "FF02::2",
            "FF05::2",
            "FF01::1",
            "FF02::1"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué dirección multicast identifica a todos los routers del sitio?",
          "answers": [
            "FF02::2",
            "FF05::2",
            "FF01::1",
            "FF02::1"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué dirección IPv6 puede coexistir con una global en la misma interfaz según el temario?",
          "answers": [
            "Una dirección local de enlace",
            "Una dirección IPv6 no especificada asignada permanentemente",
            "Una dirección de broadcast IPv6",
            "Una dirección de bucle local de otra interfaz"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué función desempeña MLD en IPv6?",
          "answers": [
            "Determinar el tamaño máximo de los paquetes",
            "Traducir direcciones privadas en públicas",
            "Gestionar el encaminamiento entre redes",
            "Gestionar la pertenencia a grupos multicast"
          ],
          "correct": 3
        },
        {
          "question": "¿A qué protocolo de IPv4 corresponde la función de MLD?",
          "answers": [
            "ICMP",
            "ARP",
            "IGMP",
            "IPsec"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué mecanismo de IPv6 desempeña funciones que en IPv4 realiza ARP?",
          "answers": [
            "Multicast Listener Discovery",
            "Internet Group Management Protocol",
            "Neighbor Discovery",
            "Path MTU Discovery"
          ],
          "correct": 2
        },
        {
          "question": "¿Dónde se transporta un mensaje ICMPv6 dentro de un paquete IPv6?",
          "answers": [
            "En el campo de dirección de destino",
            "En el campo de límite de saltos",
            "En el campo de etiqueta de flujo",
            "En los datos del paquete"
          ],
          "correct": 3
        },
        {
          "question": "¿Cuál de estos mensajes ICMPv6 pertenece a la categoría de información?",
          "answers": [
            "Parameter Problem",
            "Destination Unreachable",
            "Echo Reply",
            "Time Exceeded"
          ],
          "correct": 2
        },
        {
          "question": "¿Cuál de estos mensajes ICMPv6 pertenece a la categoría de errores?",
          "answers": [
            "Multicast Listener Discovery",
            "Parameter Problem",
            "Echo Reply",
            "Echo Request"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué componentes distingue el temario dentro de un mensaje ICMPv6?",
          "answers": [
            "Dirección de origen y dirección de destino IPv6",
            "Cabecera y datos del mensaje",
            "Prefijo global e identificador de interfaz",
            "Cabecera IPv6 y cabecera de encaminamiento"
          ],
          "correct": 1
        }
      ]
    }
  ]
};
