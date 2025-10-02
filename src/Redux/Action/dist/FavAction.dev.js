"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.removeFavorite = exports.addFavorite = void 0;

// src/Redux/FavAction.js
var addFavorite = function addFavorite(movie) {
  return {
    type: "ADD_FAVORITE",
    payload: movie
  };
};

exports.addFavorite = addFavorite;

var removeFavorite = function removeFavorite(id) {
  return {
    type: "REMOVE_FAVORITE",
    payload: id
  };
};

exports.removeFavorite = removeFavorite;