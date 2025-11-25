"use strict"
var path = require('path');
var fs = require('fs');
var Doctor = require('../models/doctor');

var controller = {
    home: function (req, res) {
        return res.status(200).send("<h1>API Clínica - Bienvenido</h1>");
    },

    saveDoctor: function (req, res) {
        var doctor = new Doctor();
        var params = req.body;

        doctor.nombre = params.nombre;
        doctor.especialidad = params.especialidad;
        doctor.telefono = params.telefono;
        doctor.correo = params.correo;
        doctor.cedula = params.cedula;
        doctor.experiencia = params.experiencia;

        doctor.save()
            .then(doctorStored => {
                if (!doctorStored) return res.status(404).send({ message: 'No se guardó el doctor' })
                return res.status(200).send({ doctor: doctorStored });
            })
            .catch(err => {
                return res.status(500).send({ message: 'Error al guardar', error: err });
            });
    },

    getDoctores: function (req, res) {
        Doctor.find({}).exec()
            .then(doctores => {
                if (!doctores || doctores.length === 0)
                    return res.status(404).send({ message: 'No hay doctores para mostrar' });
                return res.status(200).send({ doctores });
            })
            .catch(err => {
                return res.status(500).send({ message: 'Error al recuperar los datos', error: err });
            });
    },

    getDoctor: function (req, res) {
        var doctorId = req.params.id;
        Doctor.findById(doctorId)
            .then(doctor => {
                if (!doctor) return res.status(404).send({ message: 'El doctor no existe' });
                return res.status(200).send({ doctor });
            })
            .catch(err => {
                if (err.name === 'CastError') {
                    return res.status(404).send({ message: 'Formato de ID de doctor no válido.' });
                }
                return res.status(500).send({ message: 'Error al recuperar los datos', error: err });
            });
    },

    deleteDoctor: function (req, res) {
        var doctorId = req.params.id;
        Doctor.findByIdAndDelete(doctorId)
            .then(doctorRemoved => {
                if (!doctorRemoved)
                    return res.status(404).send({ message: 'No se puede eliminar el doctor porque no existe' });
                return res.status(200).send({ doctor: doctorRemoved });
            })
            .catch(err => {
                if (err.name === 'CastError') {
                    return res.status(404).send({ message: 'Formato de ID de doctor no válido para eliminar' });
                }
                return res.status(500).send({ message: 'Error al eliminar los datos', error: err });
            });
    },

    updateDoctor: function (req, res) {
        var doctorId = req.params.id;
        var update = req.body;
        Doctor.findByIdAndUpdate(doctorId, update, { new: true })
            .then(doctorUpdate => {
                if (!doctorUpdate) return res.status(404).send({ message: 'El doctor no existe para actualizar' });
                return res.status(200).send({ doctor: doctorUpdate });
            })
            .catch(err => {
                if (err.name === 'CastError') {
                    return res.status(404).send({ message: 'Formato de ID de doctor no válido para actualizar.' });
                }
                return res.status(500).send({ message: 'Error al actualizar los datos', error: err });
            });
    }

}

module.exports = controller;