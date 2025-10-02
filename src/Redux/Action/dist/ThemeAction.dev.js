"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.changeTheme = void 0;

var changeTheme = function changeTheme(payload) {
  return {
    type: "CHANGE_THEME",
    payload: payload
  };
};

exports.changeTheme = changeTheme;