# WORKBOOK 9: Conectividad a Base de Datos

**Materia:** INF-272 Taller de base de datos  
**Docente:** M.Sc. Augusto Cesar Lunasco Cusi  

---

## I. Conectividad JavaScript - MySQL (Node.js)

### Definición
La conectividad JavaScript (Node.js) - MySQL es el proceso mediante el cual una aplicación escrita en el entorno de ejecución de JavaScript se comunica con un motor de base de datos MySQL para consultar, insertar, actualizar o eliminar información de forma asíncrona. 

Técnicamente, es la implementación de módulos y controladores (drivers) que implementan el protocolo cliente/servidor de MySQL sobre un socket TCP. Estos paquetes proporcionan librerías y APIs basadas en Promesas o Callbacks, permitiendo establecer canales de comunicación con el servidor de base de datos, enviar comandos SQL parametrizados y gestionar de manera no bloqueante los datos o metadatos devueltos por el motor.

### Tipos de Conectividad
| Tipo | Descripción | Nivel de uso |
| :--- | :--- | :--- |
| **mysql (Driver legacy)** | Fue el driver estándar inicial basado en callbacks. No soporta promesas de forma nativa ni Prepared Statements reales en el motor. | Descontinuada |
| **mysql2** | Driver nativo optimizado con soporte explícito para Promesas (`async/await`), Connection Pools, binarios TCP eficientes y consultas preparadas reales. | Recomendado |
| **ORMs (Sequelize / Prisma)** | Capas de abstracción que mapean objetos de JavaScript a tablas de MySQL. Permiten trabajar sin escribir SQL crudo y gestionan migraciones automáticamente. | Altamente recomendado |

### Cuadro de Sintaxis (Node.js)

| Función | Sintaxis | Descripción |
| :--- | :--- | :--- |
| **Conectar (Conexión única)** | `const conn = await mysql.createConnection({ host, user, password, database });` | Crea un socket TCP con la base de datos. |
| **Conectar (Pool de Conexiones)** | `const pool = mysql.createPool({ host, user, password, database, connectionLimit: 10 });` | Crea un conjunto administrado de conexiones reutilizables. |
| **Verificar conexión** | `try { await conn.ping(); } catch (err) { console.error(err); }` | Valida que el canal de comunicación con MySQL esté activo. |
| **Consulta SQL simple** | `const [rows] = await pool.query("SELECT * FROM tabla");` | Ejecuta una consulta directa retornando filas y metadatos. |
| **Liberar conexión del Pool** | `connection.release();` | Devuelve una conexión solicitada previamente al Pool para que pueda ser reutilizada. |
| **Cerrar conexión/Pool** | `await pool.end();` | Cierra de forma ordenada todas las conexiones activas en el Pool. |

---

## II. Conectividad Python - MySQL

### Definición
La conectividad Python - MySQL es el proceso mediante el cual una aplicación o script escrito en el lenguaje de programación Python se comunica con un motor de base de datos MySQL para realizar operaciones de consulta, inserción, actualización y eliminación de información.

Técnicamente, se basa en la implementación de la especificación estándar **PEP 249** (Python Database API Specification v2.0) a través de controladores (drivers) como `mysql-connector-python` o `PyMySQL`. Esta arquitectura permite gestionar la apertura de sockets TCP, la instanciación de objetos de tipo Cursor para la ejecución de comandos SQL y el control explícito del ciclo de vida de las transacciones (propiedades ACID) en el servidor de base de datos.

### Tipos de Conectividad
| Tipo de conectividad | Descripción |
| :--- | :--- |
| **MySQLdb (mysqlclient)** | Driver nativo escrito en C (wrapper de libmysqlclient). Muy rápido, pero requiere herramientas de compilación en el sistema operativo durante la instalación. |
| **mysql-connector-python** | Driver oficial desarrollado por Oracle puramente en Python. No requiere compiladores externos, cumple con el estándar PEP 249 y soporta características modernas de MySQL. |
| **ORMs (SQLAlchemy / Peewee)** | Capas de abstracción de alto nivel. SQLAlchemy es el estándar de la industria para mapear tablas a clases de Python, gestionar esquemas y construir consultas complejas mediante objetos. |

### Cuadro de Sintaxis (Python)

| Acción | Código de ejemplo |
| :--- | :--- |
| **Crear Conexión** | `conn = mysql.connector.connect(host="localhost", user="root", password="", database="tienda")` |
| **Verificar Conexión** | `if conn.is_connected(): print("Conexión activa")` |
| **Crear Cursor** | `cursor = conn.cursor()` |
| **Consulta SQL Simple** | `cursor.execute("SELECT * FROM productos")` |
| **Consulta Parametrizada (Preparada)** | `cursor.execute("SELECT * FROM productos WHERE id = %s", (id_producto,))` |
| **Obtener Todos los Resultados (SELECT)** | `registros = cursor.fetchall()` |
| **Obtener Un Solo Resultado (SELECT)** | `registro = cursor.fetchone()` |
| **Confirmar Cambios (INSERT/UPDATE/DELETE)** | `conn.commit()` |
| **Revertir Transacción** | `conn.rollback()` |
| **Cerrar Cursor** | `cursor.close()` |
| **Cerrar Conexión** | `conn.close()` |

---

## III. Módulo Práctico: Implementación de Consolas de Consultas SQL

El objetivo de estos miniproyectos es implementar una Consola de Consultas SQL interactiva, comparando cómo dos tecnologías modernas (Node.js y Python) resuelven la conectividad y el renderizado de datos.

### A. Miniproyecto: Consola SQL con Node.js y Express

**Introducción Técnica:**
Node.js opera como un servidor continuo no bloqueante. Se utiliza Express para levantar un servidor HTTP, gestionar peticiones POST/GET y renderizar dinámicamente la interfaz gráfica mediante un Pool de Conexiones.

**Prerrequisitos:**
1. Servidor MySQL activo (puerto 3306).
2. Paquetes: `express` y `mysql2`.
`npm install express mysql2`

**1. Archivo `database.js`:**
```javascript
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'tienda',
    port: 3306,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

console.log('Módulo de base de datos configurado.');
module.exports = pool;
```

**2. Archivo `server.js`:**
```javascript
const express = require('express');
const pool = require('./database');
const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send(generarVistaHTML('', null, null, null));
});

app.post('/', async (req, res) => {
    const sql = req.body.query;
    let resultados = null;
    let columnas = null;
    let errorSql = null;
    let esComandoDML = false;

    try {
        const [rows, fields] = await pool.query(sql);
        if (fields) {
            resultados = rows;
            columnas = fields.map(campo => campo.name);
        } else {
            esComandoDML = true;
        }
    } catch (error) {
        errorSql = error.message;
    }
    
    res.send(generarVistaHTML(sql, resultados, columnas, errorSql, esComandoDML));
});

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});

// FUNCIÓN DE RENDERIZADO (Server-Side Rendering manual)
function generarVistaHTML(sql, resultados, columnas, errorSql, esComandoDML) {
    // (Código HTML/CSS proporcionado en el material)
    return `<!DOCTYPE html>...`; 
}
```

**Ejecución:**
Correr `node server.js` y acceder a `http://localhost:3000`.

---

### B. Miniproyecto: Consola SQL con Python y Streamlit

**Introducción Técnica:**
En Python el flujo de datos es secuencial y basado en cursores. Se utiliza Streamlit para abstraer la capa de presentación HTML/CSS e integrar estructuras de datos (Pandas DataFrames) nativamente.

**Prerrequisitos:**
1. Servidor MySQL activo (puerto 3306).
2. Paquetes: `mysql-connector-python`, `streamlit`, `pandas`.
`pip install mysql-connector-python streamlit pandas`

**1. Archivo `database.py`:**
```python
import mysql.connector
from mysql.connector import Error
import streamlit as st

@st.cache_resource
def obtener_conexion():
    try:
        conexion = mysql.connector.connect(
            host='localhost',
            user='root',
            password='',
            database='tienda',
            port=3306
        )
        if conexion.is_connected():
            print("Conexión exitosa a MySQL establecida.")
            return conexion
    except Error as e:
        print(f"Error al conectar a MySQL: {e}")
        return None

if __name__ == "__main__":
    conn = obtener_conexion()
    if conn:
        print("Estado de la conexión:", conn.is_connected())
```

**2. Archivo `app.py`:**
```python
import streamlit as st
import pandas as pd
import mysql.connector
from database import obtener_conexion

st.set_page_config(page_title="Consola SQL Python", layout="wide")
st.title("Consola de Consultas SQL")
st.markdown("Usuario: root | Entorno: Python (Streamlit + Pandas)")

consulta_sql = st.text_area("Ingresa tu sentencia SQL:", height=150, placeholder="Ejemplo: SELECT * FROM productos;")

if st.button("Ejecutar Consulta Python", type="primary"):
    if consulta_sql.strip():
        conn = obtener_conexion()
        if conn and conn.is_connected():
            try:
                cursor = conn.cursor()
                cursor.execute(consulta_sql)
                
                if cursor.description:
                    resultados = cursor.fetchall()
                    columnas = cursor.column_names
                    df = pd.DataFrame(resultados, columns=columnas)
                    st.subheader(f"Resultados ({len(df)} filas encontradas)")
                    st.dataframe(df, use_container_width=True)
                else:
                    conn.commit()
                    st.success(f"Consulta ejecutada correctamente. Filas afectadas: {cursor.rowcount}")
                
                cursor.close()
            except mysql.connector.Error as err:
                st.error(f"Error en MySQL: {err.msg}")
        else:
            st.error("No se pudo establecer conexión con la base de datos.")
    else:
        st.warning("Por favor, ingresa una sentencia SQL antes de ejecutar.")
```

**Ejecución:**
Correr `streamlit run app.py` y acceder a `http://localhost:8501`.

---

**Repositorios de los Miniproyectos:**
1. [Python/Streamlit](https://github.com/Ery555/wb9-proy-python)
2. [Node.js/Express](https://github.com/Ery555/wb9-proy-nodejs)