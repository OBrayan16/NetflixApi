// Importamos los modelos desde la carpeta models
const db = require("../models");
// Asegúrate de usar el mismo nombre que le diste en models/index.js (db.peliculas)
const Pelicula = db.peliculas; 
const Op = db.Sequelize.Op;

// Create and Save a new Pelicula
exports.create = (req, res) => {
  // Validamos que el nombre no venga vacío
  if (!req.body.Nombre) {
    res.status(400).send({
      message: "El contenido (Nombre) no puede estar vacío!"
    });
    return;
  }

  // Armamos el objeto pelicula con los datos del request
  // Nota: Asegúrate de enviar los datos en tu JSON del frontend/Postman con estos mismos nombres
  const pelicula = {
    Nombre: req.body.Nombre,
    Sinopsis: req.body.Sinopsis,
    Actores: req.body.Actores,
    Duracion: req.body.Duracion, // Recuerda que esto debe ser un número (minutos)
    Tipo: req.body.Tipo,
    Categoria: req.body.Categoria,
    Año_Lanzamiento: req.body.Año_Lanzamiento // Recuerda que esto debe ser un número (ej. 2024)
  };

  // Guardamos la nueva película en la base de datos
  Pelicula.create(pelicula)
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Ocurrió algún error al crear la Película."
      });
    });
};

// Retrieve all Peliculas from the database
exports.findAll = (req, res) => {
  const nombre = req.query.Nombre;
  // Buscador por nombre (como LIKE '%nombre%')
  var condition = nombre ? { Nombre: { [Op.iLike]: `%${nombre}%` } } : null;

  Pelicula.findAll({ where: condition })
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Ocurrió algún error al obtener las películas."
      });
    });
};

// Find a single Pelicula by id
exports.findOne = (req, res) => {
  const id = req.params.id;

  Pelicula.findByPk(id)
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({
          message: `No se pudo encontrar la Película con id=${id}.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error al recuperar la Película con id=" + id
      });
    });
};

// Update a Pelicula by id
exports.update = (req, res) => {
  const id = req.params.id;

  Pelicula.update(req.body, {
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "La Película fue actualizada exitosamente."
        });
      } else {
        res.send({
          message: `No se puede actualizar la Película con id=${id}. ¡Tal vez la Película no fue encontrada o req.body está vacío!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error actualizando la Película con id=" + id
      });
    });
};

// Delete a Pelicula by id
exports.delete = (req, res) => {
  const id = req.params.id;

  Pelicula.destroy({
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "¡La Película fue eliminada exitosamente!"
        });
      } else {
        res.send({
          message: `No se puede eliminar la Película con id=${id}. ¡La película no fue encontrada!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "No se pudo eliminar la Película con id=" + id
      });
    });
};

// Delete all Peliculas
exports.deleteAll = (req, res) => {
  Pelicula.destroy({
    where: {},
    truncate: false
  })
    .then(nums => {
      res.send({ message: `¡${nums} Películas fueron eliminadas exitosamente!` });
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Ocurrió algún error al eliminar todas las películas."
      });
    });
};