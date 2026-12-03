// ===============================================================
// DEFINICION DE TESTS: rolaccionfuncionalidad_def_tests (9 columnas)
// [entidad, campo, elemento, num_test, descripcion, validacion, accion, resultado, mensaje]
//
// Los tres campos son claves foraneas: se eligen en un desplegable (select).
// Criterio comun:
//  - ADD: min_size, max_size, format y valid (no hay EDIT: es una relacion, se asigna o se quita)
//  - SEARCH: max_size, format y valid (se permite vacio)
// ===============================================================

let rolaccionfuncionalidad_def_tests = Array(

    // -------------------------------------------------------------
    // ATRIBUTO: id_funcionalidad (select, numerico, min 1 max 11 digitos)
    // -------------------------------------------------------------
    // ---------ADD-----------------------------
    ['rolaccionfuncionalidad', 'id_funcionalidad', 'select', 1, 'cumple tama\u00f1o minimo', 'min_size', 'ADD', 'id_funcionalidad_min_size_KO', 'Debe indicar una funcionalidad. El identificador debe tener entre 1 y 11 d\u00edgitos'],
    ['rolaccionfuncionalidad', 'id_funcionalidad', 'select', 2, 'cumple tama\u00f1o maximo', 'max_size', 'ADD', 'id_funcionalidad_max_size_KO', 'Identificador de funcionalidad demasiado largo. Debe tener entre 1 y 11 d\u00edgitos'],
    ['rolaccionfuncionalidad', 'id_funcionalidad', 'select', 3, 'cumple formato', 'format', 'ADD', 'id_funcionalidad_format_KO', 'Formato inv\u00e1lido. El identificador de funcionalidad solo admite d\u00edgitos'],
    ['rolaccionfuncionalidad', 'id_funcionalidad', 'select', 4, 'es correcto', 'valid', 'ADD', true, 'Funcionalidad correcta'],

    // ---------SEARCH--------------------------
    ['rolaccionfuncionalidad', 'id_funcionalidad', 'select', 5, 'cumple tama\u00f1o maximo', 'max_size', 'SEARCH', 'id_funcionalidad_max_size_KO', 'Identificador de funcionalidad demasiado largo. Como m\u00e1ximo 11 d\u00edgitos'],
    ['rolaccionfuncionalidad', 'id_funcionalidad', 'select', 6, 'cumple formato', 'format', 'SEARCH', 'id_funcionalidad_format_KO', 'Formato inv\u00e1lido. El identificador de funcionalidad solo admite d\u00edgitos'],
    ['rolaccionfuncionalidad', 'id_funcionalidad', 'select', 7, 'es correcto', 'valid', 'SEARCH', true, 'Funcionalidad correcta'],

    // -------------------------------------------------------------
    // ATRIBUTO: id_accion (select, numerico, min 1 max 11 digitos)
    // -------------------------------------------------------------
    // ---------ADD-----------------------------
    ['rolaccionfuncionalidad', 'id_accion', 'select', 8, 'cumple tama\u00f1o minimo', 'min_size', 'ADD', 'id_accion_min_size_KO', 'Debe indicar una acci\u00f3n. El identificador debe tener entre 1 y 11 d\u00edgitos'],
    ['rolaccionfuncionalidad', 'id_accion', 'select', 9, 'cumple tama\u00f1o maximo', 'max_size', 'ADD', 'id_accion_max_size_KO', 'Identificador de acci\u00f3n demasiado largo. Debe tener entre 1 y 11 d\u00edgitos'],
    ['rolaccionfuncionalidad', 'id_accion', 'select', 10, 'cumple formato', 'format', 'ADD', 'id_accion_format_KO', 'Formato inv\u00e1lido. El identificador de acci\u00f3n solo admite d\u00edgitos'],
    ['rolaccionfuncionalidad', 'id_accion', 'select', 11, 'es correcto', 'valid', 'ADD', true, 'Acci\u00f3n correcta'],

    // ---------SEARCH--------------------------
    ['rolaccionfuncionalidad', 'id_accion', 'select', 12, 'cumple tama\u00f1o maximo', 'max_size', 'SEARCH', 'id_accion_max_size_KO', 'Identificador de acci\u00f3n demasiado largo. Como m\u00e1ximo 11 d\u00edgitos'],
    ['rolaccionfuncionalidad', 'id_accion', 'select', 13, 'cumple formato', 'format', 'SEARCH', 'id_accion_format_KO', 'Formato inv\u00e1lido. El identificador de acci\u00f3n solo admite d\u00edgitos'],
    ['rolaccionfuncionalidad', 'id_accion', 'select', 14, 'es correcto', 'valid', 'SEARCH', true, 'Acci\u00f3n correcta'],

    // -------------------------------------------------------------
    // ATRIBUTO: id_rol (select, numerico, min 1 max 11 digitos)
    // -------------------------------------------------------------
    // ---------ADD-----------------------------
    ['rolaccionfuncionalidad', 'id_rol', 'select', 15, 'cumple tama\u00f1o minimo', 'min_size', 'ADD', 'id_rol_min_size_KO', 'Debe indicar un rol. El identificador debe tener entre 1 y 11 d\u00edgitos'],
    ['rolaccionfuncionalidad', 'id_rol', 'select', 16, 'cumple tama\u00f1o maximo', 'max_size', 'ADD', 'id_rol_max_size_KO', 'Identificador de rol demasiado largo. Debe tener entre 1 y 11 d\u00edgitos'],
    ['rolaccionfuncionalidad', 'id_rol', 'select', 17, 'cumple formato', 'format', 'ADD', 'id_rol_format_KO', 'Formato inv\u00e1lido. El identificador de rol solo admite d\u00edgitos'],
    ['rolaccionfuncionalidad', 'id_rol', 'select', 18, 'es correcto', 'valid', 'ADD', true, 'Rol correcto'],

    // ---------SEARCH--------------------------
    ['rolaccionfuncionalidad', 'id_rol', 'select', 19, 'cumple tama\u00f1o maximo', 'max_size', 'SEARCH', 'id_rol_max_size_KO', 'Identificador de rol demasiado largo. Como m\u00e1ximo 11 d\u00edgitos'],
    ['rolaccionfuncionalidad', 'id_rol', 'select', 20, 'cumple formato', 'format', 'SEARCH', 'id_rol_format_KO', 'Formato inv\u00e1lido. El identificador de rol solo admite d\u00edgitos'],
    ['rolaccionfuncionalidad', 'id_rol', 'select', 21, 'es correcto', 'valid', 'SEARCH', true, 'Rol correcto']
);

// ===============================================================
// BATERIA DE PRUEBAS: rolaccionfuncionalidad_pruebas (7 columnas)
// [entidad, campo, num_test, num_prueba, accion, valores, resultado_esperado]
// ===============================================================

let rolaccionfuncionalidad_pruebas = Array(

    // -------------------------------------------------------------
    // ATRIBUTO: id_funcionalidad
    // -------------------------------------------------------------
    // ---------ADD-----------------------------
    ['rolaccionfuncionalidad', 'id_funcionalidad', 1, 1, 'ADD', { id_funcionalidad: '' }, 'id_funcionalidad_min_size_KO'],
    ['rolaccionfuncionalidad', 'id_funcionalidad', 2, 2, 'ADD', { id_funcionalidad: '123456789012' }, 'id_funcionalidad_max_size_KO'],
    ['rolaccionfuncionalidad', 'id_funcionalidad', 3, 3, 'ADD', { id_funcionalidad: 'abc' }, 'id_funcionalidad_format_KO'],
    ['rolaccionfuncionalidad', 'id_funcionalidad', 3, 4, 'ADD', { id_funcionalidad: '12a' }, 'id_funcionalidad_format_KO'],
    ['rolaccionfuncionalidad', 'id_funcionalidad', 4, 5, 'ADD', { id_funcionalidad: '1' }, true],
    ['rolaccionfuncionalidad', 'id_funcionalidad', 4, 6, 'ADD', { id_funcionalidad: '12345678901' }, true],

    // ---------SEARCH--------------------------
    ['rolaccionfuncionalidad', 'id_funcionalidad', 5, 7, 'SEARCH', { id_funcionalidad: '123456789012' }, 'id_funcionalidad_max_size_KO'],
    ['rolaccionfuncionalidad', 'id_funcionalidad', 6, 8, 'SEARCH', { id_funcionalidad: 'error' }, 'id_funcionalidad_format_KO'],
    ['rolaccionfuncionalidad', 'id_funcionalidad', 7, 9, 'SEARCH', { id_funcionalidad: '' }, true],
    ['rolaccionfuncionalidad', 'id_funcionalidad', 7, 10, 'SEARCH', { id_funcionalidad: '4' }, true],

    // -------------------------------------------------------------
    // ATRIBUTO: id_accion
    // -------------------------------------------------------------
    // ---------ADD-----------------------------
    ['rolaccionfuncionalidad', 'id_accion', 8, 11, 'ADD', { id_accion: '' }, 'id_accion_min_size_KO'],
    ['rolaccionfuncionalidad', 'id_accion', 9, 12, 'ADD', { id_accion: '123456789012' }, 'id_accion_max_size_KO'],
    ['rolaccionfuncionalidad', 'id_accion', 10, 13, 'ADD', { id_accion: 'abc' }, 'id_accion_format_KO'],
    ['rolaccionfuncionalidad', 'id_accion', 10, 14, 'ADD', { id_accion: '12a' }, 'id_accion_format_KO'],
    ['rolaccionfuncionalidad', 'id_accion', 11, 15, 'ADD', { id_accion: '1' }, true],
    ['rolaccionfuncionalidad', 'id_accion', 11, 16, 'ADD', { id_accion: '12345678901' }, true],

    // ---------SEARCH--------------------------
    ['rolaccionfuncionalidad', 'id_accion', 12, 17, 'SEARCH', { id_accion: '123456789012' }, 'id_accion_max_size_KO'],
    ['rolaccionfuncionalidad', 'id_accion', 13, 18, 'SEARCH', { id_accion: 'error' }, 'id_accion_format_KO'],
    ['rolaccionfuncionalidad', 'id_accion', 14, 19, 'SEARCH', { id_accion: '' }, true],
    ['rolaccionfuncionalidad', 'id_accion', 14, 20, 'SEARCH', { id_accion: '4' }, true],

    // -------------------------------------------------------------
    // ATRIBUTO: id_rol
    // -------------------------------------------------------------
    // ---------ADD-----------------------------
    ['rolaccionfuncionalidad', 'id_rol', 15, 21, 'ADD', { id_rol: '' }, 'id_rol_min_size_KO'],
    ['rolaccionfuncionalidad', 'id_rol', 16, 22, 'ADD', { id_rol: '123456789012' }, 'id_rol_max_size_KO'],
    ['rolaccionfuncionalidad', 'id_rol', 17, 23, 'ADD', { id_rol: 'abc' }, 'id_rol_format_KO'],
    ['rolaccionfuncionalidad', 'id_rol', 17, 24, 'ADD', { id_rol: '12a' }, 'id_rol_format_KO'],
    ['rolaccionfuncionalidad', 'id_rol', 18, 25, 'ADD', { id_rol: '1' }, true],
    ['rolaccionfuncionalidad', 'id_rol', 18, 26, 'ADD', { id_rol: '12345678901' }, true],

    // ---------SEARCH--------------------------
    ['rolaccionfuncionalidad', 'id_rol', 19, 27, 'SEARCH', { id_rol: '123456789012' }, 'id_rol_max_size_KO'],
    ['rolaccionfuncionalidad', 'id_rol', 20, 28, 'SEARCH', { id_rol: 'error' }, 'id_rol_format_KO'],
    ['rolaccionfuncionalidad', 'id_rol', 21, 29, 'SEARCH', { id_rol: '' }, true],
    ['rolaccionfuncionalidad', 'id_rol', 21, 30, 'SEARCH', { id_rol: '4' }, true]
);
