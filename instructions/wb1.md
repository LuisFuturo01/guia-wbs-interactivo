# WORKBOOK 1: Instalación de MySQL

**Materia:** INF-272 Taller de base de datos
**Docente:** M.Sc. Augusto Cesar Lunasco Cusi
**Grupo:** 2 - Central Obrera de Base de Datos (COB)

## Características del SGBD
* **Versión:** MySQL 8.0.x (incluida en XAMPP 8.x)
* **Sistema Operativo:** Windows 10/11 (también compatible con Linux y macOS)

## Prerrequisitos
* Tener permisos de administrador en el equipo.
* Descargar el instalador de XAMPP.
* Al menos 2 GB de memoria RAM recomendados.
* Aproximadamente 1 GB de espacio libre en disco.
* Conexión a Internet para descargar XAMPP.

## Proceso de Instalación

**Paso 1: Descargar XAMPP**
Descargar XAMPP desde la página oficial: https://www.apachefriends.org/es/index.html.
*Nota:* Dependiendo del sistema operativo de su equipo, debe descargar la versión que se adapte al equipo, en este caso instalaremos la versión de Windows.
![Paso 1](wbs_public/wb1_img1.png)

**Paso 2: Ejecutar el instalador**
Abrimos la descarga ya completada (`xampp-windows-x64-8.2.12-0-installer.exe`).
![Paso 2](wbs_public/wb1_img2.png)

**Paso 3: Permisos del antivirus**
Probablemente si tienes un antivirus te pida otorgar permisos para la instalación. Deberá seleccionar la opción "Sí".
![Paso 3](wbs_public/wb1_img3.png)

**Paso 4: Control de Cuentas de Usuario (UAC)**
De la misma manera debe seleccionar "Aceptar" en el apartado de advertencia del Control de Cuentas de Usuario.
![Paso 4](wbs_public/wb1_img4.png)

**Paso 5: Ventana de Setup**
En la siguiente ventana, haz clic en "Next".

**Paso 6: Seleccionar Componentes**
Se recomienda dejar todo seleccionado por defecto (Server Apache, MySQL, PHP, phpMyAdmin, etc.), para luego seleccionar "Next".
![Paso 6](wbs_public/wb1_img5.png)

**Paso 7: Directorio de Instalación**
Aquí nos da la dirección de ruta por defecto (`C:\xampp`). Se recomienda no moverlo, para luego darle clic a "Next" nuevamente.

**Paso 8: Selección de Lenguaje**
Escogemos el lenguaje. Se recomienda dejarlo por defecto en inglés, y luego seguimos seleccionando "Next".

**Paso 9: Finalizar la Instalación**
Se empezará la instalación. Finalizando, seleccionamos "Finish" para iniciar el Control Panel.
![Paso 9](wbs_public/wb1_img6.png)

## Configuración y Creación de la Base de Datos

**Paso 10: Iniciar XAMPP**
Una vez correctamente instalado debemos buscar la aplicación en la barra de búsqueda y la abrimos.
![Paso 10](wbs_public/wb1_img7.png)

**Paso 11: Activar Servicios**
Nos llevará a la ventana del XAMPP Control Panel. Debemos darle clic a "Start" tanto en Apache como en MySQL.
![Paso 11](wbs_public/wb1_img8.png)

**Paso 12: Acceder a phpMyAdmin**
Una vez que ambos servicios estén activos (en color verde), hacer clic en "Admin" del módulo MySQL. Automáticamente se abrirá el navegador web con la dirección `http://localhost/phpmyadmin`, donde se podrá administrar el servidor de bases de datos MySQL.

**Paso 13: Crear la Base de Datos**
En la página principal de phpMyAdmin, seleccionar la opción "Nueva" del menú lateral izquierdo. Luego, escribir el nombre de la base de datos, elegir la intercalación (por ejemplo, `MiprimerBD`, `utf8mb4_general_ci`) y hacer clic en "Crear".
![Paso 13](wbs_public/wb1_img9.png)

**Paso 14: Crear Tablas**
Una vez creada nuestra base de datos, al hacer clic en esta, nos llevará al apartado de creación de tablas. Para esto debemos detallar nombre de la tabla y nro de columnas, para luego darle en "Crear".
*Nota:* En phpMyAdmin podemos crear los elementos de la base de datos de dos maneras: manualmente mediante la interfaz gráfica o utilizando el apartado SQL, donde escribimos consultas para crear tablas, insertar datos, realizar consultas, crear procedimientos, funciones, vistas y otros objetos de la base de datos.

**Paso 15: Consola SQL**
Por otro lado, phpMyAdmin dispone del apartado "SQL", el cual funciona como una consola o editor de consultas. Desde este espacio es posible escribir y ejecutar instrucciones SQL directamente sobre la base de datos seleccionada.
![Paso 15](wbs_public/wb1_img10.png)