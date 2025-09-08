import {configureStore} from '@reduxjs/toolkit';
import todoReducer from '../Feture/TodoSlice'
import reducer from '../Feture/TodoSlice';
// import { Store} from 'redux';


export const Store = configureStore({
    reducer:todoReducer
})