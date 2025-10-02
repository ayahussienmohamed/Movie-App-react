"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;

var _redux = require("redux");

var _reduxDevtoolsExtension = require("redux-devtools-extension");

var _FavReducer = _interopRequireDefault(require("./Reducer/FavReducer"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

var rootReducer = (0, _redux.combineReducers)({
  favorite: _FavReducer["default"]
});
var store = (0, _redux.legacy_createStore)(rootReducer, (0, _reduxDevtoolsExtension.composeWithDevTools)());
var _default = store;
exports["default"] = _default;