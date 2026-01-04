import { configureStore } from "@reduxjs/toolkit";
import Cart from "../reducer/Cart"
import storage from "redux-persist/lib/storage";
import { persistReducer } from "redux-persist";
import { combineReducers } from "@reduxjs/toolkit";

const Config = {
        key: "root",
        storage,
    };

    const allReducers = combineReducers({
    productCart: Cart
    })

    const reducers = persistReducer(Config, allReducers);

const Store =configureStore({
    reducer:reducers

});
export default Store


