"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;

var _redux = require("redux");

var _LangReducer = _interopRequireDefault(require("./LangReducer"));

var _ThemeReducer = _interopRequireDefault(require("./ThemeReducer"));

var _FavReducer = _interopRequireDefault(require("./FavReducer"));

var _LoaderReducer = _interopRequireDefault(require("./LoaderReducer"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

var _default = (0, _redux.combineReducers)({
  myThemeReducer: _ThemeReducer["default"],
  myLangReducer: _LangReducer["default"],
  myFavReducer: _FavReducer["default"],
  myLoaderReducer: _LoaderReducer["default"]
});

exports["default"] = _default;