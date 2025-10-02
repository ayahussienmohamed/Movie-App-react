"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.LoaderAction = void 0;

var LoaderAction = function LoaderAction(payload) {
  return {
    type: "LOADER_ACTION",
    payload: payload
  };
};

exports.LoaderAction = LoaderAction;