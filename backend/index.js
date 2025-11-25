//condigo mas seguro y robusto de JavaScript
"use strict"
//Declaramos una variable llamada mongoose y la vamos a usar require donde le decimos
//que importe la libreria mongoose en nuestro index.js para poder usar MongoDB
var mongoose=require("mongoose");
//Defino otra variable con el puerto 3600, normalmente el backen corre en el puerto 3000
//para arriba, en este caso lo dejamos en 3600
var port="3600";
//promesas nativas de javascript
//instanciamos la variable mongoose y la retornamos como una promise global.
// Esto le indica a Mongoose que utilice Promise en su funcionamiento interno.
mongoose.Promise=global.Promise;
// Importamos la aplicación de Express.
// Definimos una variable donde cargamos el archivo app.js para que el 
// servidor pueda ejecutarse.
var app=require("./app");
//conexion a la base de datos
//definimos la ruta donde esta la base de datos de la variable que instanciamos
mongoose.connect("mongodb://localhost:27017/clinica")
// Como connect() devuelve una promesa, usamos .then() para ejecutar código
// cuando la conexión se establece correctamente.
.then(()=>{
    console.log("Conexion establecida con la BDD 'clinica'");
    // Levantamos el servidor en el puerto definido anteriormente.
    app.listen(port,()=>{
        console.log("Servidor corriendo en: http://localhost:"+port);
    })
})
// Si ocurre algún error al conectar, lo capturamos en .catch()
.catch(err=>console.log(err));