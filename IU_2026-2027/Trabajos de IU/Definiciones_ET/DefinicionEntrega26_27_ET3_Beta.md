Definición Entrega ET3  
Interfaces de Usuario  
Curso 2026-2027

**Tipología**

Realización en grupo

Tiene una dedicación individual estimada de 50 horas.

**Definición**

Dado una representación de cada entidad mediante la estructura de datos proporcionada como fichero en la entrega en Moovi, se solicita que a partir de la misma:

* Se crea un menú dinámicamente a partir de los nombres de los ficheros de estructuras existentes en el directorio app.  
* En ese menú por cada opción de entidad se instancie una clase Gestor que debe estar en un fichero Gestor\_class.js que haga lo siguiente:  
  * Comprobar si existe la clase correspondiente a la entidad seleccionada. Si existe crear un objeto  
* La carga de los ficheros necesarios para el manejo de las entidades se debe realizar dinámicamente y no tener que estar explicitada en el head del index.html   
* Todo el código debe estar documentado usando JSDoc


  
Debe existir un index.html donde se incluyan:

* Un menú donde se invoque a una clase a la que se le pasa el nombre de una entidad, la cual instancia la clase de entidad si existe o una clase general, que lea la estructura de esa entidad (sea cual sea) y presente la interfaz de gestión de la entidad que representa,  
* css necesarios para su ejecución,  
* js necesarios para su ejecución, como mínimo:  
  * la clase general que se instancia en el onload,  
  * la clase abstracta para tratar cualquier entidad  
  * la clase de creación de tablas, formularios y su manipulación  
  * la clase de Validaciones generales  
  * la clase de gestión de idiomas  
* Deben crearse las validaciones generales.

Debe existir un directorio app donde se encuentren las estructuras de definición de las entidades y las clases de entidad si son necesarias.

Debe poder crear como mínimo los siguientes campos de formulario:

input (en sus tipos de introducción de información “atributo type”)  
textarea  
select (simple y múltiple)  
radio (simple y múltiple)  
checkbox (simple y múltiple)

Deben disponerse los ficheros en una arquitectura de directorios que estructure de forma lógica y comprensible la organización de los ficheros. Puede usarse la que se estableció para la ET2 o modificarse si se considera adecuado.

**Propósito**

Utilizar la estructura html correspondiente a la establecida en las clases de CSS de práctica.

Debe existir el método para crear la tabla de datos a la que se le pasen los datos a mostrar.

Debe existir un método CreateForm al que se le pase la acción a realizar y los datos de tupla si es necesario.

Debe colocarse una validación de campo de formulario por campo de formulario dependiente de la acción que se active tal y como se ha explicado para la ET2.

Debe existir una validación de submit por acción tal y como se ha explicado para la ET2.

Las validaciones de campos se realizan de forma automática sobre validaciones generales y si existen validaciones personalizadas se harán sobre la clase de entidad.

Al elegir la opción de menú se debe leer la estructura de datos de la entidad de la opción de menú y crear a partir de esta la interfaz para gestionar los datos de la misma.

En el soporte multiidioma se colocan automáticamente los valores de traducción en tiempo real (puesto que no se puede escribir ficheros desde JS) para textos de interfaz y en el caso de códigos de error se colocará el código de error seguido de \-ES o \-EN.

En la página index.html debe mostrarse (no estático en html) la información de un fichero ET3\_Datos\_*NombreEquipo*.js con una variable de tipo array con el nombre def\_datos\_*NombreEquipo* con la siguiente información por cada uno de los alumnos del grupo(este fichero debe estar a nivel de index.html) :

Entrega,  
Nombre del alumno,  
DNI  
Horas dedicadas,

En la página index.html debe existir un icono que lleve a una página API.html en donde se describen las funciones y métodos desarrolladas indicando y describiendo para cada una de ellas los parámetros que utilizan y el output que devuelven a nivel de nombre, tipo de dato y descripción. Este fichero debe estar a nivel de index.html.

Debe existir un fichero IU.css que contenga todas las reglas de estilo aplicables en el interfaz. 

Se entrega en el ejercicio correspondiente en moovi.

**Objetivos**

1\) Debe funcionar para cualquier estructura de entidad. Toda la información necesaria debe estar en la estructura de datos para cada entidad. Pueden utilizarse como base para desarrollar la ET3 las entidades utilizadas en la ET2.

2\) Los datos de los alumnos mostrados en la página index.html deben leerse del fichero ET3\_Datos\_*NombreEquipo*.js

**Historias de usuario a cumplir**

| Particulares de entrega (Obligatorio. Si se incumple alguno de estos criterios la nota será 0\) 1\. Los ficheros tienen el nombre, formato y tipo indicado en la entrega 2\. El directorio a entregar existe y tiene el nombre indicado en la entrega 3\. El alumno ha indicado el número de horas utilizadas en la realización de la entrega  Por cada error en los ficheros o variables solicitadas : 0,1 Por cada error en la ejecución de la interfaz: 0,1 Por cada error en la apariencia de la interfaz : 0,1 Por cada error en la información de datos de los alumnos y de información de descripción de la API: 0,1 Por cada error en la documentación del código: 0,1 Si la estructuración de ficheros en directorio no es adecuada o justificable: 0,5  |
| :---- |

**Forma de entrega**

1\) Solo el líder, colocar todo el código desarrollado en un directorio con nombre CODIGO

2\) Crear un directorio con el nombre ET3\_*NombreEquipo* y poner en su interior el directorio CODIGO

3\) Comprimir el directorio ET3\_*NombreEquipo* en formato .rar con el nombre ET3\_*NombreEquipo.*rar

4\) Subir el fichero ET3\_*NombreEquipo*.rar al ejercicio ET3 en Moovi.

**Modo de corrección**

Se descomprime el fichero .rar proporcionado por el grupo.  
Se coloca en un directorio de la máquina virtual. NO necesariamente en el directorio raíz.  
Se verifica la información proporcionada a nivel de usuario y api.  
Se verifica el funcionamiento para una entidad nueva usando las estructuras de datos definidas en la entrega con los datos de una entidad cualquiera.  
Se verifica la presentación de la interfaz conforme a las indicaciones proporcionadas.

(SE ENTREGA ANTES DEL DÍA 11 DE DICIEMBRE A LAS 23:59 HORAS)

