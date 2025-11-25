'use strict'
var mongoose = require('mongoose');
var Schema = mongoose.Schema;

// Esquema para la colección `doctores` en la BDD `clinica`.
var DoctorSchema = new Schema({
    nombre: String,
    especialidad: String,
    telefono: String,
    correo: String,
    cedula: String,
    experiencia: String
});

module.exports = mongoose.model('Doctor', DoctorSchema, 'doctores');

