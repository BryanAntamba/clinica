'use strict'
var express=require('express');
var DoctorController=require('../controllers/clinica');
var routes=express.Router();
var multipart=require('connect-multiparty');
var multiPartMiddleware=multipart({uploadDir:'./uploads'});

//Pagina de inicio
routes.get('/home', DoctorController.home);
// Guardar información de un doctor
routes.post('/guardar-doctor', DoctorController.saveDoctor);
// Ver información de los doctores
routes.get('/doctores', DoctorController.getDoctores);
// Obtener datos de un doctor
routes.get('/doctor/:id', DoctorController.getDoctor);
// Eliminar doctor
routes.delete('/doctor/:id', DoctorController.deleteDoctor);
// Actualizar doctor
routes.put('/doctor/:id', DoctorController.updateDoctor);

module.exports=routes;
