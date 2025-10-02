"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;

var _redux = require("redux");

var _reduxDevtoolsExtension = require("redux-devtools-extension");

var _CompineReducer = _interopRequireDefault(require("./Reducer/CompineReducer"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

// src/redux/store.js
var MyStore = (0, _redux.createStore)(_CompineReducer["default"], (0, _reduxDevtoolsExtension.composeWithDevTools)());
var _default = MyStore;
exports["default"] = _default;