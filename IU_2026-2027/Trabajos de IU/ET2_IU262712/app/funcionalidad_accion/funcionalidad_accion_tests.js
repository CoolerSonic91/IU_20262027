// ===============================================================
// DEFINICION DE TESTS: funcionalidad_accion_def_tests (9 columnas)
// [entidad, campo, elemento, num_test, descripcion, validacion, accion, resultado, mensaje]
//
// Los dos campos son claves foraneas: se eligen en un desplegable (select).
// Criterio comun:
//  - ADD: min_size, max_size, format y valid (no hay EDIT: es una relacion, se asigna o se quita)
//  - SEARCH: max_size, format y valid (se permite vacio)
// ===============================================================

let funcionalidad_accion_def_tests = Array(

    // -------------------------------------------------------------
    // ATRIBUTO: id_funcionalidad (select, numerico, min 1 max 11 digitos)
    // -------------------------------------------------------------
    // ---------ADD-----------------------------
    ['funcionalidad_accion', 'id_funcionalidad', 'select', 1, 'cumple tama\u00f1o minimo', 'min_size', 'ADD', 'id_funcionalidad_min_size_KO', 'Debe indicar una funcionalidad. El identificador debe tener entre 1 y 11 d\u00edgitos'],
    ['funcionalidad_accion', 'id_funcionalidad', 'select', 2, 'cumple tama\u00f1o maximo', 'max_size', 'ADD', 'id_funcionalidad_max_size_KO', 'Identificador de funcionalidad demasiado largo. Debe tener entre 1 y 11 d\u00edgitos'],
    ['funcionalidad_accion', 'id_funcionalidad', 'select', 3, 'cumple formato', 'format', 'ADD', 'id_funcionalidad_format_KO', 'Formato inv\u00e1lido. El identificador de funcionalidad solo admite d\u00edgitos'],
    ['funcionalidad_accion', 'id_funcionalidad', 'select', 4, 'es correcto', 'valid', 'ADD', true, 'Funcionalidad correcta'],

    // ---------SEARCH--------------------------
    ['funcionalidad_accion', 'id_funcionalidad', 'select', 5, 'cumple tama\u00f1o maximo', 'max_size', 'SEARCH', 'id_funcionalidad_max_size_KO', 'Identificador de funcionalidad demasiado largo. Como m\u00e1ximo 11 d\u00edgitos'],
    ['funcionalidad_accion', 'id_funcionalidad', 'select', 6, 'cumple formato', 'format', 'SEARCH', 'id_funcionalidad_format_KO', 'Formato inv\u00e1lido. El identificador de funcionalidad solo admite d\u00edgitos'],
    ['funcionalidad_accion', 'id_funcionalidad', 'select', 7, 'es correcto', 'valid', 'SEARCH', true, 'Funcionalidad correcta'],

    // -------------------------------------------------------------
    // ATRIBUTO: id_accion (select, numerico, min 1 max 11 digitos)
    // -------------------------------------------------------------
    // ---------ADD-----------------------------
    ['funcionalidad_accion', 'id_accion', 'select', 8, 'cumple tama\u00f1o minimo', 'min_size', 'ADD', 'id_accion_min_size_KO', 'Debe indicar una acci\u00f3n. El identificador debe tener entre 1 y 11 d\u00edgitos'],
    ['funcionalidad_accion', 'id_accion', 'select', 9, 'cumple tama\u00f1o maximo', 'max_size', 'ADD', 'id_accion_max_size_KO', 'Identificador de acci\u00f3n demasiado largo. Debe tener entre 1 y 11 d\u00edgitos'],
    ['funcionalidad_accion', 'id_accion', 'select', 10, 'cumple formato', 'format', 'ADD', 'id_accion_format_KO', 'Formato inv\u00e1lido. El identificador de acci\u00f3n solo admite d\u00edgitos'],
    ['funcionalidad_accion', 'id_accion', 'select', 11, 'es correcto', 'valid', 'ADD', true, 'Acci\u00f3n correcta'],

    // ---------SEARCH--------------------------
    ['funcionalidad_accion', 'id_accion', 'select', 12, 'cumple tama\u00f1o maximo', 'max_size', 'SEARCH', 'id_accion_max_size_KO', 'Identificador de acci\u00f3n demasiado largo. Como m\u00e1ximo 11 d\u00edgitos'],
    ['funcionalidad_accion', 'id_accion', 'select', 13, 'cumple formato', 'format', 'SEARCH', 'id_accion_format_KO', 'Formato inv\u00e1lido. El identificador de acci\u00f3n solo admite d\u00edgitos'],
    ['funcionalidad_accion', 'id_accion', 'select', 14, 'es correcto', 'valid', 'SEARCH', true, 'Acci\u00f3n correcta']
);

// ===============================================================
// BATERIA DE PRUEBAS: funcionalidad_accion_pruebas (7 columnas)
// [entidad, campo, num_test, num_prueba, accion, valores, resultado_esperado]
// ===============================================================

let funcionalidad_accion_pruebas = Array(

    // -------------------------------------------------------------
    // ATRIBUTO: id_funcionalidad
    // -------------------------------------------------------------
    // ---------ADD-----------------------------
    ['funcionalidad_accion', 'id_funcionalidad', 1, 1, 'ADD', { id_funcionalidad: '' }, 'id_funcionalidad_min_size_KO'],
    ['funcionalidad_accion', 'id_funcionalidad', 2, 2, 'ADD', { id_funcionalidad: '1'.repeat(12) }, 'id_funcionalidad_max_size_KO'],
    ['funcionalidad_accion', 'id_funcionalidad', 3, 3, 'ADD', { id_funcionalidad: '1234567890a' }, 'id_funcionalidad_format_KO'],
    ['funcionalidad_accion', 'id_funcionalidad', 3, 4, 'ADD', { id_funcionalidad: '-1' }, 'id_funcionalidad_format_KO'],
    ['funcionalidad_accion', 'id_funcionalidad', 4, 5, 'ADD', { id_funcionalidad: '1' }, true],
    ['funcionalidad_accion', 'id_funcionalidad', 4, 6, 'ADD', { id_funcionalidad: '12345678901' }, true],

    // ---------SEARCH--------------------------
    ['funcionalidad_accion', 'id_funcionalidad', 5, 7, 'SEARCH', { id_funcionalidad: '1'.repeat(12) }, 'id_funcionalidad_max_size_KO'],
    ['funcionalidad_accion', 'id_funcionalidad', 6, 8, 'SEARCH', { id_funcionalidad: 'abc' }, 'id_funcionalidad_format_KO'],
    ['funcionalidad_accion', 'id_funcionalidad', 7, 9, 'SEARCH', { id_funcionalidad: '' }, true],
    ['funcionalidad_accion', 'id_funcionalidad', 7, 10, 'SEARCH', { id_funcionalidad: '4' }, true],

    // -------------------------------------------------------------
    // ATRIBUTO: id_accion
    // -------------------------------------------------------------
    // ---------ADD-----------------------------
    ['funcionalidad_accion', 'id_accion', 8, 11, 'ADD', { id_accion: '' }, 'id_accion_min_size_KO'],
    ['funcionalidad_accion', 'id_accion', 9, 12, 'ADD', { id_accion: '1'.repeat(12) }, 'id_accion_max_size_KO'],
    ['funcionalidad_accion', 'id_accion', 10, 13, 'ADD', { id_accion: '1a1b1c' }, 'id_accion_format_KO'],
    ['funcionalidad_accion', 'id_accion', 10, 14, 'ADD', { id_accion: '1.5' }, 'id_accion_format_KO'],
    ['funcionalidad_accion', 'id_accion', 11, 15, 'ADD', { id_accion: '1' }, true],
    ['funcionalidad_accion', 'id_accion', 11, 16, 'ADD', { id_accion: '1'.repeat(11) }, true],

    // ---------SEARCH--------------------------
    ['funcionalidad_accion', 'id_accion', 12, 17, 'SEARCH', { id_accion: '1'.repeat(12) }, 'id_accion_max_size_KO'],
    ['funcionalidad_accion', 'id_accion', 13, 18, 'SEARCH', { id_accion: '1ab' }, 'id_accion_format_KO'],
    ['funcionalidad_accion', 'id_accion', 14, 19, 'SEARCH', { id_accion: '' }, true],
    ['funcionalidad_accion', 'id_accion', 14, 20, 'SEARCH', { id_accion: '9' }, true]
);
