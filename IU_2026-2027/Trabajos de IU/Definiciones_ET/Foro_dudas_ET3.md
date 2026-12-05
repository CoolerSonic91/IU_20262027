# Foro de dudas de la ET3: lo importante

Resumen del foro "Foro dudas de la ET3" de Moovi (leído el 5 de diciembre de 2026, 6 hilos).
Todas las respuestas son del profesor, Javier Rodeiro Iglesias.

## 1. Qué espera de la arquitectura (hilo "vision general sobre la ET3", 1 dic)

- **Todo el manejo de una entidad debe salir de su estructura**: la misma información que se usaba en la ET2 para construir la interfaz (si es PK para el EDIT, si es autoincremental para el ADD, etc.).
- **Si no existe clase de la entidad, comportamiento estándar.** Pasa con **rol, accion y funcionalidad**, que no tienen ninguna peculiaridad.
- **Lo que no es estándar va en la clase de la entidad**, sobrescribiendo o actualizando el comportamiento solo para esa entidad. Pone como ejemplos:
  1. cambios en la presentación de datos (en la tabla o en los formularios)
  2. validaciones concretas de campos
  3. rellenar campos de los formularios con datos de otras tablas
  4. cualquier otro comportamiento no estándar
- **Entidades con comportamiento personalizado** (en cómo se muestran los datos y cómo se construyen los formularios):
  - **persona**, por su relación con usuario
  - **usuario**, por su relación con rol
  - **funcionalidad_accion** y **rolaccionfuncionalidad** (tablas de relación)

  Pide que esa personalización se haga "de una forma coherente y reproducible en todos ellos".
- **API**: debe permitirle ver **qué métodos puede usar en una clase de entidad para personalizarla**, cómo refactorizar las presentaciones o las peticiones de datos y cómo incluir validaciones personalizadas.
- **No es una arquitectura para las entidades de ejemplo, sino para cualquier entidad.**

## 2. Claves foráneas y tablas intermedias (hilo "Duda sobre FKs y tablas intermedias", 21 nov)

- **La clase general solo tiene que gestionar entidades independientes (fuertes).**
- **Una entidad débil con manejo personalizado** (claves foráneas, tablas intermedias) se implementa **en su clase específica, refactorizando métodos de la clase general**: el comportamiento general es el mismo, personalizado en esa clase.
- **La estructura no debe modificarse**: se usa tal y como está definida en la plantilla (`entidad_estructura.js`). No hay que añadir campos para claves foráneas ni relaciones.
- No exige las "matrices de checkboxes" de la ET2 para las tablas intermedias en la clase general.

## 3. Cómo se va a corregir (hilo "Recordatorio sistema evaluación ET3", 4 dic)

- **En `app/` tiene que haber un directorio por cada entidad de la ET2**, con **su estructura** y su clase de entidad si hace falta.
- **Se comprobará la ET3 con las entidades de la ET2 y además con entidades nuevas.**

## 4. Back, servidor y API (hilo "Dudas sobre Back y forma de apertura del proyecto", 3 dic)

- **El back sigue existiendo**: las entidades de la ET2 siguen disponibles y la entidad nueva para evaluar también estará en el back. Las pruebas y todo lo demás funcionan como en la ET2.
- **El proyecto siempre se prueba en un servidor web** (Live Server u otro). La carga dinámica no funciona abriendo el fichero en local (`file://`).
- **`API.html` se puede generar con las utilidades de JSDoc** a partir de los comentarios ("sería una pérdida de tiempo no hacerlo"). Advierte que, si no está todo bien comentado, el resultado no es bueno.

## 5. Evaluación y defensas (hilos "Recordatorio sistema evaluación ET3", 3 dic, y "Defensas de la ET3", 2 dic)

- **La ET3 es optativa.** Si la ET1 y la ET2 ya dan para aprobar, no presentarse no penaliza.
- **Si te presentas y la suspendes, suspendes la convocatoria ordinaria**, aunque la ET1 y la ET2 sumen más de 5.
- **Si la ET1 y la ET2 están aprobadas pero no llegan al 5**, hay que presentarse a la ET3 para aprobar, con la misma regla de arriba.
- **Si la ET1 o la ET2 están suspensas**, se va a la extraordinaria de julio.
- **Defensas:** los grupos que necesitan la ET3 para aprobar tienen **media hora de defensa, mucho más exhaustiva** que las anteriores. El fichero de grupos con las defensas está actualizado en Moovi. Hay que avisar al profesor si hay errores o si el grupo no se presenta.

## 6. Otros

- Las correcciones de la ET2 están publicadas desde el 1 de diciembre (hilo "Corrección ET2").

## Qué implica para nuestra ET3

| Del foro | Situación actual | Qué hay que hacer |
|---|---|---|
| Un directorio por entidad en `app/`, con su estructura dentro | Las estructuras están sueltas en `app/` (`app/persona_estructura.js`) | Moverlas a `app/<entidad>/` y que `Cargador` busque las estructuras dentro de cada directorio |
| La estructura no se modifica (sin campos de claves foráneas) | Coincide con la decisión tomada (opción B) | Cargar los desplegables de claves foráneas en las clases de persona, usuario y relaciones |
| rol, accion y funcionalidad sin clase | Todavía tienen su clase de la ET2 | Quitar sus clases (paso 3 del plan) |
| Personalización "coherente y reproducible" refactorizando métodos de la clase general | Plan: ganchos en `EntidadGeneral` que las clases sobrescriben | Que los ganchos sean los mismos para todas y estén documentados |
| La API debe mostrar los métodos para personalizar una entidad | No existe `API.html` | Generarla con JSDoc, destacando los métodos que se pueden sobrescribir |
| Siempre en un servidor web | El menú lee el listado del directorio del servidor | Funciona con Live Server, Apache o Python. Riesgo menor, pero conviene probarlo en Live Server |
| Se prueba con entidades nuevas que estarán en el back | `EntidadGeneral` probada con una entidad inventada | Repetir la prueba al final, como hará el profesor |
| Defensa de media hora, más exhaustiva | | Conviene que todos los miembros entiendan el motor (`Cargador`, `Gestor`, `EntidadGeneral` y ganchos) |
