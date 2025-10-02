"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.changeLanguage = void 0;

var changeLanguage = function changeLanguage(payload) {
  return {
    type: "CHANGE_LANGUAGE",
    payload: payload
  };
};

exports.changeLanguage = changeLanguage;