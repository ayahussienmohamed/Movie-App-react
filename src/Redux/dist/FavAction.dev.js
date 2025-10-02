"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.removeFavorite = exports.addFavorite = void 0;

var _types = require("./types");

// src/Redux/FavAction.js
var addFavorite = function addFavorite(movie) {
  return {
    type: _types.ADD_FAVORITE,
    payload: movie
  };
};

exports.addFavorite = addFavorite;

var removeFavorite = function removeFavorite(id) {
  return {
    type: _types.REMOVE_FAVORITE,
    payload: id
  };
};

exports.removeFavorite = removeFavorite;