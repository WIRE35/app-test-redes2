const tema9 = {
  "id": "tema9",
  "tema": "Tema 9 — Aplicaciones y protocolos de red",
  "tests": [
    {
      "id": "t9-1",
      "nombre": "Test T9.1 - Asignación dinámica de IP, BOOTP y DHCP",
      "preguntas": [
        {
          "question": "¿Qué documento describe los detalles de una aplicación estándar de Internet?",
          "answers": [
            "RFC",
            "ACL",
            "MIB",
            "URL"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué relación existe entre FTP y TFTP?",
          "answers": [
            "Son protocolos de transporte",
            "Utilizan un mismo puerto",
            "Son versiones de DHCP",
            "Implementan un mismo servicio"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué ventaja ofrece la asignación dinámica de IP?",
          "answers": [
            "Reducción del tamaño de las tramas",
            "Sustitución del encaminamiento",
            "Asignación bajo demanda",
            "Eliminación del direccionamiento IP"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué protocolo precedió a BOOTP según el temario?",
          "answers": [
            "DHCP",
            "DNS",
            "SMTP",
            "RARP"
          ],
          "correct": 3
        },
        {
          "question": "¿En qué momento configura BOOTP la información IP mínima?",
          "answers": [
            "Al renovar una conexión TCP",
            "Durante el cierre de sesión",
            "Al finalizar una transferencia",
            "Durante el arranque"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué tipo de asignación de IP realiza BOOTP?",
          "answers": [
            "Temporal",
            "Aleatoria",
            "Estática",
            "Por préstamo"
          ],
          "correct": 2
        },
        {
          "question": "¿Sobre qué protocolo de transporte funciona BOOTP?",
          "answers": [
            "RTP",
            "ICMP",
            "UDP",
            "TCP"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué puerto utiliza el servidor BOOTP?",
          "answers": [
            "67",
            "53",
            "69",
            "68"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué puerto utiliza el host BOOTP?",
          "answers": [
            "21",
            "68",
            "67",
            "53"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué dirección de difusión utiliza BOOTP?",
          "answers": [
            "127.0.0.1",
            "224.0.0.1",
            "255.255.255.255",
            "0.0.0.0"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué tipo de equipo motivó inicialmente el diseño de BOOTP?",
          "answers": [
            "Un router de núcleo",
            "Un servidor de correo",
            "Un proxy de aplicaciones",
            "Un sistema sin disco"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué información permite localizar la imagen de arranque en BOOTP?",
          "answers": [
            "Dirección del router",
            "Máscara de subred",
            "Puerto del cliente",
            "Nombre del fichero"
          ],
          "correct": 3
        },
        {
          "question": "¿De qué protocolo es una extensión DHCP?",
          "answers": [
            "RARP",
            "DNS",
            "TFTP",
            "BOOTP"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué mecanismo incorpora DHCP respecto a BOOTP?",
          "answers": [
            "Resolución de nombres jerárquica",
            "Transporte fiable mediante TCP",
            "Préstamo temporal de IP",
            "Transferencia cifrada de archivos"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué RFC describen DHCP según el temario?",
          "answers": [
            "791 y 792",
            "2131 y 2132",
            "1034 y 1035",
            "959 y 854"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué servicio puede actualizar el servidor DHCP con las nuevas direcciones otorgadas?",
          "answers": [
            "FTP",
            "DNS",
            "TELNET",
            "NNTP"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué valor de OpCode identifica una respuesta BOOTP/DHCP?",
          "answers": [
            "6",
            "2",
            "1",
            "0"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué campo permite asociar una petición con su respuesta?",
          "answers": [
            "Transaction ID",
            "Hop Count",
            "Number of Seconds",
            "Hardware Type"
          ],
          "correct": 0
        },
        {
          "question": "¿Cuántos bits tiene el campo Transaction ID?",
          "answers": [
            "8",
            "64",
            "16",
            "32"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué valor tiene Hardware Address Length para Ethernet?",
          "answers": [
            "1",
            "6",
            "32",
            "16"
          ],
          "correct": 1
        },
        {
          "question": "¿En qué campo se incluye la máscara de red como información adicional DHCP?",
          "answers": [
            "Transaction ID",
            "Options",
            "Boot file name",
            "Hardware Type"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué código de opción identifica el tipo de mensaje DHCP?",
          "answers": [
            "32",
            "67",
            "68",
            "53"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué mensaje inicia la búsqueda de servidores DHCP?",
          "answers": [
            "DHCPRELEASE",
            "DHCPREQUEST",
            "DHCPACK",
            "DHCPDISCOVER"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué mensaje contiene la oferta de un servidor DHCP?",
          "answers": [
            "DHCPOFFER",
            "DHCPDECLINE",
            "DHCPREQUEST",
            "DHCPDISCOVER"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué mensaje envía el cliente para solicitar la dirección ofrecida?",
          "answers": [
            "DHCPACK",
            "DHCPREQUEST",
            "DHCPNACK",
            "DHCPOFFER"
          ],
          "correct": 1
        },
        {
          "question": "¿Tras qué mensaje puede comenzar el cliente a utilizar la IP asignada?",
          "answers": [
            "DHCPOFFER",
            "DHCPREQUEST",
            "DHCPDISCOVER",
            "DHCPACK"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué ocurre si el servidor responde DHCPNACK durante la renovación?",
          "answers": [
            "Se desactiva el servidor",
            "Se libera la dirección",
            "Se conserva la IP indefinidamente",
            "Se amplía el préstamo"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué mensaje envía el cliente para devolver la dirección prestada?",
          "answers": [
            "DHCPDISCOVER",
            "DHCPDECLINE",
            "DHCPRELEASE",
            "DHCPOFFER"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué permite un repetidor DHCP?",
          "answers": [
            "Asignar puertos a procesos remotos",
            "Resolver nombres de dominio locales",
            "Convertir direcciones privadas en públicas",
            "Dar servicio a una subred remota"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué mecanismo genera direcciones del rango 169.254.0.0 si no hay servidor DHCP?",
          "answers": [
            "BOOTP",
            "APIPA",
            "DNS",
            "RARP"
          ],
          "correct": 1
        }
      ]
    },
    {
      "id": "t9-2",
      "nombre": "Test T9.2 - DNS y resolución de nombres",
      "preguntas": [
        {
          "question": "¿Qué función principal realiza DNS?",
          "answers": [
            "Traducir nombres de hosts a direcciones IP y viceversa",
            "Asignar direcciones IP a los hosts de una red",
            "Traducir direcciones privadas a direcciones públicas",
            "Determinar rutas entre redes IP"
          ],
          "correct": 0
        },
        {
          "question": "¿En qué nivel se define DNS?",
          "answers": [
            "Enlace",
            "Transporte",
            "Red",
            "Aplicación"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué estructura utiliza DNS?",
          "answers": [
            "Plana y centralizada",
            "Lineal y secuencial",
            "Jerárquica y distribuida",
            "Centralizada y estática"
          ],
          "correct": 2
        },
        {
          "question": "¿Por qué se abandonó la base de datos centralizada de nombres?",
          "answers": [
            "Por la incompatibilidad con los protocolos TCP y UDP",
            "Por la imposibilidad de representar direcciones IP",
            "Por la necesidad de eliminar los nombres de dominio",
            "Por la dificultad de mantenerla al crecer Internet"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué separa los campos de un nombre de dominio?",
          "answers": [
            "Dos puntos",
            "Puntos",
            "Guiones",
            "Barras"
          ],
          "correct": 1
        },
        {
          "question": "¿Cómo se representa la raíz de la jerarquía DNS?",
          "answers": [
            ".",
            "*",
            "@",
            "/"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué es un TLD en DNS?",
          "answers": [
            "Un servidor de nombres local",
            "Un dominio de primer nivel",
            "Un registro de dirección IP",
            "Un alias de un host remoto"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué servidor dispone de información autorizada sobre un dominio?",
          "answers": [
            "Servidor de correo",
            "Servidor DHCP",
            "Servidor proxy",
            "Servidor autoritativo"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué información adicional puede proporcionar DNS?",
          "answers": [
            "Máscaras y concesiones DHCP",
            "Ventanas TCP y números de secuencia",
            "Alias y servidores de correo",
            "Rutas IP y métricas de enlace"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué es BIND?",
          "answers": [
            "Un sistema de encaminamiento entre redes",
            "Una aplicación cliente-servidor de DNS",
            "Una aplicación de transferencia de archivos",
            "Un protocolo de asignación dinámica de IP"
          ],
          "correct": 1
        },
        {
          "question": "¿Cómo se denomina el cliente DNS en BIND?",
          "answers": [
            "Named",
            "Daemon FTP",
            "Resolver",
            "Relay"
          ],
          "correct": 2
        },
        {
          "question": "¿Cómo se denomina el servidor DNS en BIND?",
          "answers": [
            "gethostbyname",
            "named",
            "hostent",
            "resolver"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué puerto bien conocido utiliza DNS?",
          "answers": [
            "110",
            "53",
            "69",
            "67"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué protocolos de transporte admite BIND para DNS?",
          "answers": [
            "UDP e ICMP",
            "TCP e ICMP",
            "UDP y TCP",
            "IP y ARP"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué ventaja aporta disponer de varios servidores DNS para un dominio?",
          "answers": [
            "Mayor fiabilidad",
            "Asignación automática de IP",
            "Menor tamaño de los nombres",
            "Eliminación de los registros"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué almacena la caché de un servidor DNS?",
          "answers": [
            "Conexiones TCP activas",
            "Rutas de encaminamiento",
            "Concesiones DHCP vigentes",
            "Asociaciones aprendidas"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué ocurre con las entradas de la caché DNS tras su timeout?",
          "answers": [
            "Pasan a ser registros permanentes",
            "Caducan",
            "Se convierten en registros SOA",
            "Se transfieren al cliente DHCP"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué caracteriza una solicitud DNS recursiva?",
          "answers": [
            "El cliente evita cualquier servidor intermedio",
            "El servidor consultado asume la búsqueda",
            "El cliente consulta siempre todos los servidores raíz",
            "El servidor devuelve únicamente una referencia"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué puede devolver un servidor ante una solicitud iterativa?",
          "answers": [
            "Únicamente un mensaje de error",
            "Solo la dirección IP del servidor raíz",
            "Siempre la respuesta definitiva del dominio",
            "La información o el siguiente servidor a consultar"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué registro DNS contiene una dirección IP según el temario?",
          "answers": [
            "NS",
            "MX",
            "A",
            "SOA"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué registro identifica un servidor de correo y su prioridad?",
          "answers": [
            "CNAME",
            "NS",
            "MX",
            "HINFO"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué registro identifica un servidor de nombres del dominio?",
          "answers": [
            "NS",
            "HINFO",
            "A",
            "MX"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué registro define alias de hosts y dominios?",
          "answers": [
            "HINFO",
            "MX",
            "CNAME",
            "SOA"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué información contiene un registro SOA?",
          "answers": [
            "Direcciones de los clientes del dominio",
            "Prioridades de los servidores de correo",
            "Alias de los servidores de nombres",
            "Parámetros de administración del dominio"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué registro describe el tipo de máquina y sistema operativo?",
          "answers": [
            "HINFO",
            "SOA",
            "NS",
            "CNAME"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué relación existe entre el formato de petición y respuesta DNS?",
          "answers": [
            "Utilizan cabeceras completamente distintas",
            "Comparten el mismo formato",
            "Solo la respuesta incluye una cabecera",
            "Solo la petición contiene campos de control"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué campo permite asociar una petición DNS con su respuesta?",
          "answers": [
            "Clase",
            "TTL",
            "Longitud de datos",
            "Identificador"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué indica el campo de control de recursión disponible?",
          "answers": [
            "Si el cliente solicita un registro MX",
            "Si la respuesta contiene un alias",
            "Si el registro ha superado su TTL",
            "Si el servidor ofrece recursión"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué campo de un registro DNS expresa su tiempo de vida?",
          "answers": [
            "Tipo",
            "TTL",
            "Clase",
            "Longitud"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué herramienta permite consultar información DNS de forma interactiva?",
          "answers": [
            "nslookup",
            "netstat",
            "ipconfig",
            "traceroute"
          ],
          "correct": 0
        }
      ]
    },
    {
      "id": "t9-3",
      "nombre": "Test T9.3 - TELNET, FTP e introducción al correo electrónico",
      "preguntas": [
        {
          "question": "¿Qué servicio proporciona TELNET?",
          "answers": [
            "Transferencia de ficheros",
            "Acceso a una terminal remota",
            "Resolución de nombres",
            "Distribución de correo"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué puerto bien conocido utiliza TELNET?",
          "answers": [
            "21",
            "25",
            "53",
            "23"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué protocolo de transporte utiliza TELNET?",
          "answers": [
            "TCP",
            "UDP",
            "ICMP",
            "IP directo"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué define NVT en TELNET?",
          "answers": [
            "Un sistema de nombres",
            "Una tabla de rutas",
            "Un terminal virtual común",
            "Un formato de datagrama IP"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué conjunto de caracteres utiliza NVT?",
          "answers": [
            "Unicode de 32 bits",
            "ASCII-7",
            "EBCDIC",
            "UTF-16"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué hace el cliente TELNET con lo que recibe del servidor?",
          "answers": [
            "Lo muestra en pantalla",
            "Lo almacena como correo",
            "Lo reenvía a otro servidor",
            "Lo convierte en rutas"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué indica el código IAC en NVT?",
          "answers": [
            "Interrumpir un proceso",
            "Borrar un carácter",
            "Finalizar una línea",
            "Interpretar como comando"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué secuencia indica el fin de línea en NVT?",
          "answers": [
            "LF + BS",
            "CR + IAC",
            "CR + LF",
            "BS + LF"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué parámetro puede negociarse mediante TELNET?",
          "answers": [
            "La máscara de subred",
            "El tipo de terminal",
            "La ruta por defecto",
            "El dominio DNS"
          ],
          "correct": 1
        },
        {
          "question": "¿Por qué TELNET puede actuar como cliente de otras aplicaciones?",
          "answers": [
            "Comparten el puerto 23",
            "Utilizan los mismos buzones",
            "Emplean idénticos comandos",
            "Comparten mensajes ASCII-7"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué servicio proporciona FTP?",
          "answers": [
            "Transferencia fiable de ficheros",
            "Acceso a buzones remotos",
            "Asignación dinámica de IP",
            "Resolución de nombres"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué puerto utiliza la conexión de control FTP?",
          "answers": [
            "20",
            "23",
            "21",
            "25"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué protocolo de transporte utiliza FTP?",
          "answers": [
            "UDP",
            "TCP",
            "ICMP",
            "ARP"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué modos de transferencia admite FTP?",
          "answers": [
            "ASCII y binario",
            "Activo y recursivo",
            "Local y diferido",
            "Estático y dinámico"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué permite el FTP anónimo?",
          "answers": [
            "Cifrado de los comandos",
            "Eliminación de la conexión de datos",
            "Asignación automática de puertos",
            "Acceso público al servicio"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué transporta la conexión de control FTP?",
          "answers": [
            "Contenido de los ficheros",
            "Datagramas de encaminamiento",
            "Comandos y respuestas",
            "Mensajes de correo entrante"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué conexión se abre al solicitar una transferencia FTP?",
          "answers": [
            "Una nueva sesión TELNET",
            "Una conexión de datos",
            "Una conexión de correo",
            "Un canal de resolución DNS"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué comando FTP solicita recuperar un fichero?",
          "answers": [
            "CWD",
            "HELP",
            "QUIT",
            "RETR"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué comando FTP permite cambiar de directorio?",
          "answers": [
            "CWD",
            "RETR",
            "LIST",
            "PORT"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué comando FTP solicita un listado de directorio?",
          "answers": [
            "USER",
            "PASS",
            "LIST",
            "TYPE"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué puerto de servidor se asocia a los datos en FTP activo?",
          "answers": [
            "21",
            "20",
            "23",
            "25"
          ],
          "correct": 1
        },
        {
          "question": "¿Cómo terminan las líneas de comandos FTP?",
          "answers": [
            "CR + LF",
            "CR + BS",
            "LF + IAC",
            "BS + CR"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué modalidad de intercambio ofrece el correo electrónico?",
          "answers": [
            "Comunicación en tiempo real obligatoria",
            "Transferencia exclusiva de texto",
            "Acceso directo a terminales",
            "Comunicación en modo diferido"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué componente utiliza el usuario para leer y enviar correo?",
          "answers": [
            "MTA",
            "NVT",
            "UA",
            "DNS"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué función desempeña el MTA?",
          "answers": [
            "Mostrar el terminal remoto",
            "Transferir mensajes a sus destinatarios",
            "Asignar direcciones a los hosts",
            "Traducir nombres de dominio"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué representa la parte anterior a la arroba en una dirección de correo?",
          "answers": [
            "El nombre del protocolo",
            "El puerto del servidor",
            "La dirección IP del host",
            "El identificador del buzón"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué es un alias de correo?",
          "answers": [
            "Una dirección que define otras direcciones",
            "Un puerto de acceso al buzón",
            "Un formato de cabecera binaria",
            "Una conexión de transferencia FTP"
          ],
          "correct": 0
        },
        {
          "question": "¿Dónde pueden definirse alias de correo?",
          "answers": [
            "Solo en el cliente FTP",
            "Solo en el servidor TELNET",
            "En UA, MTA o DNS",
            "En las tablas de encaminamiento IP"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué separa la cabecera del cuerpo de un mensaje RFC 822?",
          "answers": [
            "Un carácter de tabulación",
            "Una línea en blanco",
            "Un campo de longitud",
            "Una secuencia de números"
          ],
          "correct": 1
        },
        {
          "question": "¿Cómo se estructura cada línea de la cabecera RFC 822?",
          "answers": [
            "Palabra clave y valor asociado",
            "Puerto origen y puerto destino",
            "Número de secuencia y datos",
            "Dirección IP y máscara de red"
          ],
          "correct": 0
        }
      ]
    },
    {
      "id": "t9-4",
      "nombre": "Test T9.4 - SMTP, POP3, MIME y NNTP",
      "preguntas": [
        {
          "question": "¿Qué protocolo se utiliza para transferir correo electrónico?",
          "answers": [
            "NNTP",
            "FTP",
            "SMTP",
            "POP3"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué puerto bien conocido utiliza SMTP?",
          "answers": [
            "53",
            "25",
            "110",
            "119"
          ],
          "correct": 1
        },
        {
          "question": "¿Sobre qué protocolo de transporte funciona SMTP?",
          "answers": [
            "TCP",
            "IP sin transporte",
            "UDP",
            "ICMP"
          ],
          "correct": 0
        },
        {
          "question": "¿En qué formato intercambia SMTP comandos y respuestas?",
          "answers": [
            "ASCII-7",
            "UTF-16",
            "Binario puro",
            "Base64 obligatorio"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué comando SMTP identifica el dominio del cliente?",
          "answers": [
            "DATA",
            "RSET",
            "HELP",
            "HELO"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué comando SMTP indica la dirección del remitente?",
          "answers": [
            "MAIL FROM",
            "HELO",
            "RCPT TO",
            "VRFY"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué comando SMTP especifica el destinatario?",
          "answers": [
            "MAIL FROM",
            "QUIT",
            "RCPT TO",
            "EXPN"
          ],
          "correct": 2
        },
        {
          "question": "¿Cómo comienza una respuesta del servidor SMTP?",
          "answers": [
            "Con un indicador +OK o -ERR",
            "Con un código de tres cifras",
            "Con una dirección de correo",
            "Con un código de cuatro cifras"
          ],
          "correct": 1
        },
        {
          "question": "¿Cómo se indica el final del mensaje durante DATA en SMTP?",
          "answers": [
            "Con el comando QUIT",
            "Con el comando RSET",
            "Con un punto en una línea propia",
            "Con dos líneas vacías consecutivas"
          ],
          "correct": 2
        },
        {
          "question": "¿Para qué se utiliza POP3?",
          "answers": [
            "Acceder a buzones remotos",
            "Resolver alias de dominio",
            "Distribuir grupos de noticias",
            "Transferir correo entre servidores"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué puerto bien conocido utiliza POP3?",
          "answers": [
            "69",
            "119",
            "25",
            "110"
          ],
          "correct": 3
        },
        {
          "question": "¿Cuál es el orden de las fases de POP3?",
          "answers": [
            "Transferencia, autorización, actualización",
            "Autorización, actualización, transferencia",
            "Autorización, transferencia, actualización",
            "Actualización, transferencia, autorización"
          ],
          "correct": 2
        },
        {
          "question": "¿En qué fase de POP3 se identifica al usuario?",
          "answers": [
            "Transferencia",
            "Autorización",
            "Distribución",
            "Actualización"
          ],
          "correct": 1
        },
        {
          "question": "¿En qué fase de POP3 se manipula el contenido del buzón?",
          "answers": [
            "Sincronización",
            "Actualización",
            "Autorización",
            "Transferencia"
          ],
          "correct": 3
        },
        {
          "question": "¿Cuándo se aplican las modificaciones del buzón en POP3?",
          "answers": [
            "Antes de identificar al usuario",
            "Al finalizar el servicio normalmente",
            "Al establecer la conexión TCP",
            "Al iniciar la fase de autorización"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué comandos POP3 se emplean para identificar al usuario?",
          "answers": [
            "RETR y DELE",
            "STAT y LIST",
            "TOP y QUIT",
            "USER y PASS"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué comando POP3 solicita un mensaje completo por su índice?",
          "answers": [
            "STAT",
            "RETR",
            "LIST",
            "DELE"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué indicadores utiliza POP3 para comunicar el resultado de un comando?",
          "answers": [
            "220 y 250 exclusivamente",
            "+OK y -ERR",
            "HELO y QUIT",
            "SYN y ACK"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué extensión permite enviar información no ASCII por correo?",
          "answers": [
            "NNTP",
            "DNS",
            "MIME",
            "POP3"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué codificación se contempla en MIME para transportar información binaria?",
          "answers": [
            "Direccionamiento IP",
            "ASCII sin conversión",
            "Base64",
            "RSA"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué permite un mensaje múltiple MIME?",
          "answers": [
            "Sincronizar varios servidores de noticias",
            "Cifrar todos los mensajes mediante RSA",
            "Asignar un buzón a cada destinatario",
            "Combinar contenidos de distintos formatos"
          ],
          "correct": 3
        },
        {
          "question": "¿Cómo se organiza el espacio de nombres de los grupos de noticias?",
          "answers": [
            "Mediante números de puerto",
            "Por dirección IP del usuario",
            "Jerárquicamente",
            "Por orden de llegada"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué formato tiene una noticia según el temario?",
          "answers": [
            "El de un datagrama UDP",
            "El de un mensaje de correo",
            "El de una consulta DNS",
            "El de una trama Ethernet"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué ocurre al enviar un mensaje a una lista de distribución directa?",
          "answers": [
            "Se sincronizan los grupos de noticias",
            "Se almacena solo en el servidor local",
            "Se genera una copia para cada miembro",
            "Se envía únicamente al administrador"
          ],
          "correct": 2
        },
        {
          "question": "¿Cómo se distribuyen las noticias en el modelo distribuido?",
          "answers": [
            "Mediante servidores que sincronizan grupos",
            "Mediante copias enviadas a cada usuario",
            "Mediante conexiones entre todos los lectores",
            "Mediante consultas a servidores DNS"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué protocolo estándar permite transferir noticias?",
          "answers": [
            "DHCP",
            "NNTP",
            "POP3",
            "SMTP"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué puerto bien conocido utiliza NNTP?",
          "answers": [
            "119",
            "110",
            "80",
            "25"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué protocolo de transporte utiliza NNTP?",
          "answers": [
            "ICMP",
            "TCP",
            "ARP",
            "UDP"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué comando NNTP selecciona un grupo de noticias?",
          "answers": [
            "GROUP",
            "NEXT",
            "ARTICLE",
            "POST"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué contiene una respuesta de texto de NNTP?",
          "answers": [
            "Un indicador +OK sin texto adicional",
            "Solo un código numérico de estado",
            "Una cabecera IP y un mensaje binario",
            "Un estado seguido de líneas de texto"
          ],
          "correct": 3
        }
      ]
    },
    {
      "id": "t9-5",
      "nombre": "Test T9.5 - WWW, HTTP, proxy y otras aplicaciones",
      "preguntas": [
        {
          "question": "¿Qué protocolo de transporte utiliza el servicio WWW descrito en el temario?",
          "answers": [
            "ICMP",
            "TCP",
            "ARP",
            "UDP"
          ],
          "correct": 1
        },
        {
          "question": "¿Cuál es el puerto por defecto del servicio HTTP?",
          "answers": [
            "110",
            "25",
            "80",
            "21"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué permite identificar una URL?",
          "answers": [
            "Una conexión TCP activa",
            "Un registro de encaminamiento",
            "Un recurso de Internet",
            "Una interfaz de red física"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué componente de una URL puede especificarse opcionalmente según el temario?",
          "answers": [
            "El identificador del recurso",
            "El número de puerto",
            "El nombre del servidor",
            "El método de acceso"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué función cumple HTML?",
          "answers": [
            "Describir páginas web",
            "Gestionar direcciones IP",
            "Resolver nombres de dominio",
            "Transportar segmentos TCP"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué caracteriza a HTTP como servicio sin estado?",
          "answers": [
            "Mantiene una sesión por cada usuario",
            "Identifica al usuario en cada conexión",
            "No conserva el estado de las peticiones",
            "Almacena el historial de cada cliente"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué tipos de mensajes intercambia HTTP?",
          "answers": [
            "Petición y respuesta",
            "Oferta y aceptación",
            "Registro y actualización",
            "Consulta y notificación"
          ],
          "correct": 0
        },
        {
          "question": "¿Cómo se codifican las líneas de una petición HTTP según el temario?",
          "answers": [
            "ASCII",
            "Unicode UTF-16",
            "Base64",
            "Binario puro"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué contiene la primera línea de una petición HTTP?",
          "answers": [
            "Versión, código y texto de estado",
            "Método, URL y versión",
            "Usuario, contraseña y puerto",
            "Servidor, fecha y tipo de contenido"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué separa las cabeceras HTTP del cuerpo del mensaje?",
          "answers": [
            "Un código de estado",
            "Un campo de longitud",
            "Una línea de autorización",
            "Una línea vacía"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué contiene la línea de estado de una respuesta HTTP?",
          "answers": [
            "Versión, código y texto de estado",
            "Método, URL y versión del protocolo",
            "Ruta, puerto y nombre del servidor",
            "Fecha, servidor y tipo de contenido"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué indica el código HTTP 200?",
          "answers": [
            "Recurso trasladado permanentemente",
            "Versión HTTP no soportada",
            "Solicitud procesada correctamente",
            "Petición con formato incorrecto"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué código HTTP indica un traslado permanente del recurso?",
          "answers": [
            "301",
            "304",
            "404",
            "400"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué indica el código HTTP 400?",
          "answers": [
            "Acceso no autorizado",
            "Petición errónea",
            "Recurso no encontrado",
            "Objeto no modificado"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué código HTTP indica que el documento no se encuentra en el servidor?",
          "answers": [
            "404",
            "401",
            "301",
            "505"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué indica el código HTTP 505?",
          "answers": [
            "Método de acceso no especificado",
            "Documento solicitado no encontrado",
            "Petición procesada correctamente",
            "Versión HTTP no soportada"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué sucede tras enviar un objeto en una conexión HTTP no persistente?",
          "answers": [
            "Se mantiene la conexión TCP",
            "Se inicia una sesión de usuario",
            "Se renueva la dirección IP",
            "Se cierra la conexión TCP"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué tipo de conexión utiliza HTTP/1.1 por defecto?",
          "answers": [
            "Sin conexión",
            "No persistente",
            "Persistente",
            "De difusión"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué ventaja ofrece una conexión HTTP persistente frente a una no persistente?",
          "answers": [
            "Menos RTT",
            "Mayor número de establecimientos TCP",
            "Más fases de slow start",
            "Más conexiones TCP"
          ],
          "correct": 0
        },
        {
          "question": "¿En qué cabecera envía el cliente sus credenciales HTTP?",
          "answers": [
            "WWW-Authenticate",
            "Set-Cookie",
            "Authorization",
            "Content-Type"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué código devuelve el servidor HTTP cuando requiere autenticación según el temario?",
          "answers": [
            "404",
            "401",
            "304",
            "505"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué cabecera utiliza el servidor para enviar una cookie al cliente?",
          "answers": [
            "Set-Cookie",
            "If-Modified-Since",
            "Cookie",
            "Authorization"
          ],
          "correct": 0
        },
        {
          "question": "¿Qué cabecera utiliza el cliente para devolver una cookie al servidor?",
          "answers": [
            "WWW-Authenticate",
            "Cookie",
            "Last-Modified",
            "Set-Cookie"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué cabecera permite indicar la fecha de una copia local en un GET condicional?",
          "answers": [
            "WWW-Authenticate",
            "Accept-Language",
            "If-Modified-Since",
            "Content-Length"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué código HTTP indica que la copia almacenada sigue actualizada?",
          "answers": [
            "200",
            "400",
            "304",
            "301"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué hace un proxy si dispone del objeto solicitado en su caché?",
          "answers": [
            "Redirige al cliente al servidor origen",
            "Devuelve el objeto al cliente",
            "Rechaza la petición del cliente",
            "Solicita el objeto al servidor origen"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué efecto tiene una caché web cercana sobre el enlace de acceso a Internet?",
          "answers": [
            "Traslada todo el tráfico a Internet",
            "Reduce el tráfico web externo",
            "Aumenta las peticiones al origen",
            "Incrementa las conexiones al origen"
          ],
          "correct": 1
        },
        {
          "question": "¿Qué hace un proxy si no tiene el objeto solicitado en caché?",
          "answers": [
            "Devuelve siempre un código 304",
            "Cierra la conexión sin respuesta",
            "Lo solicita al servidor origen",
            "Obliga al cliente a resolver otro dominio"
          ],
          "correct": 2
        },
        {
          "question": "¿Qué protocolo permite administrar remotamente elementos de una red?",
          "answers": [
            "GOPHER",
            "NFS",
            "IRC",
            "SNMP"
          ],
          "correct": 3
        },
        {
          "question": "¿Qué aplicación permite compartir directorios entre distintos hosts?",
          "answers": [
            "TALK",
            "X.500",
            "NFS",
            "IRC"
          ],
          "correct": 2
        }
      ]
    }
  ]
};
