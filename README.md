Torneo Relámpago del Barrio

Este proyecto es una actividad de equipo desarrollada para el curso de Algoritmia 2, durante las semanas 1 y 2 esta hecho con JavaScript y Node.js
El programa analiza los resultados de un torneo de microfútbol y muestra la información ordenada desde la consola. Durante el proceso, revisa los partidos registrados, descarta los que tienen errores y construye la tabla de posiciones.

¿Qué hace el programa?

- Comprueba que los partidos tengan datos validos.
- Descarta los partidos entre el mismo equipo, con marcadores negativos o con goles decimales.
- Actualiza partidos jugados, victorias, empates, derrotas, goles y puntos.
- Ordena la tabla por puntos, diferencia de goles y goles a favor.
- Muestra los equipos invictos y el total de goles.
- Identifica al campeón y al goleador del torneo.
- Muestra los goles a favor de cada equipo con una barra visual.

El puntaje se calcula así: **3 puntos por victoria, 1 por empate y 0 por derrota**.

Como probar las funciones

El proyecto incluye pruebas sencillas para comprobar por separado las funciones principales:
node pruebas/pruebaA.js
node pruebas/pruebaB.js
node pruebas/pruebaC.js

Archivos principales

- datos.js: contiene los equipos, partidos y goleadores.
- main.js: ejecuta el programa y organiza los resultados que se muestran.
- src/equipos.js: crea la tabla y registra los partidos.
- src/resultados.js: valida los partidos y describe sus resultados.
- src/reportes.j: ordena la tabla y calcula los datos del resumen.
- pruebas/: contiene ejemplos de prueba para las funciones.

 Equipo

- Lauren M taborda
- Miguel angel hernandez 
- Juan Miguel