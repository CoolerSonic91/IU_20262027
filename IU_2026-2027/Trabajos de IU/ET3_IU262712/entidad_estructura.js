const estructura_nombreentidad = {

        entity: 'nombredeentidad', 
// nombre de la entidad (obligatorio)

        attributes: { 
// conjunto de descripciones de atributos de la entidad (obligatorio)

        nombredeatributo :{ 
//nombre del atributo(obligatorio)

                html: {

                        tag: 'tag html', 
//tag html (select, input, textarea, .....)

                        options : ['valor1', 'valor2'], 
// options de un tag correspondiente a un enumerado. array con los valores (obligatorio con un tag correspondiente a un enumerado)

                        type : "", 
// atributo de tag input (file, text, data, number,.... ) obligatorio con tag input

                        rows: 0,
// atributo de tag textarea corresponde con las filas. Obligatorio con un textarea

                        columns: 0,
// atributo de tag textarea corresponde con las columnas. Obligatorio con un textarea

                        multiple: true, 
// atributo de valores multiples (input file, select, chechbox, ...). Obligatorio si puede coger multiples valores el atributo

                        component_visible_size: 7, 
// atributo de longitud fisica del campo del formulario. Obligatorio si se quiere que tenga su tamaño adecuado

                        default_value: 'valorpordefecto', 
// indica si hay un valor por defecto que colocar en el campo si esta vacio. No obligatorio, solo si se desea un valor por defecto (obviamente seria en el ADD)

                },
// cierre de html

                db: {
// conjunto de informaciones acerca del atributo dentro de la entidad en la bd

                        is_pk: true, 
// indica si es clave primaria. No obligatorio, solo si es clave primaria

                        is_autoincrement: true, 
// indica si es autoincremental. No obligatorio, solo si es autoincremetal

                        is_null:{
// indica si en la accion sobre la bd el atributo puede ser nulo para la accion. No obligatorio, si no se permite nulo en alguna/s de las acciones.

                                nombreaccion: true,
// indicacion de la accion. No obligatorio si la accion no admite nulos.

                        },
// cierre de is_null

                        type: ['int', 'real', 'date', 'string', ],
// tipo de dato basico en relación al tipo de dato especifico en el gestor de base de datos (integer, real, string, boolean, date, datetime). P.e. un enum es habitualmente un string.

                }, 
// cierre de bd

                rules:{ 
// reglas de validacion (obligatorio)

                        validations: { 
// conjunto de validaciones que se aplican al atributo (obligatorio)

                                nombreaccion:{ 
// indicación de la accion. No obligatorio si para el campo no hay validacion.(ADD, EDIT,SEARCH)

                                        min_size: [8,codigoerror], 
// funcion atomica tamaño minimo, tiene el parametro de tamaño minimo del atributo (el que sea) y el codigo de error. No obligatorio sino se comprueba el tamaño minimo

                                        max_size: [68,codigoerror],
// funcion atomica tamaño maximo, tiene el parametro de tamaño maximo del atributo (el que sea) y el codigo de error. No obligatorio sino se comprueba el tamaño maximo

                                        exp_reg: ['expresionregular',codigoerror], 
// funcion atomica para comprobar el formato del atributo, tiene el parametro de expresión regular del valor del atributo (el que sea) y el codigo de error. No obligatorio sino se comprueba el formato

                                        exist_file: [true,codigoerror], 
// funcion atomica no existe fichero y codigo de error. no obligatorio si no se tiene que comprobar vacio

                                        max_size_file:[{max_size_file:2000000},{type_file:'image/jpg'},{format_name_file:'expresionregular'}, codigoerror],
// funcion atomica para comprobar el tamaño maximo del objeto fichero, tiene todos las propiedades del objeto fichero y el codigo de error. No obligatorio sino se comprueba el tamaño maximo

                                        type_file:[{max_size_file:2000000},{type_file:'image/jpg'},{format_name_file:'expresionregular'},codigoerror],
// funcion atomica para comprobar el tipo mime del objeto fichero, tiene todos las propiedades del objeto fichero y el codigo de error. No obligatorio sino se comprueba el tipo mime

                                        format_name_file:[{max_size_file:2000000},{type_file:'image/jpg'},{format_name_file:'expresionregular'},codigoerror],
// funcion atomica para comprobar el formato del nombre del fichero en el objeto fichero, tiene todos las propiedades del objeto fichero y el codigo de error. No obligatorio sino se comprueba el formato del nombre

                                        personalized: [true, codigoerror], 
// funcion personalizada. Indica que hay un metodo en la clase entidad correspondiente con el nombre specialized_test_nombreatributo() y codigo de error. No obligatorio si no hay funciones de validacion personalizadas

                                }, // fin nombreaccion 

                        },  // fin validations

            	}, // fin rules

        }, // fin de este atributo 

}, //fin attributes

} // fin estructura

