

const movies = require("../models/movieModel");


exports.getAllMovies = (req, res) => {
  res.status(200).json(movies);
};

exports.getMovieById = (req, res) => {
  const id = parseInt(req.params.id, 10);
  const movie = movies.find((m) => m.id === id);

  if (!movie) {
    return res.status(404).json({ message: "Film non trouvé" });
  }

  res.status(200).json(movie);
};