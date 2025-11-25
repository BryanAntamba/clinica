//Activamos el modo estricto de JavaScript para evitar errores comunes
"use strict"
//Creo una variable donde cotendra "express" las funciones y herramientas
var express=require("express");
// creamos otra variable para usar la libreria de body-parser
var bodyParser=require("body-parser");

//instancio mi variable app es igual a express.
//app sera el servidor y se configurara las rutas.
var app=express();
//Declaro una variable para poder definir la ruta de mi tienda
//este es el archivo que contiene las rutas.
var doctor_routes=require("./routes/clinica");
//todo que lo que llega y se envia se convierta en json
//configuramos el bodyParser para que pueda recibir los datos del formulario
//extend:false, significa que solo acepta datos simples.
app.use(bodyParser.urlencoded({extended:false}));
//Le damos permiso que el servidor reciba y convierta automaticamente a JSON
//todo en formulario.
app.use(bodyParser.json());
//Configuracion de cabeceras de las respuestas.
app.use((req,res,next)=>{
    //le damos permiso que cualquier dominio asceda a nuestra API
    res.header("Access-Control-Allow-Origin","*");
    //Lista de cabeceras aceptadas en las peticiones.
    res.header("Access-Control-Allow-Headers", "Autorization,X-API-KEY, X-Request-With, Content-Type, Accept, Access-Control-Allow, Request-Merthod");
    //Indica que los metodos HTTP estan permitidos en neustra API
    res.header("Access-Control-Allow-Methods","GET,POST,OPTIONS,PUT,DELETE");
    //Repite la lista de metodos permitidos para el cliente.
    res.header("Allow","GET,POST,OPTIONS,PUT,DELETE");
    //Permite continuar con la siguiente funcion o ruta.
    next();
})
//Indicamos que todas las rutas en "tienda_routes" se usaran bajo prefijo "/"
app.use("/",doctor_routes);
//Exportamos la instancia de express para ser utilizado en otro archivo (como index.js)
module.exports=app;