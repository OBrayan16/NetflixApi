module.exports = app => {
  // Importamos el controlador de películas
  const peliculas = require("../controllers/pelicula.controller.js");
  var router = require("express").Router();

  // Create a new Pelicula
  // Ej. POST http://localhost:8080/api/peliculas/create/
  router.post("/create/", peliculas.create);
  
  // Retrieve all Peliculas
  // Ej. GET http://localhost:8080/api/peliculas/
  router.get("/", peliculas.findAll);
  
  // Retrieve a single Pelicula by id
  // Ej. GET http://localhost:8080/api/peliculas/1
  router.get("/:id", peliculas.findOne);
  
  // Update a Pelicula by id
  // Ej. PUT http://localhost:8080/api/peliculas/update/1
  router.put("/update/:id", peliculas.update);
  
  // Delete a Pelicula by id
  // Ej. DELETE http://localhost:8080/api/peliculas/delete/1
  router.delete("/delete/:id", peliculas.delete);
  
  // Delete all Peliculas
  // Ej. DELETE http://localhost:8080/api/peliculas/delete/
  router.delete("/delete/", peliculas.deleteAll);

  // app.use("/prefijo", router) simplifica el URI final
  // Ej. http://localhost:puerto/api/peliculas
  app.use("/api/peliculas", router);
};