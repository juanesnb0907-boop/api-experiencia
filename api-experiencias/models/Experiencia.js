const mongoose = require('mongoose');

const experienciaSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  descripcion: { type: String, required: true },
  empresa: { type: String, required: true },
  ubicacion: { type: String, required: true },
  fechaInicio: { type: String, required: true },
  fechaFin: { type: String, required: true }
});

module.exports = mongoose.model('Experiencia', experienciaSchema);