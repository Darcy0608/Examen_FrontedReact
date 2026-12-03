// Copia dist/index.html a dist/404.html.
// GitHub Pages no reescribe rutas de una SPA; con 404.html el router
// vuelve a cargar la app y react-router muestra la ruta correcta.
import { copyFileSync } from 'node:fs';

copyFileSync('dist/index.html', 'dist/404.html');
console.log('dist/404.html generado');
