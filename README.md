# Trabajo Práctico N° 2 - JavaScript Fetch y FileSystem

## 📋 Información del Grupo
**Número de Grupo:** BI 
**Integrantes:**
- Romero, Andrea
- Mendieta, Jorgelina Elizabeth
- Peluffo Bou, Verónica
- Iglesias, Alan
- Broese, Anabella
- Saboiardo, Tamara


## 🎯 Objetivos
Aplicar los conceptos del API Fetch y manejo de archivos con FileSystem en JavaScript, ejecutando el código en el entorno Node.js.

## 📖 Descripción
Script de JavaScript que realiza consultas HTTP (GET, POST, PUT, DELETE) al API [FakeStoreAPI](https://fakestoreapi.com/) y persiste la información en un archivo local en formato JSON.

## 🚀 Funcionalidades Implementadas

### 🔄 API Fetch Operations
- ✅ **GET ALL** - Recuperar información de todos los productos
- ✅ **GET LIMITED** - Recuperar número limitado de productos
- ✅ **GET BY ID** - Buscar producto por ID
- ✅ **POST** - Agregar nuevo producto
- ✅ **PUT** - Modificar datos de un producto
- ✅ **DELETE** - Eliminar un producto

### 💾 FileSystem Operations
- ✅ **Persistir datos** - Guardar datos de consultas en archivo JSON local
- ✅ **Agregar producto** - Añadir productos al archivo local
- ✅ **Eliminar por precio** - Eliminar productos superiores a determinado valor

## 📁 Estructura del Proyecto


## 🛠️ Tecnologías Utilizadas
- **JavaScript ES6+**
- **Node.js** (v18 o superior)
- **API Fetch** (nativo en Node.js)
- **FileSystem API** (fs module)
- **FakeStoreAPI** (https://fakestoreapi.com/)

## ⚙️ Instalación y Ejecución

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/Andrearomero25/TrabajoPracticoN-2Prog3.git
   cd TrabajoPracticoN-2Prog3

   npm install
   node src/main.js

   📋 Script de Ejecución
El script realizará las siguientes operaciones en orden:
Consulta todos los productos de la API
Obtiene un número limitado de productos
Persiste los datos en data/products.json
Agrega un nuevo producto a la API
Busca un producto específico por ID
Modifica un producto existente
Elimina un producto
Opera sobre el archivo local: agrega y elimina productos por precio

📊 Ejemplo de Salida

<img width="1366" height="709" alt="Captura de pantalla (611)" src="https://github.com/user-attachments/assets/3ae9618b-258b-45c1-826e-ac2352ce43d1" />
<img width="1366" height="696" alt="Captura de pantalla (612)" src="https://github.com/user-attachments/assets/92005664-7d72-49c4-9120-9e1eb2eb0dcc" />



📝 Consideraciones

El archivo products.json se crea automáticamente en la primera ejecución

Las operaciones de FileSystem son sincrónicas para este ejercicio

Se implementan validaciones de errores para todas las operaciones

Los cambios en la API no son persistentes (FakeStoreAPI es de prueba)


📧 Contacto

Curso: Programación III - 2025 2do cuatrimestre

Carrera: Tecnicatura Universitaria en Desarrollo Web

Facultad: Ciencias de la Administración - UNER




