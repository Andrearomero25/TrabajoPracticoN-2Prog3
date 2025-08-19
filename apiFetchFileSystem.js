const API_URL = 'https://fakestoreapi.com';
const fs = require('fs');
const path = require('path');

// Archivo local para persistencia
const LOCAL_JSON_PATH = path.join(__dirname, 'productos.json');

/*
Funcionalidad:

API_URL: Define la URL base de la API que vamos a consumir

fs: Importa el módulo FileSystem de Node.js para trabajar con archivos

path: Importa el módulo Path para manejar rutas de archivos

LOCAL_JSON_PATH: Crea la ruta completa al archivo donde guardaremos los productos
 */


// Función auxiliar para hacer peticiones HTTP
async function fetchData(url, options = {}) {
    try {
        const response = await fetch(url, options);
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status} ${response.statusText}`);
        }
        return await response.json();
    } catch (error) {
        console.error('Error en la petición:', error.message);
        return null;
    }
}

/* 
Funcionalidad:

Es una función genérica que maneja todas las peticiones HTTP

Recibe una URL y opciones (método, headers, body)

Verifica si la respuesta es exitosa (código 200-299)

Convierte la respuesta a JSON

Maneja errores de manera centralizada
*/ 


// 1. Recuperar la información de todos los productos (GET)
async function getAllProducts() {
    console.log('\n1. Obteniendo todos los productos...');
    const products = await fetchData(`${API_URL}/products`);
    if (products) {
        console.log(`Se obtuvieron ${products.length} productos`);
    }
    return products;
}

/*
Funcionalidad:

Hace GET a /products para obtener todos los productos

Muestra en consola cuántos productos se obtuvieron

Retorna el array de productos
*/


// 2. Recuperar la información de un número limitado de productos (GET con parámetro)
async function getLimitedProducts(limit = 5) {
    console.log(`\n2. Obteniendo ${limit} productos...`);
    const products = await fetchData(`${API_URL}/products?limit=${limit}`);
    if (products) {
        console.log(`Productos obtenidos: ${products.length}`);
        products.forEach((p, i) => {
            console.log(`${i + 1}. ${p.title} - $${p.price}`);
        });
    }
    return products;
}

/*
Funcionalidad:

Hace GET a /products?limit=X para obtener X productos

El parámetro limit controla cuántos productos retornar

Muestra información detallada de cada producto en consola
 */


// 3. Persistir los datos de la consulta anterior en un archivo local JSON
async function saveProductsToFile(products) {
    console.log('\n3. Guardando productos en archivo local...');
    try {
        fs.writeFileSync(LOCAL_JSON_PATH, JSON.stringify(products, null, 2));
        console.log(`Productos guardados en: ${LOCAL_JSON_PATH}`);
        return true;
    } catch (error) {
        console.error('Error al guardar productos en archivo:', error);
        return false;
    }
}

/*
Funcionalidad:

Toma un array de productos y los guarda en un archivo JSON

JSON.stringify(products, null, 2) formatea el JSON con indentación de 2 espacios

writeFileSync escribe sincrónicamente en el archivo

Retorna true/false indicando éxito/error
*/


// 4. Agregar un nuevo producto (POST)
async function addNewProduct(newProduct) {
    console.log('\n4. Agregando nuevo producto...');
    const product = await fetchData(`${API_URL}/products`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(newProduct)
    });
    
    if (product) {
        console.log('Producto agregado correctamente:', {
            id: product.id,
            title: product.title,
            price: product.price
        });
    }
    return product;
}

/*
Funcionalidad:

Hace POST a /products para crear un nuevo producto

Configura el header Content-Type: application/json

Convierte el objeto producto a JSON con JSON.stringify()

La API responde con el producto creado (incluyendo ID generado)
*/


// 5. Buscar la información de un determinado producto por ID (GET)
async function getProductById(id) {
    console.log(`\n5. Buscando producto con ID ${id}...`);
    const product = await fetchData(`${API_URL}/products/${id}`);
    if (product) {
        console.log('Producto encontrado:', {
            id: product.id,
            title: product.title,
            price: product.price,
            category: product.category
        });
    } else {
        console.log(`Producto con ID ${id} no encontrado`);
    }
    return product;
}
/*
Funcionalidad:

Hace GET a /products/{id} para obtener un producto específico

Muestra información detallada del producto en consola

Maneja el caso donde el producto no existe
*/


// 6. Eliminar un producto (DELETE)
async function deleteProduct(id) {
    console.log(`\n6. Eliminando producto con ID ${id}...`);
    const product = await fetchData(`${API_URL}/products/${id}`, {
        method: 'DELETE'
    });
    
    if (product) {
        console.log('Producto eliminado correctamente');
    }
    return product;
}

/*
Funcionalidad:

Hace DELETE a /products/{id} para eliminar un producto

La API generalmente responde con el producto eliminado

No necesita body ni headers especiales
*/


// 7. Modificar los datos de un producto (UPDATE)
async function updateProduct(id, updatedData) {
    console.log(`\n7. Actualizando producto con ID ${id}...`);
    const product = await fetchData(`${API_URL}/products/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(updatedData)
    });
    
    if (product) {
        console.log('Producto actualizado correctamente:', {
            id: product.id,
            title: product.title,
            price: product.price
        });
    }
    return product;
}

/*
Funcionalidad:

Hace PUT a /products/{id} para actualizar un producto

Envía solo los campos que se quieren actualizar

La API responde con el producto completo actualizado
*/


// 8. FileSystem: Agregar producto al archivo local
function addProductToLocalFile(product) {
    console.log('\n8. Agregando producto al archivo local...');
    try {
        let products = [];
        
        // Leer archivo existente si existe
        if (fs.existsSync(LOCAL_JSON_PATH)) {
            const fileContent = fs.readFileSync(LOCAL_JSON_PATH, 'utf-8');
            products = JSON.parse(fileContent);
        }
        
        // Verificar si el producto ya existe
        const existingIndex = products.findIndex(p => p.id === product.id);
        if (existingIndex >= 0) {
            products[existingIndex] = product;
            console.log('Producto actualizado en archivo local');
        } else {
            products.push(product);
            console.log('Producto agregado al archivo local');
        }
        
        // Guardar de vuelta al archivo
        fs.writeFileSync(LOCAL_JSON_PATH, JSON.stringify(products, null, 2));
        console.log(`Archivo actualizado. Total de productos: ${products.length}`);
    } catch (error) {
        console.error('Error al agregar producto al archivo local:', error);
    }
}

/*
Funcionalidad:

Lee el archivo existente (si existe)

Parsea el contenido JSON a un array

Busca si el producto ya existe por ID

Si existe, lo actualiza; si no, lo agrega

Guarda el array actualizado en el archivo
*/


// 9. FileSystem: Eliminar los productos superiores a un determinado valor
function removeProductsAbovePrice(priceLimit) {
    console.log(`\n9. Eliminando productos con precio mayor a $${priceLimit}...`);
    try {
        if (!fs.existsSync(LOCAL_JSON_PATH)) {
            console.log('Archivo local no existe');
            return;
        }
        
        const fileContent = fs.readFileSync(LOCAL_JSON_PATH, 'utf-8');
        let products = JSON.parse(fileContent);
        
        // Filtrar productos
        const originalCount = products.length;
        products = products.filter(product => product.price <= priceLimit);
        const removedCount = originalCount - products.length;
        
        // Guardar de vuelta al archivo
        fs.writeFileSync(LOCAL_JSON_PATH, JSON.stringify(products, null, 2));
        console.log(`Eliminados ${removedCount} productos. Restantes: ${products.length}`);
    } catch (error) {
        console.error('Error al eliminar productos del archivo local:', error);
    }
}

/*
Funcionalidad:

Lee el archivo de productos

Filtra los productos, manteniendo solo aquellos con precio <= al límite

Calcula cuántos productos fueron eliminados

Guarda el array filtrado en el archivo
*/


// 10. Leer y mostrar contenido del archivo local
function readLocalFile() {
    console.log('\n10. Leyendo archivo local...');
    try {
        if (!fs.existsSync(LOCAL_JSON_PATH)) {
            console.log('El archivo local no existe');
            return [];
        }
        
        const fileContent = fs.readFileSync(LOCAL_JSON_PATH, 'utf-8');
        const products = JSON.parse(fileContent);
        console.log(`Productos en archivo local: ${products.length}`);
        products.forEach((p, i) => {
            console.log(`${i + 1}. ${p.title} - $${p.price}`);
        });
        return products;
    } catch (error) {
        console.error('Error al leer archivo local:', error);
        return [];
    }
}

/*
Funcionalidad:

Verifica si el archivo existe

Lee y parsea el contenido JSON

Muestra información de cada producto en consola

Retorna el array de productos
*/


// Función principal que ejecuta todas las operaciones en secuencia
async function main() {
    console.log(' \n        **********   INICIO  ********   ');
    console.log(' \n  **********   TP 2: FETCH Y FILESYSTEM  ********   ');
    
    // Operaciones con API
    await getAllProducts();
    
    const limitedProducts = await getLimitedProducts(3);
    if (limitedProducts) {
        await saveProductsToFile(limitedProducts);
    }
    
    const newProduct = {
        title: 'Nuevo Producto de Ejemplo',
        price: 29.99,
        description: 'Este es un producto de ejemplo creado para el TP',
        category: 'electronics',
        image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg'
    };
    
    const addedProduct = await addNewProduct(newProduct);
    if (addedProduct) {
        addProductToLocalFile(addedProduct);
    }
    
    await getProductById(1);
    
    await updateProduct(2, { 
        title: 'Producto Actualizado', 
        price: 39.99,
        description: 'Descripción actualizada del producto'
    });
    
    await deleteProduct(3);
    
    // Operaciones con FileSystem
    const localProduct = {
        id: 100,
        title: 'Producto Exclusivo Local',
        price: 89.99,
        description: 'Este producto solo existe en el archivo local',
        category: 'local'
    };
    addProductToLocalFile(localProduct);
    
    readLocalFile();
    removeProductsAbovePrice(50);
    readLocalFile();
    
    console.log('\n ******** TODAS LAS OPERACIONES COMPLETADAS ********');
    console.log('\n              ******** FIN PROGRAMA ********');
}

// Ejecutar el programa
main().catch(error => {
    console.error('Error en la ejecución:', error);
});

/*
Funcionalidad:

Orquesta la ejecución de todas las operaciones en orden

Maneja errores globales con .catch()

Proporciona mensajes claros de inicio y fin
*/


/*
Flujo Completo del Programa
Inicialización: Configura URLs y módulos

Operaciones API: GET todos → GET limitados → POST → GET por ID → PUT → DELETE

Persistencia: Guarda productos en archivo JSON

Operaciones Archivo: Agrega producto → Lee → Filtra por precio → Lee nuevamente

Verificación: Cada paso muestra resultados en consola

Manejo de Errores: Todas las operaciones tienen try-catch
*/