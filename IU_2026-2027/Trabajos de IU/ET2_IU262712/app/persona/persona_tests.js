// ===============================================================
// DEFINICION DE TESTS: persona_def_tests (9 columnas)
// [entidad, campo, elemento, num_test, descripcion, validacion, accion, resultado, mensaje]
//
// Criterio comun:
//  - ADD y EDIT: min_size, max_size, format, validaciones personalizadas y valid
//  - SEARCH: max_size, format y valid (se permite vacio o valor parcial); la fecha ademas tiene validacion personalizada
// ===============================================================

let persona_def_tests = Array(

    // -------------------------------------------------------------
    // ATRIBUTO: dni (select con los usuarios: es clave foranea de usuario; 8 digitos y 1 letra mayuscula, letra valida)
    // -------------------------------------------------------------
    // ---------ADD-----------------------------
    ['persona', 'dni', 'select', 1, 'cumple tama\u00f1o minimo', 'min_size', 'ADD', 'dni_min_size_KO', 'DNI demasiado corto. Debe tener 9 caracteres: 8 n\u00fameros y una letra'],
    ['persona', 'dni', 'select', 2, 'cumple tama\u00f1o maximo', 'max_size', 'ADD', 'dni_max_size_KO', 'DNI demasiado largo. Debe tener 9 caracteres: 8 n\u00fameros y una letra'],
    ['persona', 'dni', 'select', 3, 'cumple formato', 'format', 'ADD', 'dni_format_KO', 'Formato inv\u00e1lido. Debe tener 8 n\u00fameros seguidos de una letra may\u00fascula'],
    ['persona', 'dni', 'select', 4, 'la letra corresponde con el numero', 'personalized', 'ADD', 'dni_letra_KO', 'La letra del DNI no se corresponde con los n\u00fameros'],
    ['persona', 'dni', 'select', 5, 'es correcto', 'valid', 'ADD', true, 'DNI correcto'],

    // ---------EDIT----------------------------
    ['persona', 'dni', 'select', 6, 'cumple tama\u00f1o minimo', 'min_size', 'EDIT', 'dni_min_size_KO', 'DNI demasiado corto. Debe tener 9 caracteres: 8 n\u00fameros y una letra'],
    ['persona', 'dni', 'select', 7, 'cumple tama\u00f1o maximo', 'max_size', 'EDIT', 'dni_max_size_KO', 'DNI demasiado largo. Debe tener 9 caracteres: 8 n\u00fameros y una letra'],
    ['persona', 'dni', 'select', 8, 'cumple formato', 'format', 'EDIT', 'dni_format_KO', 'Formato inv\u00e1lido. Debe tener 8 n\u00fameros seguidos de una letra may\u00fascula'],
    ['persona', 'dni', 'select', 9, 'la letra corresponde con el numero', 'personalized', 'EDIT', 'dni_letra_KO', 'La letra del DNI no se corresponde con los n\u00fameros'],
    ['persona', 'dni', 'select', 10, 'es correcto', 'valid', 'EDIT', true, 'DNI correcto'],

    // ---------SEARCH--------------------------
    ['persona', 'dni', 'select', 11, 'cumple tama\u00f1o maximo', 'max_size', 'SEARCH', 'dni_max_size_KO', 'DNI demasiado largo. Como m\u00e1ximo 9 caracteres'],
    ['persona', 'dni', 'select', 12, 'cumple formato', 'format', 'SEARCH', 'dni_format_KO', 'Formato inv\u00e1lido. Solo n\u00fameros y, al final, una letra may\u00fascula'],
    ['persona', 'dni', 'select', 13, 'es correcto', 'valid', 'SEARCH', true, 'DNI correcto'],

    // -------------------------------------------------------------
    // ATRIBUTO: nombre_persona (input, min 2 max 45, letras con ñ, acentos, puntos, guiones y espacio)
    // -------------------------------------------------------------
    // ---------ADD-----------------------------
    ['persona', 'nombre_persona', 'input', 14, 'cumple tama\u00f1o minimo', 'min_size', 'ADD', 'nombre_persona_min_size_KO', 'Nombre demasiado corto. Debe tener entre 2 y 45 caracteres'],
    ['persona', 'nombre_persona', 'input', 15, 'cumple tama\u00f1o maximo', 'max_size', 'ADD', 'nombre_persona_max_size_KO', 'Nombre demasiado largo. Debe tener entre 2 y 45 caracteres'],
    ['persona', 'nombre_persona', 'input', 16, 'cumple formato', 'format', 'ADD', 'nombre_persona_format_KO', 'Formato inv\u00e1lido. Solo letras (con \u00f1 y acentos), puntos, guiones y espacios'],
    ['persona', 'nombre_persona', 'input', 17, 'es correcto', 'valid', 'ADD', true, 'Nombre correcto'],

    // ---------EDIT----------------------------
    ['persona', 'nombre_persona', 'input', 18, 'cumple tama\u00f1o minimo', 'min_size', 'EDIT', 'nombre_persona_min_size_KO', 'Nombre demasiado corto. Debe tener entre 2 y 45 caracteres'],
    ['persona', 'nombre_persona', 'input', 19, 'cumple tama\u00f1o maximo', 'max_size', 'EDIT', 'nombre_persona_max_size_KO', 'Nombre demasiado largo. Debe tener entre 2 y 45 caracteres'],
    ['persona', 'nombre_persona', 'input', 20, 'cumple formato', 'format', 'EDIT', 'nombre_persona_format_KO', 'Formato inv\u00e1lido. Solo letras (con \u00f1 y acentos), puntos, guiones y espacios'],
    ['persona', 'nombre_persona', 'input', 21, 'es correcto', 'valid', 'EDIT', true, 'Nombre correcto'],

    // ---------SEARCH--------------------------
    ['persona', 'nombre_persona', 'input', 22, 'cumple tama\u00f1o maximo', 'max_size', 'SEARCH', 'nombre_persona_max_size_KO', 'Nombre demasiado largo. Como m\u00e1ximo 45 caracteres'],
    ['persona', 'nombre_persona', 'input', 23, 'cumple formato', 'format', 'SEARCH', 'nombre_persona_format_KO', 'Formato inv\u00e1lido. Solo letras (con \u00f1 y acentos), puntos, guiones y espacios'],
    ['persona', 'nombre_persona', 'input', 24, 'es correcto', 'valid', 'SEARCH', true, 'Nombre correcto'],

    // -------------------------------------------------------------
    // ATRIBUTO: apellidos_persona (textarea, min 3 max 100, letras con ñ, acentos, puntos, guiones y espacio)
    // -------------------------------------------------------------
    // ---------ADD-----------------------------
    ['persona', 'apellidos_persona', 'textarea', 25, 'cumple tama\u00f1o minimo', 'min_size', 'ADD', 'apellidos_persona_min_size_KO', 'Apellidos demasiado cortos. Deben tener entre 3 y 100 caracteres'],
    ['persona', 'apellidos_persona', 'textarea', 26, 'cumple tama\u00f1o maximo', 'max_size', 'ADD', 'apellidos_persona_max_size_KO', 'Apellidos demasiado largos. Deben tener entre 3 y 100 caracteres'],
    ['persona', 'apellidos_persona', 'textarea', 27, 'cumple formato', 'format', 'ADD', 'apellidos_persona_format_KO', 'Formato inv\u00e1lido. Solo letras (con \u00f1 y acentos), puntos, guiones y espacios'],
    ['persona', 'apellidos_persona', 'textarea', 28, 'es correcto', 'valid', 'ADD', true, 'Apellidos correctos'],

    // ---------EDIT----------------------------
    ['persona', 'apellidos_persona', 'textarea', 29, 'cumple tama\u00f1o minimo', 'min_size', 'EDIT', 'apellidos_persona_min_size_KO', 'Apellidos demasiado cortos. Deben tener entre 3 y 100 caracteres'],
    ['persona', 'apellidos_persona', 'textarea', 30, 'cumple tama\u00f1o maximo', 'max_size', 'EDIT', 'apellidos_persona_max_size_KO', 'Apellidos demasiado largos. Deben tener entre 3 y 100 caracteres'],
    ['persona', 'apellidos_persona', 'textarea', 31, 'cumple formato', 'format', 'EDIT', 'apellidos_persona_format_KO', 'Formato inv\u00e1lido. Solo letras (con \u00f1 y acentos), puntos, guiones y espacios'],
    ['persona', 'apellidos_persona', 'textarea', 32, 'es correcto', 'valid', 'EDIT', true, 'Apellidos correctos'],

    // ---------SEARCH--------------------------
    ['persona', 'apellidos_persona', 'textarea', 33, 'cumple tama\u00f1o maximo', 'max_size', 'SEARCH', 'apellidos_persona_max_size_KO', 'Apellidos demasiado largos. Como m\u00e1ximo 100 caracteres'],
    ['persona', 'apellidos_persona', 'textarea', 34, 'cumple formato', 'format', 'SEARCH', 'apellidos_persona_format_KO', 'Formato inv\u00e1lido. Solo letras (con \u00f1 y acentos), puntos, guiones y espacios'],
    ['persona', 'apellidos_persona', 'textarea', 35, 'es correcto', 'valid', 'SEARCH', true, 'Apellidos correctos'],

    // -------------------------------------------------------------
    // ATRIBUTO: fechaNacimiento_persona (input date: calendario, aaaa-mm-dd, fecha existente y anterior a hoy)
    // -------------------------------------------------------------
    // ---------ADD-----------------------------
    ['persona', 'fechaNacimiento_persona', 'input', 36, 'cumple tama\u00f1o minimo', 'min_size', 'ADD', 'fechaNacimiento_persona_min_size_KO', 'Fecha demasiado corta. Debe tener 10 caracteres con el formato aaaa-mm-dd'],
    ['persona', 'fechaNacimiento_persona', 'input', 37, 'cumple tama\u00f1o maximo', 'max_size', 'ADD', 'fechaNacimiento_persona_max_size_KO', 'Fecha demasiado larga. Debe tener 10 caracteres con el formato aaaa-mm-dd'],
    ['persona', 'fechaNacimiento_persona', 'input', 38, 'cumple formato', 'format', 'ADD', 'fechaNacimiento_persona_format_KO', 'Formato inv\u00e1lido. Debe seguir el formato aaaa-mm-dd'],
    ['persona', 'fechaNacimiento_persona', 'input', 39, 'la fecha existe en el calendario', 'personalized', 'ADD', 'fechaNacimiento_persona_fecha_valida_KO', 'La fecha no existe. Revise el d\u00eda y el mes'],
    ['persona', 'fechaNacimiento_persona', 'input', 40, 'la fecha es anterior a la actual', 'personalized', 'ADD', 'fechaNacimiento_persona_fecha_anterior_actual_KO', 'La fecha de nacimiento debe ser anterior a la fecha actual'],
    ['persona', 'fechaNacimiento_persona', 'input', 41, 'es correcto', 'valid', 'ADD', true, 'Fecha de nacimiento correcta'],

    // ---------EDIT----------------------------
    ['persona', 'fechaNacimiento_persona', 'input', 42, 'cumple tama\u00f1o minimo', 'min_size', 'EDIT', 'fechaNacimiento_persona_min_size_KO', 'Fecha demasiado corta. Debe tener 10 caracteres con el formato aaaa-mm-dd'],
    ['persona', 'fechaNacimiento_persona', 'input', 43, 'cumple tama\u00f1o maximo', 'max_size', 'EDIT', 'fechaNacimiento_persona_max_size_KO', 'Fecha demasiado larga. Debe tener 10 caracteres con el formato aaaa-mm-dd'],
    ['persona', 'fechaNacimiento_persona', 'input', 44, 'cumple formato', 'format', 'EDIT', 'fechaNacimiento_persona_format_KO', 'Formato inv\u00e1lido. Debe seguir el formato aaaa-mm-dd'],
    ['persona', 'fechaNacimiento_persona', 'input', 45, 'la fecha existe en el calendario', 'personalized', 'EDIT', 'fechaNacimiento_persona_fecha_valida_KO', 'La fecha no existe. Revise el d\u00eda y el mes'],
    ['persona', 'fechaNacimiento_persona', 'input', 46, 'la fecha es anterior a la actual', 'personalized', 'EDIT', 'fechaNacimiento_persona_fecha_anterior_actual_KO', 'La fecha de nacimiento debe ser anterior a la fecha actual'],
    ['persona', 'fechaNacimiento_persona', 'input', 47, 'es correcto', 'valid', 'EDIT', true, 'Fecha de nacimiento correcta'],

    // ---------SEARCH--------------------------
    ['persona', 'fechaNacimiento_persona', 'input', 48, 'cumple tama\u00f1o maximo', 'max_size', 'SEARCH', 'fechaNacimiento_persona_max_size_KO', 'Fecha demasiado larga. Como m\u00e1ximo 10 caracteres'],
    ['persona', 'fechaNacimiento_persona', 'input', 49, 'cumple formato', 'format', 'SEARCH', 'fechaNacimiento_persona_format_KO', 'Formato inv\u00e1lido. Solo n\u00fameros y el separador -'],
    ['persona', 'fechaNacimiento_persona', 'input', 50, 'si la fecha est\u00e1 completa existe en el calendario', 'personalized', 'SEARCH', 'fechaNacimiento_persona_fecha_valida_KO', 'La fecha no existe. Revise el d\u00eda y el mes'],
    ['persona', 'fechaNacimiento_persona', 'input', 51, 'es correcto', 'valid', 'SEARCH', true, 'Fecha de nacimiento correcta'],

    // -------------------------------------------------------------
    // ATRIBUTO: direccion_persona (textarea, min 10 max 200, letras con ñ y acentos, numeros, puntos, guiones, punto y coma, espacio y /)
    // -------------------------------------------------------------
    // ---------ADD-----------------------------
    ['persona', 'direccion_persona', 'textarea', 52, 'cumple tama\u00f1o minimo', 'min_size', 'ADD', 'direccion_persona_min_size_KO', 'Direcci\u00f3n demasiado corta. Debe tener entre 10 y 200 caracteres'],
    ['persona', 'direccion_persona', 'textarea', 53, 'cumple tama\u00f1o maximo', 'max_size', 'ADD', 'direccion_persona_max_size_KO', 'Direcci\u00f3n demasiado larga. Debe tener entre 10 y 200 caracteres'],
    ['persona', 'direccion_persona', 'textarea', 54, 'cumple formato', 'format', 'ADD', 'direccion_persona_format_KO', 'Formato inv\u00e1lido. Solo letras (con \u00f1 y acentos), n\u00fameros, puntos, guiones, punto y coma, espacios y /'],
    ['persona', 'direccion_persona', 'textarea', 55, 'es correcto', 'valid', 'ADD', true, 'Direcci\u00f3n correcta'],

    // ---------EDIT----------------------------
    ['persona', 'direccion_persona', 'textarea', 56, 'cumple tama\u00f1o minimo', 'min_size', 'EDIT', 'direccion_persona_min_size_KO', 'Direcci\u00f3n demasiado corta. Debe tener entre 10 y 200 caracteres'],
    ['persona', 'direccion_persona', 'textarea', 57, 'cumple tama\u00f1o maximo', 'max_size', 'EDIT', 'direccion_persona_max_size_KO', 'Direcci\u00f3n demasiado larga. Debe tener entre 10 y 200 caracteres'],
    ['persona', 'direccion_persona', 'textarea', 58, 'cumple formato', 'format', 'EDIT', 'direccion_persona_format_KO', 'Formato inv\u00e1lido. Solo letras (con \u00f1 y acentos), n\u00fameros, puntos, guiones, punto y coma, espacios y /'],
    ['persona', 'direccion_persona', 'textarea', 59, 'es correcto', 'valid', 'EDIT', true, 'Direcci\u00f3n correcta'],

    // ---------SEARCH--------------------------
    ['persona', 'direccion_persona', 'textarea', 60, 'cumple tama\u00f1o maximo', 'max_size', 'SEARCH', 'direccion_persona_max_size_KO', 'Direcci\u00f3n demasiado larga. Como m\u00e1ximo 200 caracteres'],
    ['persona', 'direccion_persona', 'textarea', 61, 'cumple formato', 'format', 'SEARCH', 'direccion_persona_format_KO', 'Formato inv\u00e1lido. Solo letras (con \u00f1 y acentos), n\u00fameros, puntos, guiones, punto y coma, espacios y /'],
    ['persona', 'direccion_persona', 'textarea', 62, 'es correcto', 'valid', 'SEARCH', true, 'Direcci\u00f3n correcta'],

    // -------------------------------------------------------------
    // ATRIBUTO: telefono_persona (input, 9 digitos; personalized: empieza por 6, 7, 8 o 9)
    // -------------------------------------------------------------
    // ---------ADD-----------------------------
    ['persona', 'telefono_persona', 'input', 63, 'cumple tama\u00f1o minimo', 'min_size', 'ADD', 'telefono_persona_min_size_KO', 'Tel\u00e9fono demasiado corto. Debe tener 9 d\u00edgitos'],
    ['persona', 'telefono_persona', 'input', 64, 'cumple tama\u00f1o maximo', 'max_size', 'ADD', 'telefono_persona_max_size_KO', 'Tel\u00e9fono demasiado largo. Debe tener 9 d\u00edgitos'],
    ['persona', 'telefono_persona', 'input', 65, 'cumple formato', 'format', 'ADD', 'telefono_persona_format_KO', 'Formato inv\u00e1lido. Solo d\u00edgitos, sin espacios ni otros caracteres'],
    ['persona', 'telefono_persona', 'input', 66, 'es un tel\u00e9fono v\u00e1lido en Espa\u00f1a', 'personalized', 'ADD', 'telefono_persona_prefijo_KO', 'Tel\u00e9fono no v\u00e1lido en Espa\u00f1a. Debe empezar por 6, 7, 8 o 9'],
    ['persona', 'telefono_persona', 'input', 67, 'es correcto', 'valid', 'ADD', true, 'Tel\u00e9fono correcto'],

    // ---------EDIT----------------------------
    ['persona', 'telefono_persona', 'input', 68, 'cumple tama\u00f1o minimo', 'min_size', 'EDIT', 'telefono_persona_min_size_KO', 'Tel\u00e9fono demasiado corto. Debe tener 9 d\u00edgitos'],
    ['persona', 'telefono_persona', 'input', 69, 'cumple tama\u00f1o maximo', 'max_size', 'EDIT', 'telefono_persona_max_size_KO', 'Tel\u00e9fono demasiado largo. Debe tener 9 d\u00edgitos'],
    ['persona', 'telefono_persona', 'input', 70, 'cumple formato', 'format', 'EDIT', 'telefono_persona_format_KO', 'Formato inv\u00e1lido. Solo d\u00edgitos, sin espacios ni otros caracteres'],
    ['persona', 'telefono_persona', 'input', 71, 'es un tel\u00e9fono v\u00e1lido en Espa\u00f1a', 'personalized', 'EDIT', 'telefono_persona_prefijo_KO', 'Tel\u00e9fono no v\u00e1lido en Espa\u00f1a. Debe empezar por 6, 7, 8 o 9'],
    ['persona', 'telefono_persona', 'input', 72, 'es correcto', 'valid', 'EDIT', true, 'Tel\u00e9fono correcto'],

    // ---------SEARCH--------------------------
    ['persona', 'telefono_persona', 'input', 73, 'cumple tama\u00f1o maximo', 'max_size', 'SEARCH', 'telefono_persona_max_size_KO', 'Tel\u00e9fono demasiado largo. Como m\u00e1ximo 9 d\u00edgitos'],
    ['persona', 'telefono_persona', 'input', 74, 'cumple formato', 'format', 'SEARCH', 'telefono_persona_format_KO', 'Formato inv\u00e1lido. Solo d\u00edgitos'],
    ['persona', 'telefono_persona', 'input', 75, 'es correcto', 'valid', 'SEARCH', true, 'Tel\u00e9fono correcto'],

    // -------------------------------------------------------------
    // ATRIBUTO: email_persona (input, min 6 max 45, formato email)
    // -------------------------------------------------------------
    // ---------ADD-----------------------------
    ['persona', 'email_persona', 'input', 76, 'cumple tama\u00f1o minimo', 'min_size', 'ADD', 'email_persona_min_size_KO', 'Email demasiado corto. Debe tener entre 6 y 45 caracteres'],
    ['persona', 'email_persona', 'input', 77, 'cumple tama\u00f1o maximo', 'max_size', 'ADD', 'email_persona_max_size_KO', 'Email demasiado largo. Como m\u00e1ximo 45 caracteres'],
    ['persona', 'email_persona', 'input', 78, 'cumple formato', 'format', 'ADD', 'email_persona_format_KO', 'Formato inv\u00e1lido. Debe ser del tipo usuario@dominio.com'],
    ['persona', 'email_persona', 'input', 79, 'es correcto', 'valid', 'ADD', true, 'Email correcto'],

    // ---------EDIT----------------------------
    ['persona', 'email_persona', 'input', 80, 'cumple tama\u00f1o minimo', 'min_size', 'EDIT', 'email_persona_min_size_KO', 'Email demasiado corto. Debe tener entre 6 y 45 caracteres'],
    ['persona', 'email_persona', 'input', 81, 'cumple tama\u00f1o maximo', 'max_size', 'EDIT', 'email_persona_max_size_KO', 'Email demasiado largo. Como m\u00e1ximo 45 caracteres'],
    ['persona', 'email_persona', 'input', 82, 'cumple formato', 'format', 'EDIT', 'email_persona_format_KO', 'Formato inv\u00e1lido. Debe ser del tipo usuario@dominio.com'],
    ['persona', 'email_persona', 'input', 83, 'es correcto', 'valid', 'EDIT', true, 'Email correcto'],

    // ---------SEARCH--------------------------
    ['persona', 'email_persona', 'input', 84, 'cumple tama\u00f1o maximo', 'max_size', 'SEARCH', 'email_persona_max_size_KO', 'Email demasiado largo. Como m\u00e1ximo 45 caracteres'],
    ['persona', 'email_persona', 'input', 85, 'cumple formato', 'format', 'SEARCH', 'email_persona_format_KO', 'Formato inv\u00e1lido. Solo letras sin acentos, n\u00fameros y los s\u00edmbolos . _ % + - @'],
    ['persona', 'email_persona', 'input', 86, 'es correcto', 'valid', 'SEARCH', true, 'Email correcto'],

    // -------------------------------------------------------------
    // ATRIBUTO: nuevo_foto_persona (file, jpg o jpeg, nombre alfabetico y punto min 3 max 15, hasta 2 MB)
    // En ADD la foto es obligatoria. En EDIT es opcional (si no se sube se mantiene la actual).
    // -------------------------------------------------------------
    // ---------ADD-----------------------------
    ['persona', 'nuevo_foto_persona', 'file', 87, 'existe fichero', 'exist_file', 'ADD', 'nuevo_foto_persona_exist_file_KO', 'No se ha subido ninguna foto. Debe subir una foto en jpg o jpeg'],
    ['persona', 'nuevo_foto_persona', 'file', 88, 'tipo de fichero jpg o jpeg', 'type_file', 'ADD', 'nuevo_foto_persona_type_file_KO', 'Tipo de fichero no permitido. Solo jpg o jpeg'],
    ['persona', 'nuevo_foto_persona', 'file', 89, 'tama\u00f1o de fichero maximo 2 MB', 'max_size_file', 'ADD', 'nuevo_foto_persona_max_size_file_KO', 'Fichero demasiado grande. Como m\u00e1ximo 2 MB'],
    ['persona', 'nuevo_foto_persona', 'file', 90, 'tama\u00f1o minimo del nombre', 'min_size_name_file', 'ADD', 'nuevo_foto_persona_min_size_name_file_KO', 'Nombre de fichero demasiado corto. Debe tener entre 3 y 15 caracteres'],
    ['persona', 'nuevo_foto_persona', 'file', 91, 'tama\u00f1o maximo del nombre', 'max_size_name_file', 'ADD', 'nuevo_foto_persona_max_size_name_file_KO', 'Nombre de fichero demasiado largo. Debe tener entre 3 y 15 caracteres'],
    ['persona', 'nuevo_foto_persona', 'file', 92, 'formato del nombre', 'format_name_file', 'ADD', 'nuevo_foto_persona_format_name_file_KO', 'Nombre de fichero inv\u00e1lido. Solo letras sin acentos y puntos, terminado en .jpg o .jpeg'],
    ['persona', 'nuevo_foto_persona', 'file', 93, 'es correcto', 'valid', 'ADD', true, 'Foto correcta'],

    // ---------EDIT----------------------------
    ['persona', 'nuevo_foto_persona', 'file', 94, 'no se sube fichero (opcional en EDIT)', 'exist_file', 'EDIT', true, 'No se sube foto nueva. Se mantiene la foto actual'],
    ['persona', 'nuevo_foto_persona', 'file', 95, 'tipo de fichero jpg o jpeg', 'type_file', 'EDIT', 'nuevo_foto_persona_type_file_KO', 'Tipo de fichero no permitido. Solo jpg o jpeg'],
    ['persona', 'nuevo_foto_persona', 'file', 96, 'tama\u00f1o de fichero maximo 2 MB', 'max_size_file', 'EDIT', 'nuevo_foto_persona_max_size_file_KO', 'Fichero demasiado grande. Como m\u00e1ximo 2 MB'],
    ['persona', 'nuevo_foto_persona', 'file', 97, 'tama\u00f1o minimo del nombre', 'min_size_name_file', 'EDIT', 'nuevo_foto_persona_min_size_name_file_KO', 'Nombre de fichero demasiado corto. Debe tener entre 3 y 15 caracteres'],
    ['persona', 'nuevo_foto_persona', 'file', 98, 'tama\u00f1o maximo del nombre', 'max_size_name_file', 'EDIT', 'nuevo_foto_persona_max_size_name_file_KO', 'Nombre de fichero demasiado largo. Debe tener entre 3 y 15 caracteres'],
    ['persona', 'nuevo_foto_persona', 'file', 99, 'formato del nombre', 'format_name_file', 'EDIT', 'nuevo_foto_persona_format_name_file_KO', 'Nombre de fichero inv\u00e1lido. Solo letras sin acentos y puntos, terminado en .jpg o .jpeg'],
    ['persona', 'nuevo_foto_persona', 'file', 100, 'es correcto', 'valid', 'EDIT', true, 'Foto correcta'],

    // -------------------------------------------------------------
    // ATRIBUTO: foto_persona (input de texto con el nombre de la foto guardada; solo se escribe al buscar)
    // -------------------------------------------------------------
    // ---------SEARCH--------------------------
    ['persona', 'foto_persona', 'input', 101, 'cumple tama\u00f1o maximo', 'max_size', 'SEARCH', 'foto_persona_max_size_KO', 'Nombre de foto demasiado largo. Como m\u00e1ximo 15 caracteres'],
    ['persona', 'foto_persona', 'input', 102, 'cumple formato', 'format', 'SEARCH', 'foto_persona_format_KO', 'Formato inv\u00e1lido. Solo letras sin acentos y puntos'],
    ['persona', 'foto_persona', 'input', 103, 'es correcto', 'valid', 'SEARCH', true, 'Nombre de foto correcto']
);


// ===============================================================
// BATERIA DE PRUEBAS: persona_pruebas (7 columnas)
// [entidad, campo, num_test, num_prueba, accion, valores, resultado_esperado]
// ===============================================================

let persona_pruebas = Array(

    // -------------------------------------------------------------
    // ATRIBUTO: dni
    // -------------------------------------------------------------
    // ---------ADD-----------------------------
    ['persona', 'dni', 1, 1, 'ADD', { dni: '1234567L' }, 'dni_min_size_KO'],
    ['persona', 'dni', 2, 2, 'ADD', { dni: '539124560L' }, 'dni_max_size_KO'],
    ['persona', 'dni', 3, 3, 'ADD', { dni: '5391245LL' }, 'dni_format_KO'],
    ['persona', 'dni', 3, 4, 'ADD', { dni: '53912456l' }, 'dni_format_KO'],
    ['persona', 'dni', 4, 5, 'ADD', { dni: '53912456Z' }, 'dni_letra_KO'],
    ['persona', 'dni', 5, 6, 'ADD', { dni: '53912456L' }, true],
    ['persona', 'dni', 5, 7, 'ADD', { dni: '00000000T' }, true],

    // ---------EDIT----------------------------
    ['persona', 'dni', 6, 8, 'EDIT', { dni: '1234567L' }, 'dni_min_size_KO'],
    ['persona', 'dni', 7, 9, 'EDIT', { dni: '539124560L' }, 'dni_max_size_KO'],
    ['persona', 'dni', 8, 10, 'EDIT', { dni: 'A5391245L' }, 'dni_format_KO'],
    ['persona', 'dni', 8, 11, 'EDIT', { dni: '5391-456L' }, 'dni_format_KO'],
    ['persona', 'dni', 9, 12, 'EDIT', { dni: '53912456Z' }, 'dni_letra_KO'],
    ['persona', 'dni', 10, 13, 'EDIT', { dni: '53912456L' }, true],

    // ---------SEARCH--------------------------
    ['persona', 'dni', 11, 14, 'SEARCH', { dni: '539124560L' }, 'dni_max_size_KO'],
    ['persona', 'dni', 12, 15, 'SEARCH', { dni: '5391-456' }, 'dni_format_KO'],
    ['persona', 'dni', 12, 16, 'SEARCH', { dni: 'L5391' }, 'dni_format_KO'],
    ['persona', 'dni', 13, 17, 'SEARCH', { dni: '' }, true],
    ['persona', 'dni', 13, 18, 'SEARCH', { dni: '5391' }, true],
    ['persona', 'dni', 13, 19, 'SEARCH', { dni: '53912456L' }, true],

    // -------------------------------------------------------------
    // ATRIBUTO: nombre_persona
    // -------------------------------------------------------------
    // ---------ADD-----------------------------
    ['persona', 'nombre_persona', 14, 20, 'ADD', { nombre_persona: 'J' }, 'nombre_persona_min_size_KO'],
    ['persona', 'nombre_persona', 15, 21, 'ADD', { nombre_persona: 'a'.repeat(46) }, 'nombre_persona_max_size_KO'],
    ['persona', 'nombre_persona', 16, 22, 'ADD', { nombre_persona: 'Javier1' }, 'nombre_persona_format_KO'],
    ['persona', 'nombre_persona', 16, 23, 'ADD', { nombre_persona: 'Ana_Mar\u00eda' }, 'nombre_persona_format_KO'],
    ['persona', 'nombre_persona', 17, 24, 'ADD', { nombre_persona: 'Jo' }, true],
    ['persona', 'nombre_persona', 17, 25, 'ADD', { nombre_persona: 'a'.repeat(45) }, true],
    ['persona', 'nombre_persona', 17, 26, 'ADD', { nombre_persona: 'Jos\u00e9-Mar\u00eda \u00d1. N\u00fa\u00f1ez' }, true],

    // ---------EDIT----------------------------
    ['persona', 'nombre_persona', 18, 27, 'EDIT', { nombre_persona: 'J' }, 'nombre_persona_min_size_KO'],
    ['persona', 'nombre_persona', 19, 28, 'EDIT', { nombre_persona: 'a'.repeat(46) }, 'nombre_persona_max_size_KO'],
    ['persona', 'nombre_persona', 20, 29, 'EDIT', { nombre_persona: 'Javier1' }, 'nombre_persona_format_KO'],
    ['persona', 'nombre_persona', 21, 30, 'EDIT', { nombre_persona: 'Jo' }, true],
    ['persona', 'nombre_persona', 21, 31, 'EDIT', { nombre_persona: 'a'.repeat(45) }, true],

    // ---------SEARCH--------------------------
    ['persona', 'nombre_persona', 22, 32, 'SEARCH', { nombre_persona: 'a'.repeat(46) }, 'nombre_persona_max_size_KO'],
    ['persona', 'nombre_persona', 23, 33, 'SEARCH', { nombre_persona: 'Ana3' }, 'nombre_persona_format_KO'],
    ['persona', 'nombre_persona', 24, 34, 'SEARCH', { nombre_persona: '' }, true],
    ['persona', 'nombre_persona', 24, 35, 'SEARCH', { nombre_persona: 'J' }, true],

    // -------------------------------------------------------------
    // ATRIBUTO: apellidos_persona
    // -------------------------------------------------------------
    // ---------ADD-----------------------------
    ['persona', 'apellidos_persona', 25, 36, 'ADD', { apellidos_persona: 'Li' }, 'apellidos_persona_min_size_KO'],
    ['persona', 'apellidos_persona', 26, 37, 'ADD', { apellidos_persona: 'a'.repeat(101) }, 'apellidos_persona_max_size_KO'],
    ['persona', 'apellidos_persona', 27, 38, 'ADD', { apellidos_persona: 'Garc\u00eda2' }, 'apellidos_persona_format_KO'],
    ['persona', 'apellidos_persona', 27, 39, 'ADD', { apellidos_persona: 'Garc\u00eda, P\u00e9rez' }, 'apellidos_persona_format_KO'],
    ['persona', 'apellidos_persona', 28, 40, 'ADD', { apellidos_persona: 'Paz' }, true],
    ['persona', 'apellidos_persona', 28, 41, 'ADD', { apellidos_persona: 'a'.repeat(100) }, true],
    ['persona', 'apellidos_persona', 28, 42, 'ADD', { apellidos_persona: 'Se\u00f1or\u00e1ns Ferreiro-G\u00f3mez' }, true],

    // ---------EDIT----------------------------
    ['persona', 'apellidos_persona', 29, 43, 'EDIT', { apellidos_persona: 'Li' }, 'apellidos_persona_min_size_KO'],
    ['persona', 'apellidos_persona', 30, 44, 'EDIT', { apellidos_persona: 'a'.repeat(101) }, 'apellidos_persona_max_size_KO'],
    ['persona', 'apellidos_persona', 31, 45, 'EDIT', { apellidos_persona: 'Garc\u00eda2' }, 'apellidos_persona_format_KO'],
    ['persona', 'apellidos_persona', 32, 46, 'EDIT', { apellidos_persona: 'Paz' }, true],
    ['persona', 'apellidos_persona', 32, 47, 'EDIT', { apellidos_persona: 'a'.repeat(100) }, true],

    // ---------SEARCH--------------------------
    ['persona', 'apellidos_persona', 33, 48, 'SEARCH', { apellidos_persona: 'a'.repeat(101) }, 'apellidos_persona_max_size_KO'],
    ['persona', 'apellidos_persona', 34, 49, 'SEARCH', { apellidos_persona: 'P\u00e9r3z' }, 'apellidos_persona_format_KO'],
    ['persona', 'apellidos_persona', 35, 50, 'SEARCH', { apellidos_persona: '' }, true],
    ['persona', 'apellidos_persona', 35, 51, 'SEARCH', { apellidos_persona: 'P\u00e9' }, true],

    // -------------------------------------------------------------
    // ATRIBUTO: fechaNacimiento_persona
    // -------------------------------------------------------------
    // ---------ADD-----------------------------
    ['persona', 'fechaNacimiento_persona', 36, 52, 'ADD', { fechaNacimiento_persona: '2000-1-1' }, 'fechaNacimiento_persona_min_size_KO'],
    ['persona', 'fechaNacimiento_persona', 37, 53, 'ADD', { fechaNacimiento_persona: '20000-01-01' }, 'fechaNacimiento_persona_max_size_KO'],
    ['persona', 'fechaNacimiento_persona', 38, 54, 'ADD', { fechaNacimiento_persona: '01-01-2000' }, 'fechaNacimiento_persona_format_KO'],
    ['persona', 'fechaNacimiento_persona', 38, 55, 'ADD', { fechaNacimiento_persona: '2000/01/01' }, 'fechaNacimiento_persona_format_KO'],
    ['persona', 'fechaNacimiento_persona', 39, 56, 'ADD', { fechaNacimiento_persona: '2000-01-32' }, 'fechaNacimiento_persona_fecha_valida_KO'],
    ['persona', 'fechaNacimiento_persona', 39, 57, 'ADD', { fechaNacimiento_persona: '2000-13-15' }, 'fechaNacimiento_persona_fecha_valida_KO'],
    ['persona', 'fechaNacimiento_persona', 39, 58, 'ADD', { fechaNacimiento_persona: '2021-02-29' }, 'fechaNacimiento_persona_fecha_valida_KO'],
    ['persona', 'fechaNacimiento_persona', 40, 59, 'ADD', { fechaNacimiento_persona: '2099-01-01' }, 'fechaNacimiento_persona_fecha_anterior_actual_KO'],
    ['persona', 'fechaNacimiento_persona', 41, 60, 'ADD', { fechaNacimiento_persona: '2000-02-29' }, true],
    ['persona', 'fechaNacimiento_persona', 41, 61, 'ADD', { fechaNacimiento_persona: '1985-10-07' }, true],

    // ---------EDIT----------------------------
    ['persona', 'fechaNacimiento_persona', 42, 62, 'EDIT', { fechaNacimiento_persona: '2000-1-1' }, 'fechaNacimiento_persona_min_size_KO'],
    ['persona', 'fechaNacimiento_persona', 43, 63, 'EDIT', { fechaNacimiento_persona: '20000-01-01' }, 'fechaNacimiento_persona_max_size_KO'],
    ['persona', 'fechaNacimiento_persona', 44, 64, 'EDIT', { fechaNacimiento_persona: '2000 12 03' }, 'fechaNacimiento_persona_format_KO'],
    ['persona', 'fechaNacimiento_persona', 45, 65, 'EDIT', { fechaNacimiento_persona: '2000-04-31' }, 'fechaNacimiento_persona_fecha_valida_KO'],
    ['persona', 'fechaNacimiento_persona', 46, 66, 'EDIT', { fechaNacimiento_persona: '2099-01-01' }, 'fechaNacimiento_persona_fecha_anterior_actual_KO'],
    ['persona', 'fechaNacimiento_persona', 47, 67, 'EDIT', { fechaNacimiento_persona: '2000-10-05' }, true],

    // ---------SEARCH--------------------------
    ['persona', 'fechaNacimiento_persona', 48, 68, 'SEARCH', { fechaNacimiento_persona: '20000-01-01' }, 'fechaNacimiento_persona_max_size_KO'],
    ['persona', 'fechaNacimiento_persona', 49, 69, 'SEARCH', { fechaNacimiento_persona: '2020.12.07' }, 'fechaNacimiento_persona_format_KO'],
    ['persona', 'fechaNacimiento_persona', 50, 70, 'SEARCH', { fechaNacimiento_persona: '2000-02-31' }, 'fechaNacimiento_persona_fecha_valida_KO'],
    ['persona', 'fechaNacimiento_persona', 51, 71, 'SEARCH', { fechaNacimiento_persona: '' }, true],
    ['persona', 'fechaNacimiento_persona', 51, 72, 'SEARCH', { fechaNacimiento_persona: '2000-' }, true],
    ['persona', 'fechaNacimiento_persona', 51, 73, 'SEARCH', { fechaNacimiento_persona: '2000-09-17' }, true],

    // -------------------------------------------------------------
    // ATRIBUTO: direccion_persona
    // -------------------------------------------------------------
    // ---------ADD-----------------------------
    ['persona', 'direccion_persona', 52, 74, 'ADD', { direccion_persona: 'Calle 1/2' }, 'direccion_persona_min_size_KO'],
    ['persona', 'direccion_persona', 53, 75, 'ADD', { direccion_persona: 'a'.repeat(201) }, 'direccion_persona_max_size_KO'],
    ['persona', 'direccion_persona', 54, 76, 'ADD', { direccion_persona: 'Calle Rosa, 12' }, 'direccion_persona_format_KO'],
    ['persona', 'direccion_persona', 54, 77, 'ADD', { direccion_persona: 'Calle Rosa #12' }, 'direccion_persona_format_KO'],
    ['persona', 'direccion_persona', 55, 78, 'ADD', { direccion_persona: 'Calle Real' }, true],
    ['persona', 'direccion_persona', 55, 79, 'ADD', { direccion_persona: 'a'.repeat(200) }, true],
    ['persona', 'direccion_persona', 55, 80, 'ADD', { direccion_persona: 'R\u00faa Pe\u00f1a 3-B; piso 2/A.' }, true],

    // ---------EDIT----------------------------
    ['persona', 'direccion_persona', 56, 81, 'EDIT', { direccion_persona: 'Calle 1/2' }, 'direccion_persona_min_size_KO'],
    ['persona', 'direccion_persona', 57, 82, 'EDIT', { direccion_persona: 'a'.repeat(201) }, 'direccion_persona_max_size_KO'],
    ['persona', 'direccion_persona', 58, 83, 'EDIT', { direccion_persona: 'Calle Rosa, 12' }, 'direccion_persona_format_KO'],
    ['persona', 'direccion_persona', 59, 84, 'EDIT', { direccion_persona: 'Calle Real' }, true],
    ['persona', 'direccion_persona', 59, 85, 'EDIT', { direccion_persona: 'a'.repeat(200) }, true],

    // ---------SEARCH--------------------------
    ['persona', 'direccion_persona', 60, 86, 'SEARCH', { direccion_persona: 'a'.repeat(201) }, 'direccion_persona_max_size_KO'],
    ['persona', 'direccion_persona', 61, 87, 'SEARCH', { direccion_persona: 'Rosa, 12' }, 'direccion_persona_format_KO'],
    ['persona', 'direccion_persona', 62, 88, 'SEARCH', { direccion_persona: '' }, true],
    ['persona', 'direccion_persona', 62, 89, 'SEARCH', { direccion_persona: 'R\u00faa' }, true],

    // -------------------------------------------------------------
    // ATRIBUTO: telefono_persona
    // -------------------------------------------------------------
    // ---------ADD-----------------------------
    ['persona', 'telefono_persona', 63, 90, 'ADD', { telefono_persona: '62345678' }, 'telefono_persona_min_size_KO'],
    ['persona', 'telefono_persona', 64, 91, 'ADD', { telefono_persona: '6234567890' }, 'telefono_persona_max_size_KO'],
    ['persona', 'telefono_persona', 65, 92, 'ADD', { telefono_persona: '62345678a' }, 'telefono_persona_format_KO'],
    ['persona', 'telefono_persona', 66, 93, 'ADD', { telefono_persona: '123456789' }, 'telefono_persona_prefijo_KO'],
    ['persona', 'telefono_persona', 66, 94, 'ADD', { telefono_persona: '512345678' }, 'telefono_persona_prefijo_KO'],
    ['persona', 'telefono_persona', 67, 95, 'ADD', { telefono_persona: '623456789' }, true],
    ['persona', 'telefono_persona', 67, 96, 'ADD', { telefono_persona: '988123456' }, true],

    // ---------EDIT----------------------------
    ['persona', 'telefono_persona', 68, 97, 'EDIT', { telefono_persona: '62345678' }, 'telefono_persona_min_size_KO'],
    ['persona', 'telefono_persona', 69, 98, 'EDIT', { telefono_persona: '6234567890' }, 'telefono_persona_max_size_KO'],
    ['persona', 'telefono_persona', 70, 99, 'EDIT', { telefono_persona: '62345678a' }, 'telefono_persona_format_KO'],
    ['persona', 'telefono_persona', 71, 100, 'EDIT', { telefono_persona: '512345678' }, 'telefono_persona_prefijo_KO'],
    ['persona', 'telefono_persona', 72, 101, 'EDIT', { telefono_persona: '723456789' }, true],

    // ---------SEARCH--------------------------
    ['persona', 'telefono_persona', 73, 102, 'SEARCH', { telefono_persona: '6234567890' }, 'telefono_persona_max_size_KO'],
    ['persona', 'telefono_persona', 74, 103, 'SEARCH', { telefono_persona: '6234a' }, 'telefono_persona_format_KO'],
    ['persona', 'telefono_persona', 75, 104, 'SEARCH', { telefono_persona: '' }, true],
    ['persona', 'telefono_persona', 75, 105, 'SEARCH', { telefono_persona: '6234' }, true],

    // -------------------------------------------------------------
    // ATRIBUTO: email_persona
    // -------------------------------------------------------------
    // ---------ADD-----------------------------
    ['persona', 'email_persona', 76, 106, 'ADD', { email_persona: 'a@b.e' }, 'email_persona_min_size_KO'],
    ['persona', 'email_persona', 77, 107, 'ADD', { email_persona: 'a'.repeat(37) + '@mail.com' }, 'email_persona_max_size_KO'],
    ['persona', 'email_persona', 78, 108, 'ADD', { email_persona: 'javiejemplo.com' }, 'email_persona_format_KO'],
    ['persona', 'email_persona', 78, 109, 'ADD', { email_persona: 'javi@ejemplo' }, 'email_persona_format_KO'],
    ['persona', 'email_persona', 78, 110, 'ADD', { email_persona: 'javi@ejemplo.c' }, 'email_persona_format_KO'],
    ['persona', 'email_persona', 79, 111, 'ADD', { email_persona: 'javi@ejemplo.com' }, true],
    ['persona', 'email_persona', 79, 112, 'ADD', { email_persona: 'a'.repeat(36) + '@mail.com' }, true],

    // ---------EDIT----------------------------
    ['persona', 'email_persona', 80, 113, 'EDIT', { email_persona: 'a@b.e' }, 'email_persona_min_size_KO'],
    ['persona', 'email_persona', 81, 114, 'EDIT', { email_persona: 'a'.repeat(37) + '@mail.com' }, 'email_persona_max_size_KO'],
    ['persona', 'email_persona', 82, 115, 'EDIT', { email_persona: 'javi@@ejemplo.com' }, 'email_persona_format_KO'],
    ['persona', 'email_persona', 83, 116, 'EDIT', { email_persona: 'javi.perez@ejemplo.es' }, true],

    // ---------SEARCH--------------------------
    ['persona', 'email_persona', 84, 117, 'SEARCH', { email_persona: 'a'.repeat(37) + '@mail.com' }, 'email_persona_max_size_KO'],
    ['persona', 'email_persona', 85, 118, 'SEARCH', { email_persona: 'javi ejemplo' }, 'email_persona_format_KO'],
    ['persona', 'email_persona', 86, 119, 'SEARCH', { email_persona: '' }, true],
    ['persona', 'email_persona', 86, 120, 'SEARCH', { email_persona: 'javi@' }, true],

    // -------------------------------------------------------------
    // ATRIBUTO: nuevo_foto_persona (max_size_file es el tamaño del fichero en bytes; 2 MB = 2097152)
    // -------------------------------------------------------------
    // ---------ADD-----------------------------
    ['persona', 'nuevo_foto_persona', 87, 121, 'ADD', {}, 'nuevo_foto_persona_exist_file_KO'],
    ['persona', 'nuevo_foto_persona', 88, 122, 'ADD', { nuevo_foto_persona: { format_name_file: 'foto.jpg', type_file: 'image/png', max_size_file: 1000 } }, 'nuevo_foto_persona_type_file_KO'],
    ['persona', 'nuevo_foto_persona', 88, 123, 'ADD', { nuevo_foto_persona: { format_name_file: 'foto.jpg', type_file: 'application/pdf', max_size_file: 1000 } }, 'nuevo_foto_persona_type_file_KO'],
    ['persona', 'nuevo_foto_persona', 89, 124, 'ADD', { nuevo_foto_persona: { format_name_file: 'foto.jpg', type_file: 'image/jpeg', max_size_file: 2097153 } }, 'nuevo_foto_persona_max_size_file_KO'],
    ['persona', 'nuevo_foto_persona', 90, 125, 'ADD', { nuevo_foto_persona: { format_name_file: 'ab', type_file: 'image/jpeg', max_size_file: 1000 } }, 'nuevo_foto_persona_min_size_name_file_KO'],
    ['persona', 'nuevo_foto_persona', 91, 126, 'ADD', { nuevo_foto_persona: { format_name_file: 'abcdefghijkl.jpg', type_file: 'image/jpeg', max_size_file: 1000 } }, 'nuevo_foto_persona_max_size_name_file_KO'],
    ['persona', 'nuevo_foto_persona', 92, 127, 'ADD', { nuevo_foto_persona: { format_name_file: 'foto1.jpg', type_file: 'image/jpeg', max_size_file: 1000 } }, 'nuevo_foto_persona_format_name_file_KO'],
    ['persona', 'nuevo_foto_persona', 92, 128, 'ADD', { nuevo_foto_persona: { format_name_file: 'foto_a.jpg', type_file: 'image/jpeg', max_size_file: 1000 } }, 'nuevo_foto_persona_format_name_file_KO'],
    ['persona', 'nuevo_foto_persona', 92, 129, 'ADD', { nuevo_foto_persona: { format_name_file: 'foto.png', type_file: 'image/jpeg', max_size_file: 1000 } }, 'nuevo_foto_persona_format_name_file_KO'],
    ['persona', 'nuevo_foto_persona', 93, 130, 'ADD', { nuevo_foto_persona: { format_name_file: 'foto.jpg', type_file: 'image/jpeg', max_size_file: 2097152 } }, true],
    ['persona', 'nuevo_foto_persona', 93, 131, 'ADD', { nuevo_foto_persona: { format_name_file: 'abcdefghij.jpeg', type_file: 'image/jpeg', max_size_file: 1000 } }, true],

    // ---------EDIT----------------------------
    ['persona', 'nuevo_foto_persona', 94, 132, 'EDIT', {}, true],
    ['persona', 'nuevo_foto_persona', 95, 133, 'EDIT', { nuevo_foto_persona: { format_name_file: 'foto.jpg', type_file: 'image/png', max_size_file: 1000 } }, 'nuevo_foto_persona_type_file_KO'],
    ['persona', 'nuevo_foto_persona', 96, 134, 'EDIT', { nuevo_foto_persona: { format_name_file: 'foto.jpg', type_file: 'image/jpeg', max_size_file: 2097153 } }, 'nuevo_foto_persona_max_size_file_KO'],
    ['persona', 'nuevo_foto_persona', 97, 135, 'EDIT', { nuevo_foto_persona: { format_name_file: 'ab', type_file: 'image/jpeg', max_size_file: 1000 } }, 'nuevo_foto_persona_min_size_name_file_KO'],
    ['persona', 'nuevo_foto_persona', 98, 136, 'EDIT', { nuevo_foto_persona: { format_name_file: 'abcdefghijkl.jpg', type_file: 'image/jpeg', max_size_file: 1000 } }, 'nuevo_foto_persona_max_size_name_file_KO'],
    ['persona', 'nuevo_foto_persona', 99, 137, 'EDIT', { nuevo_foto_persona: { format_name_file: 'foto1.jpg', type_file: 'image/jpeg', max_size_file: 1000 } }, 'nuevo_foto_persona_format_name_file_KO'],
    ['persona', 'nuevo_foto_persona', 100, 138, 'EDIT', { nuevo_foto_persona: { format_name_file: 'foto.jpeg', type_file: 'image/jpeg', max_size_file: 2097152 } }, true],

    // -------------------------------------------------------------
    // ATRIBUTO: foto_persona
    // -------------------------------------------------------------
    // ---------SEARCH--------------------------
    ['persona', 'foto_persona', 101, 139, 'SEARCH', { foto_persona: 'abcdefghijkl.jpg' }, 'foto_persona_max_size_KO'],
    ['persona', 'foto_persona', 102, 140, 'SEARCH', { foto_persona: 'foto1.jpg' }, 'foto_persona_format_KO'],
    ['persona', 'foto_persona', 103, 141, 'SEARCH', { foto_persona: '' }, true],
    ['persona', 'foto_persona', 103, 142, 'SEARCH', { foto_persona: 'foto.jpg' }, true]
);
