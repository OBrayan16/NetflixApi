//Utilizamos module.export para exportar objetos para que puedan ser utilizados en otras clases
module.exports = (sequelize, Sequelize) => {
    // Usamos sequelize.define para definir el nombre de la entidad en la BD, en este caso "pelicula"
    // Usamos Sequelize para definir el tipo de datos de cada atributo de la entidad 
    const Pelicula = sequelize.define("pelicula", {
        Nombre: {
            type: Sequelize.STRING
        },
        Sinopsis: {
            type: Sequelize.TEXT // Cambiado a TEXT para permitir textos largos
        },
        Actores: {
            type: Sequelize.STRING
        },
        Duracion: {
            type: Sequelize.INTEGER // Cambiado a INTEGER porque son minutos
        },
        Tipo: {
            type: Sequelize.STRING
        },
        Categoria: {
            type: Sequelize.STRING
        },
        Año_Lanzamiento: {
            type: Sequelize.INTEGER // Cambiado a INTEGER porque es un año numérico
        }
    });

    return Pelicula;
};