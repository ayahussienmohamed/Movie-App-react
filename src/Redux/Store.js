// src/redux/store.js
import { applyMiddleware, createStore } from "redux";
 import {composeWithDevTools} from "redux-devtools-extension"
import CompineReducer from "./Reducer/CompineReducer";
import { thunk } from "redux-thunk";

const MyStore = createStore(CompineReducer,composeWithDevTools(applyMiddleware(thunk)));

export default MyStore;
