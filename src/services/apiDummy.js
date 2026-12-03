// archivo apiDummy.js - INSTANCIA DE AXIOS
// axios.create() crea un "cliente" con configuración reutilizable: así no se repete la URL base en cada petición

import axios from 'axios';

export const apiDummy = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 10000, // si tarda más de 10 segundos, Axios lanza un error
});
