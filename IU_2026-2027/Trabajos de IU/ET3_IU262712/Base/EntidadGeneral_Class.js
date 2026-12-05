/**
 * Clase general de entidad: gestiona cualquier entidad a partir de su estructura
 * (formato de entidad_estructura.js), sin necesitar una clase propia de la entidad.
 *
 * A partir de la estructura:
 *  - crea el formulario de cada accion con CreateForm(accion, tupla): input (cualquier type),
 *    textarea, select simple y multiple, radio y checkbox (simples y con varias opciones)
 *  - crea los metodos de validacion de cada campo por accion (ACCION_atributo_validation) y el
 *    de submit por accion (ACCION_submit_entidad), igual que en las clases de entidad de la ET2,
 *    usando las validaciones generales (min_size, max_size, exp_reg, ficheros) y, si se indica
 *    personalized, el metodo specialized_test_atributo() de la clase de la entidad
 *  - muestra los datos del back en la tabla (crearTablaDatos de AbstractEntidad)
 *
 * Una clase de entidad (app/<entidad>/<entidad>_Class.js) extiende esta clase y redefine solo lo que
 * su entidad necesita de forma distinta al comportamiento estandar. Metodos pensados para eso:
 *  - specialized_test_<atributo>(accion): validacion personalizada de un atributo (personalized en la estructura)
 *  - personalizarCampo(atributo, accion, tupla): html propio para un campo del formulario
 *  - personalizarValorTabla(atributo, valor): como se muestra un atributo en la tabla de datos
 *  - despuesCrearFormulario(accion, tupla): cambios en el formulario ya creado (p.e. rellenar un
 *    select con datos de otra entidad usando pedirTuplas y rellenarOpcionesSelect)
 * Los metodos personalizar... devuelven undefined para los atributos que siguen el comportamiento estandar.
 *
 * Ademas, de forma estandar para cualquier entidad:
 *  - si el back devuelve un atributo como objeto (la tupla de otra entidad), se usa su id
 *  - los atributos de tipo fecha (db.type date o input date) se envian y se muestran como dd/mm/aaaa
 *  - si todos los atributos son clave primaria no hay nada que modificar: EDIT se muestra como detalle
 */
class EntidadGeneral extends AbstractEntidad{

	/**
	 * @param {string} nombreentidad nombre de la entidad (el del back)
	 * @param {Object} estructura estructura de la entidad (estructura_<entidad>)
	 * @param {string|null} esTest 'test' si se crea para las pruebas (no se pinta la interfaz)
	 */
	constructor(nombreentidad, estructura, esTest=null){

		super();

		this.nombreentidad = nombreentidad;
		this.estructura = estructura;
		/** Atributos de la entidad en el orden de la estructura. @type {string[]} */
		this.atributosestructura = Object.keys(estructura.attributes);

		/** Acciones con validaciones de campo y de submit. @type {string[]} */
		this.accionesvalidacion = ['ADD', 'EDIT', 'SEARCH'];
		/** Direccion donde el back deja los ficheros subidos (files_<atributo>/). @type {string} */
		this.urlficheros = 'http://193.147.87.202/ET2/filesuploaded/';

		this.columnasamostrar = this.calcularColumnasAMostrar();
		// todos los atributos pasan por cambiarmostrarespecial al crear la tabla: ahi se tratan los
		// objetos del back, las fechas, los ficheros y la personalizacion de cada clase de entidad
		this.mostrarespecial = this.atributosestructura;

		this.dom = new entity_dom_fields();
		this.validations = new entity_validations();
		this.access_functions = new ExternalAccess();

		this.crearMetodosValidacion();

		if (esTest == 'test'){}
		else{
			// visualizar seccion tabla y botones
			document.getElementById('IU_manage_entity').style.display = 'block';
			// titulo de la pagina: traduccion text_titulo_page_<entidad> o el nombre de la entidad
			let titulo = document.getElementById('text_title_page');
			titulo.className = 'text_titulo_page_'+this.nombreentidad;
			titulo.textContent = this.nombreentidad;

			// crear el formulario vacio
			document.getElementById('contenedor_IU_form').innerHTML = this.manual_form_creation();

			// invocar busqueda en back con el formulario vacio
			this.SEARCH();
		}
	}

	/**********************************************************************************************
		informacion de la estructura
	***********************************************************************************************/

	/**
	 * Descripcion html del atributo en la estructura (tag, type, options...).
	 *
	 * @param {string} atributo nombre del atributo
	 * @returns {Object} descripcion html del atributo en la estructura
	 */
	html(atributo){
		return this.estructura.attributes[atributo].html || {};
	}

	/**
	 * Descripcion db del atributo en la estructura (is_pk, is_autoincrement, is_null, type).
	 *
	 * @param {string} atributo nombre del atributo
	 * @returns {Object} descripcion db del atributo en la estructura
	 */
	db(atributo){
		return this.estructura.attributes[atributo].db || {};
	}

	/**
	 * Validaciones de un atributo para una accion, segun la estructura.
	 *
	 * @param {string} atributo nombre del atributo
	 * @param {string} accion ADD, EDIT o SEARCH
	 * @returns {Object} validaciones del atributo para la accion (vacio si no tiene)
	 */
	reglas(atributo, accion){
		let rules = this.estructura.attributes[atributo].rules || {};
		let validations = rules.validations || {};
		return validations[accion] || {};
	}

	/**
	 * Indica si el atributo es un input de tipo file.
	 *
	 * @param {string} atributo nombre del atributo
	 * @returns {boolean} true si el atributo es un input de tipo file
	 */
	esFichero(atributo){
		let html = this.html(atributo);
		return (html.tag == 'input') && (html.type == 'file');
	}

	/**
	 * Un atributo X es el nombre de un fichero si en la estructura hay un input file llamado
	 * nuevo_X (convencion del back: se sube nuevo_X y el back guarda el nombre en X).
	 *
	 * @param {string} atributo nombre del atributo
	 * @returns {boolean} true si el atributo guarda el nombre de un fichero subido
	 */
	esNombreFichero(atributo){
		let nuevo = 'nuevo_'+atributo;
		return this.atributosestructura.includes(nuevo) && this.esFichero(nuevo);
	}

	/**
	 * Indica si el atributo se elige entre opciones (select, radio o checkbox).
	 *
	 * @param {string} atributo nombre del atributo
	 * @returns {boolean} true si el atributo se elige entre opciones (select, radio o checkbox)
	 */
	esEnumerado(atributo){
		let tag = this.html(atributo).tag;
		if (tag == 'select') return true;
		if ((tag == 'input') && ['radio', 'checkbox'].includes(this.html(atributo).type)) return true;
		return ['radio', 'checkbox'].includes(tag);
	}

	/**
	 * Tipo de control de un atributo enumerado: select, radio o checkbox
	 * (la estructura puede indicarlo como tag o como type de un input).
	 *
	 * @param {string} atributo nombre del atributo
	 * @returns {string} 'select', 'radio' o 'checkbox'
	 */
	tipoEnumerado(atributo){
		let html = this.html(atributo);
		if (html.tag == 'input') return html.type;
		return html.tag;
	}

	/**
	 * Indica si el atributo admite varios valores.
	 *
	 * @param {string} atributo nombre del atributo
	 * @returns {boolean} true si el atributo admite varios valores
	 */
	esMultiple(atributo){
		let html = this.html(atributo);
		if (this.tipoEnumerado(atributo) == 'radio') return false;
		if (this.tipoEnumerado(atributo) == 'checkbox'){
			// checkbox con varias opciones o marcado como multiple
			return (html.multiple === true) || ((html.options || []).length > 1);
		}
		return html.multiple === true;
	}

	/**
	 * Columnas que se ven al principio en la tabla: todos los atributos menos los ficheros
	 * a subir y las contrasenas.
	 *
	 * @returns {string[]} atributos a mostrar
	 */
	calcularColumnasAMostrar(){
		return this.atributosestructura.filter(atributo => {
			let html = this.html(atributo);
			return !(this.esFichero(atributo) || ((html.tag == 'input') && (html.type == 'password')));
		});
	}

	/**
	 * Indica como aparece cada atributo en el formulario de una accion:
	 *  - 'oculto': va en el formulario como campo oculto (autoincrementales en ADD, ficheros en
	 *    SEARCH, DELETE y SHOWCURRENT, nombre del fichero en ADD porque lo pone el back)
	 *  - 'lectura': se ve pero no se puede cambiar (clave primaria en EDIT, nombre del fichero
	 *    en EDIT, todos en DELETE y SHOWCURRENT)
	 *  - 'editable': se puede rellenar
	 *
	 * @param {string} atributo nombre del atributo
	 * @param {string} accion ADD, EDIT, SEARCH, DELETE o SHOWCURRENT
	 * @returns {string} 'oculto', 'lectura' o 'editable'
	 */
	modoCampo(atributo, accion){
		let db = this.db(atributo);
		switch (accion){
			case 'ADD':
				if (db.is_autoincrement === true) return 'oculto';
				if (this.esNombreFichero(atributo)) return 'oculto';
				return 'editable';
			case 'EDIT':
				if (db.is_pk === true) return 'lectura';
				if (this.esNombreFichero(atributo)) return 'lectura';
				return 'editable';
			case 'SEARCH':
				if (this.esFichero(atributo)) return 'oculto';
				return 'editable';
			default: // DELETE y SHOWCURRENT
				if (this.esFichero(atributo)) return 'oculto';
				return 'lectura';
		}
	}

	/**********************************************************************************************
		creacion de formularios
	***********************************************************************************************/

	/**
	 * Formulario vacio de la entidad (el que se envia en la busqueda inicial y tras cada accion).
	 *
	 * @returns {string} html del formulario
	 */
	manual_form_creation(){
		return this.crearFormulario('SEARCH');
	}

	/**
	 * Prepara y muestra el formulario de una accion. Si se pasa la tupla, rellena los campos
	 * con sus valores (EDIT, DELETE y SHOWCURRENT). Al terminar llama a despuesCrearFormulario,
	 * que las clases de entidad pueden redefinir.
	 * Si todos los atributos son clave primaria no hay nada que modificar y EDIT se muestra como
	 * SHOWCURRENT (detalle sin boton de envio).
	 *
	 * @param {string} accion ADD, EDIT, SEARCH, DELETE o SHOWCURRENT
	 * @param {Object|null} tupla datos de la fila sobre la que se hace la accion
	 */
	CreateForm(accion, tupla=null){

		if ((accion == 'EDIT') && this.todosClave()){
			accion = 'SHOWCURRENT';
		}

		// titulo del formulario: traduccion text_contenido_titulo_form_<entidad>_<accion> o accion y entidad
		let titulo = document.getElementById('class_contenido_titulo_form');
		titulo.className = 'text_contenido_titulo_form_'+this.nombreentidad+'_'+accion;
		titulo.textContent = accion+' '+this.nombreentidad;

		// crear el formulario de la accion y mostrarlo
		document.getElementById('contenedor_IU_form').innerHTML = this.crearFormulario(accion, tupla);
		this.dom.show_element('Div_IU_form');

		if (accion != 'SHOWCURRENT'){
			// submit: validacion de submit de la accion (DELETE no valida) y peticion al back
			if (this.accionesvalidacion.includes(accion)){
				this.dom.assign_property_value('form_iu', 'onsubmit', 'return entidad.dom.validarsubmit(entidad.'+accion+'_submit_'+this.nombreentidad+'())');
			}
			this.dom.assign_property_value('form_iu', 'action', 'javascript:entidad.'+accion+'();');
			this.dom.colocarboton(accion);
		}

		// cambios propios de la clase de la entidad sobre el formulario ya creado
		this.despuesCrearFormulario(accion, tupla);

		setLang();
	}

	/**
	 * prepara y muestra el formulario de alta (ADD)
	 */
	createForm_ADD(){
		this.CreateForm('ADD');
	}

	/**
	 * prepara y muestra el formulario de busqueda (SEARCH)
	 */
	createForm_SEARCH(){
		this.CreateForm('SEARCH');
	}

	/**
	 * prepara y muestra el formulario de modificacion (EDIT)
	 * @param {Object} fila datos de la tupla
	 */
	createForm_EDIT(fila){
		this.CreateForm('EDIT', fila);
	}

	/**
	 * prepara y muestra el formulario de borrado (DELETE)
	 * @param {Object} fila datos de la tupla
	 */
	createForm_DELETE(fila){
		this.CreateForm('DELETE', fila);
	}

	/**
	 * prepara y muestra el detalle de una tupla (SHOWCURRENT)
	 * @param {Object} fila datos de la tupla
	 */
	createForm_SHOWCURRENT(fila){
		this.CreateForm('SHOWCURRENT', fila);
	}

	/**
	 * Html del formulario de una accion con todos los atributos de la estructura.
	 *
	 * @param {string} accion ADD, EDIT, SEARCH, DELETE o SHOWCURRENT
	 * @param {Object|null} tupla valores con los que rellenar los campos
	 * @returns {string} html del formulario
	 */
	crearFormulario(accion, tupla=null){
		let campos = '';
		for (let atributo of this.atributosestructura){
			campos += this.crearCampo(atributo, accion, tupla);
		}
		return `<form id='form_iu' action="" method="POST" enctype="multipart/form-data" onsubmit="" class='formulario'>${campos}</form>`;
	}

	/**
	 * Html de un atributo en el formulario: label, control, enlace al fichero si corresponde
	 * y span para el error de validacion. Si la clase de la entidad devuelve un html propio en
	 * personalizarCampo, se usa ese.
	 *
	 * @param {string} atributo nombre del atributo
	 * @param {string} accion accion del formulario
	 * @param {Object|null} tupla valores de la fila
	 * @returns {string} html del campo
	 */
	crearCampo(atributo, accion, tupla=null){

		let personalizado = this.personalizarCampo(atributo, accion, tupla);
		if (personalizado !== undefined){
			return personalizado;
		}

		let modo = this.modoCampo(atributo, accion);
		let valor = this.valorInicial(atributo, accion, tupla);

		if (modo == 'oculto'){
			if (this.esFichero(atributo)){
				// un fichero oculto sigue siendo input file (se envia vacio)
				return `<input type='file' id='${atributo}' name='${atributo}' style='display:none'>`;
			}
			return this.crearCampoOculto(atributo, valor);
		}

		let control;
		if (modo == 'lectura'){
			control = this.crearControlLectura(atributo, valor);
		}
		else if ((accion == 'SEARCH') && this.esEnumerado(atributo)){
			// en la busqueda los enumerados se escriben como texto (como en las clases de CSS)
			control = this.crearInput(atributo, 'text', valor, accion);
		}
		else{
			control = this.crearControl(atributo, valor, accion);
		}

		let enlace = '';
		if (this.esNombreFichero(atributo) && (valor !== '')){
			enlace = `<a id='link_${atributo}' href='${this.urlFichero(atributo, valor)}' target='_blank'><img src='./iconos/FILE.png' /></a>`;
		}

		return this.envolverCampo(atributo, control+enlace);
	}

	/**
	 * Coloca un control de formulario con su label (clase label_<atributo> para la traduccion)
	 * y el span donde se muestra su error de validacion. Lo pueden usar las clases de entidad
	 * para construir el html de personalizarCampo con la misma estructura que el resto.
	 *
	 * @param {string} atributo nombre del atributo
	 * @param {string} control html del control (input, select, textarea...)
	 * @returns {string} html del campo completo
	 */
	envolverCampo(atributo, control){
		return `
			<label id='label_${atributo}' class='label_${atributo}' for='${atributo}'>${atributo}</label>
			${control}
			<span id='span_error_${atributo}'><a id='error_${atributo}'></a></span>
		`;
	}

	/**
	 * Valor con el que aparece un campo: el de la tupla o, en ADD, el valor por defecto de la estructura.
	 *
	 * @param {string} atributo nombre del atributo
	 * @param {string} accion accion del formulario
	 * @param {Object|null} tupla valores de la fila
	 * @returns {string} valor inicial (valores multiples separados por comas)
	 */
	valorInicial(atributo, accion, tupla){
		if (this.esFichero(atributo)) return '';
		if ((tupla !== null) && (tupla !== undefined) && (tupla[atributo] !== undefined) && (tupla[atributo] !== null)){
			return this.textoValor(this.valorSimple(atributo, tupla[atributo]));
		}
		if ((accion == 'ADD') && (this.html(atributo).default_value !== undefined)){
			return this.textoValor(this.html(atributo).default_value);
		}
		return '';
	}

	/**
	 * Pasa un valor a texto. Si es una lista de valores los une separados por comas.
	 *
	 * @param {*} valor valor simple o lista de valores
	 * @returns {string} valor como texto
	 */
	textoValor(valor){
		if ((typeof valor === 'object') && (valor !== null) && (typeof valor.length === 'number')){
			let texto = '';
			for (let i=0;i<valor.length;i++){
				if (i > 0){
					texto += ',';
				}
				texto += valor[i];
			}
			return texto;
		}
		return ''+valor;
	}

	/**
	 * Campo de texto no visible con el nombre del atributo. Guarda el valor que se envia al back
	 * cuando el control visible no se envia (grupos de radio y checkbox, select multiple) o
	 * cuando el atributo no se muestra en la accion (por ejemplo un autoincremental en ADD).
	 *
	 * @param {string} atributo nombre del atributo
	 * @param {string} valor valor del campo
	 * @returns {string} html del campo
	 */
	crearCampoOculto(atributo, valor){
		return `<input type='text' id='${atributo}' name='${atributo}' value='${this.escapar(valor)}' style='display:none'>`;
	}

	/**
	 * Control de solo lectura: textarea para los textarea y texto para el resto
	 * (los enumerados se ven como texto, como en la vista de detalle de las clases de CSS).
	 *
	 * @param {string} atributo nombre del atributo
	 * @param {string} valor valor a mostrar
	 * @returns {string} html del control
	 */
	crearControlLectura(atributo, valor){
		let html = this.html(atributo);
		if (html.tag == 'textarea'){
			return `<textarea id='${atributo}' name='${atributo}' rows='${html.rows || 4}' cols='${html.columns || 50}' readonly>${this.escapar(valor)}</textarea>`;
		}
		// una fecha de solo lectura se muestra y se envia como dd/mm/aaaa
		if (this.esFecha(atributo)){
			valor = this.fechaEnvio(valor);
		}
		return `<input type='text' id='${atributo}' name='${atributo}' value='${this.escapar(valor)}' readonly>`;
	}

	/**
	 * Control editable segun el tag de la estructura.
	 *
	 * @param {string} atributo nombre del atributo
	 * @param {string} valor valor inicial
	 * @param {string} accion accion del formulario (para colocar la validacion)
	 * @returns {string} html del control
	 */
	crearControl(atributo, valor, accion){
		let html = this.html(atributo);

		if (this.esEnumerado(atributo)){
			switch (this.tipoEnumerado(atributo)){
				case 'select': return this.crearSelect(atributo, valor, accion);
				case 'radio': return this.crearGrupo(atributo, 'radio', valor, accion);
				case 'checkbox': return this.crearGrupo(atributo, 'checkbox', valor, accion);
			}
		}

		if (html.tag == 'textarea'){
			return `<textarea id='${atributo}' name='${atributo}' rows='${html.rows || 4}' cols='${html.columns || 50}'${this.eventoValidacion(atributo, accion, 'onblur')}>${this.escapar(valor)}</textarea>`;
		}

		return this.crearInput(atributo, html.type || 'text', valor, accion);
	}

	/**
	 * input de cualquier type (text, number, date, email, password, file...)
	 *
	 * @param {string} atributo nombre del atributo
	 * @param {string} tipo atributo type del input
	 * @param {string} valor valor inicial
	 * @param {string} accion accion del formulario
	 * @returns {string} html del input
	 */
	crearInput(atributo, tipo, valor, accion){
		let html = this.html(atributo);
		let extra = '';
		if (html.component_visible_size) extra += ` size='${html.component_visible_size}'`;
		if (tipo == 'file'){
			if (html.multiple === true) extra += ' multiple';
			return `<input type='file' id='${atributo}' name='${atributo}'${extra}${this.eventoValidacion(atributo, accion, 'onchange')}>`;
		}
		if (tipo == 'date'){
			// el calendario trabaja con aaaa-mm-dd y es el que se valida, pero no se envia (no tiene name):
			// al back se envia un campo oculto con la fecha en dd/mm/aaaa (copiarFecha)
			return `<input type='date' id='${atributo}' value='${this.escapar(valor)}'${extra} onchange="entidad.copiarFecha('${atributo}');"${this.eventoValidacion(atributo, accion, 'onblur')}>
				<input type='text' id='envio_${atributo}' name='${atributo}' value='${this.escapar(this.fechaEnvio(valor))}' style='display:none'>`;
		}
		return `<input type='${tipo}' id='${atributo}' name='${atributo}' value='${this.escapar(valor)}'${extra}${this.eventoValidacion(atributo, accion, 'onblur')}>`;
	}

	/**
	 * select con las opciones de la estructura. El simple lleva una opcion vacia al principio.
	 * El multiple no se envia (no tiene name): sus valores se copian (separados por comas) en un
	 * campo oculto con el nombre del atributo, que es el que se valida y se envia al back.
	 *
	 * @param {string} atributo nombre del atributo
	 * @param {string} valor valor o valores seleccionados (separados por comas)
	 * @param {string} accion accion del formulario
	 * @returns {string} html del select
	 */
	crearSelect(atributo, valor, accion){
		let html = this.html(atributo);
		let seleccionados = this.separarValores(valor);
		let opciones = '';
		for (let opcion of (html.options || [])){
			let seleccionado = '';
			if (seleccionados.includes(''+opcion)){
				seleccionado = ' selected';
			}
			opciones += `<option value='${this.escapar(opcion)}'${seleccionado}>${this.escapar(opcion)}</option>`;
		}

		if (this.esMultiple(atributo)){
			return `
				<select id='opciones_${atributo}' multiple onchange="entidad.copiarValoresGrupo('${atributo}');${this.llamadaValidacion(atributo, accion)}">${opciones}</select>
				${this.crearCampoOculto(atributo, valor)}
			`;
		}
		return `<select id='${atributo}' name='${atributo}'${this.eventoValidacion(atributo, accion, 'onchange')}><option value=''></option>${opciones}</select>`;
	}

	/**
	 * Grupo de radio o checkbox con la estructura html de las clases de CSS
	 * (div radio_group / checkbox_group con el input y su texto). Los input no tienen name, asi
	 * que no se envian: el valor elegido se copia en un campo oculto con el nombre del atributo,
	 * que es el que se valida y se envia al back (varios valores separados por comas).
	 * Al no compartir name, que los radio sean excluyentes lo hace copiarValoresGrupo.
	 *
	 * @param {string} atributo nombre del atributo
	 * @param {string} tipo 'radio' o 'checkbox'
	 * @param {string} valor valor o valores marcados (separados por comas)
	 * @param {string} accion accion del formulario
	 * @returns {string} html del grupo
	 */
	crearGrupo(atributo, tipo, valor, accion){
		let html = this.html(atributo);
		let marcados = this.separarValores(valor);
		let opciones = html.options || [];
		// checkbox simple sin opciones: una casilla que vale 'true' marcada
		if ((tipo == 'checkbox') && (opciones.length == 0)) opciones = ['true'];

		let grupos = '';
		for (let posicion=0;posicion<opciones.length;posicion++){
			let opcion = opciones[posicion];
			let marcado = '';
			if (marcados.includes(''+opcion)){
				marcado = ' checked';
			}
			grupos += `
				<div class='${tipo}_group'>
					<input type='${tipo}' id='opcion_${atributo}_${posicion}' value='${this.escapar(opcion)}'${marcado} onchange="entidad.copiarValoresGrupo('${atributo}', ${posicion});${this.llamadaValidacion(atributo, accion)}">
					<label for='opcion_${atributo}_${posicion}'>${this.escapar(opcion)}</label>
				</div>`;
		}

		return `${grupos}
				${this.crearCampoOculto(atributo, valor)}`;
	}

	/**
	 * Copia en el campo oculto del atributo los valores elegidos en su grupo de radio/checkbox
	 * o en su select multiple (separados por comas). En un grupo de radio deja marcado solo
	 * el que se acaba de elegir.
	 *
	 * @param {string} atributo nombre del atributo
	 * @param {number|null} posicion posicion de la opcion que se acaba de cambiar (grupos de radio y checkbox)
	 * @returns {string} valor copiado
	 */
	copiarValoresGrupo(atributo, posicion=null){
		let valores = [];
		let select = document.getElementById('opciones_'+atributo);
		if (select){
			for (let i=0;i<select.options.length;i++){
				if (select.options[i].selected){
					valores.push(select.options[i].value);
				}
			}
		}
		else{
			let i = 0;
			let opcion = document.getElementById('opcion_'+atributo+'_'+i);
			while (opcion !== null){
				// radio: al elegir uno se desmarcan los demas del grupo
				if ((opcion.type == 'radio') && (posicion !== null) && (i != posicion)){
					opcion.checked = false;
				}
				if (opcion.checked){
					valores.push(opcion.value);
				}
				i++;
				opcion = document.getElementById('opcion_'+atributo+'_'+i);
			}
		}
		let valor = this.textoValor(valores);
		document.getElementById(atributo).value = valor;
		return valor;
	}

	/**
	 * Separa un texto con varios valores separados por comas.
	 *
	 * @param {string} valor valores separados por comas
	 * @returns {string[]} lista de valores (vacia si no hay valor)
	 */
	separarValores(valor){
		if ((valor === '') || (valor === null) || (valor === undefined)) return [];
		return (''+valor).split(',');
	}

	/**
	 * Atributo de evento que lanza la validacion del campo (solo en las acciones que validan).
	 *
	 * @param {string} atributo nombre del atributo
	 * @param {string} accion accion del formulario
	 * @param {string} evento onblur u onchange
	 * @returns {string} texto del atributo html (vacio si la accion no valida)
	 */
	eventoValidacion(atributo, accion, evento){
		let llamada = this.llamadaValidacion(atributo, accion);
		if (llamada == ''){
			return '';
		}
		return ` ${evento}="${llamada}"`;
	}

	/**
	 * Texto de la llamada al metodo de validacion de un campo para una accion.
	 *
	 * @param {string} atributo nombre del atributo
	 * @param {string} accion accion del formulario
	 * @returns {string} llamada al metodo de validacion del campo o vacio si la accion no valida
	 */
	llamadaValidacion(atributo, accion){
		if (!this.accionesvalidacion.includes(accion)) return '';
		return 'entidad.'+accion+'_'+atributo+'_validation();';
	}

	/**
	 * Direccion en el servidor de un fichero subido.
	 *
	 * @param {string} atributo atributo con el nombre del fichero
	 * @param {string} nombrefichero nombre del fichero en el servidor
	 * @returns {string} direccion del fichero subido
	 */
	urlFichero(atributo, nombrefichero){
		return this.urlficheros+'files_'+atributo+'/'+nombrefichero;
	}

	/**
	 * escapa un texto para colocarlo en html (contenido o valor de atributo)
	 *
	 * @param {*} texto texto a escapar
	 * @returns {string} texto escapado
	 */
	escapar(texto){
		return (''+texto)
			.replace(/&/g, '&amp;')
			.replace(/</g, '&lt;')
			.replace(/>/g, '&gt;')
			.replace(/"/g, '&quot;')
			.replace(/'/g, '&#39;');
	}

	/**********************************************************************************************
		validaciones
	***********************************************************************************************/

	/**
	 * Crea en el objeto, para cada atributo y accion (ADD, EDIT, SEARCH), el metodo
	 * ACCION_atributo_validation() y, por accion, ACCION_submit_entidad(), con los mismos
	 * nombres que en las clases de entidad de la ET2 (los usan los formularios y los test).
	 * Si la clase de la entidad ya tiene alguno, se respeta el suyo.
	 */
	crearMetodosValidacion(){
		for (let accion of this.accionesvalidacion){
			for (let atributo of this.atributosestructura){
				let metodo = accion+'_'+atributo+'_validation';
				if (typeof this[metodo] !== 'function'){
					this[metodo] = () => this.validarCampo(accion, atributo);
				}
			}
			let submit = accion+'_submit_'+this.nombreentidad;
			if (typeof this[submit] !== 'function'){
				this[submit] = () => this.validarSubmit(accion);
			}
		}
	}

	/**
	 * Valida un campo para una accion con las reglas de la estructura, en este orden:
	 * exist_file, min_size, max_size, exp_reg, max_size_file, type_file, format_name_file y personalized.
	 * Si el campo esta vacio y la estructura permite nulo para la accion (db.is_null), es correcto
	 * (salvo que se exija el fichero con exist_file).
	 *
	 * @param {string} accion ADD, EDIT o SEARCH
	 * @param {string} atributo nombre del atributo
	 * @returns {string|boolean} codigo de error de la primera regla que no se cumple o true
	 */
	validarCampo(accion, atributo){
		let elemento = document.getElementById(atributo);
		// si el campo no esta en el formulario no hay nada que validar
		if (elemento === null){
			return true;
		}

		let reglas = this.reglas(atributo, accion);
		let fichero = this.esFichero(atributo);
		let vacio;
		if (fichero){
			vacio = (elemento.files.length == 0);
		}
		else{
			vacio = (elemento.value === '');
		}
		let admitenulo = (this.db(atributo).is_null || {})[accion] === true;

		const error = (codigo) => {
			this.dom.mostrar_error_campo(atributo, codigo);
			return codigo;
		};

		if (reglas.exist_file && !this.validations.exist_file(atributo)){
			return error(reglas.exist_file[1]);
		}

		if (vacio && admitenulo){
			this.dom.mostrar_exito_campo(atributo);
			return true;
		}

		if (!fichero){
			if (reglas.min_size && !this.validations.min_size(atributo, reglas.min_size[0])){
				return error(reglas.min_size[1]);
			}
			if (reglas.max_size && !this.validations.max_size(atributo, reglas.max_size[0])){
				return error(reglas.max_size[1]);
			}
			if (reglas.exp_reg && !this.validations.format(atributo, reglas.exp_reg[0])){
				return error(reglas.exp_reg[1]);
			}
		}
		else if (!vacio){
			if (reglas.max_size_file && !this.validations.max_size_file(atributo, this.propiedadFichero(reglas.max_size_file, 'max_size_file'))){
				return error(this.codigoRegla(reglas.max_size_file));
			}
			// type_file admite un tipo o una lista de tipos: la validacion necesita una lista
			let tipos = this.propiedadFichero(reglas.type_file || [], 'type_file');
			if (typeof tipos === 'string'){
				tipos = [tipos];
			}
			if (reglas.type_file && !this.validations.type_file(atributo, tipos)){
				return error(this.codigoRegla(reglas.type_file));
			}
			if (reglas.format_name_file && !this.validations.format_name_file(atributo, this.propiedadFichero(reglas.format_name_file, 'format_name_file'))){
				return error(this.codigoRegla(reglas.format_name_file));
			}
		}

		if (reglas.personalized){
			let resultado = this.validarPersonalizada(accion, atributo);
			if (resultado !== true){
				// el metodo puede devolver su propio codigo de error o false (se usa el de la estructura)
				if (typeof resultado === 'string'){
					return error(resultado);
				}
				return error(reglas.personalized[1]);
			}
		}

		this.dom.mostrar_exito_campo(atributo);
		return true;
	}

	/**
	 * Busca una propiedad del objeto fichero en una regla de fichero de la estructura
	 * ([{max_size_file:..},{type_file:..},{format_name_file:..}, codigo]).
	 *
	 * @param {Array} regla regla de fichero de la estructura
	 * @param {string} propiedad max_size_file, type_file o format_name_file
	 * @returns {*} valor de la propiedad (undefined si no esta)
	 */
	propiedadFichero(regla, propiedad){
		for (let parte of regla){
			if ((typeof parte === 'object') && (parte !== null) && (propiedad in parte)){
				return parte[propiedad];
			}
		}
		return undefined;
	}

	/**
	 * Codigo de error de una regla de validacion de la estructura.
	 *
	 * @param {Array} regla regla de la estructura
	 * @returns {string} codigo de error de la regla (ultimo elemento)
	 */
	codigoRegla(regla){
		return regla[regla.length-1];
	}

	/**
	 * Validacion personalizada: llama al metodo specialized_test_<atributo>(accion) de la clase
	 * de la entidad. Si no existe el metodo no se puede comprobar y se da por correcta.
	 *
	 * @param {string} accion accion del formulario
	 * @param {string} atributo nombre del atributo
	 * @returns {boolean|string} true si es correcto, false o un codigo de error si no
	 */
	validarPersonalizada(accion, atributo){
		let metodo = 'specialized_test_'+atributo;
		if (typeof this[metodo] !== 'function'){
			console.warn('EntidadGeneral: falta el metodo '+metodo+'() en la clase de '+this.nombreentidad);
			return true;
		}
		return this[metodo](accion);
	}

	/**
	 * Validacion de submit de una accion: valida todos los campos que se ven en el formulario
	 * de esa accion (los ocultos, como un autoincremental en ADD, no se comprueban).
	 *
	 * @param {string} accion ADD, EDIT o SEARCH
	 * @returns {boolean|Object} true si todos son correctos o el objeto con el resultado de cada campo
	 */
	validarSubmit(accion){
		let set_result = {};
		let correcto = true;
		// antes de enviar se asegura que las fechas que se envian estan al dia con su calendario
		for (let atributo of this.atributosestructura){
			if (document.getElementById('envio_'+atributo) !== null){
				this.copiarFecha(atributo);
			}
		}
		for (let atributo of this.atributosestructura){
			if (this.modoCampo(atributo, accion) == 'oculto') continue;
			set_result[atributo] = this[accion+'_'+atributo+'_validation']();
			if (set_result[atributo] !== true) correcto = false;
		}
		if (correcto){
			return true;
		}
		return set_result;
	}

	/**********************************************************************************************
		tabla
	***********************************************************************************************/

	/**
	 * Valor con el que se muestra un atributo en la tabla de datos (lo llama crearTablaDatos de
	 * AbstractEntidad para todos los atributos de la estructura):
	 *  - si la clase de la entidad lo personaliza en personalizarValorTabla, ese valor
	 *  - si el back lo devuelve como objeto (tupla de otra entidad), su id
	 *  - si es una fecha, en formato dd/mm/aaaa
	 *  - si es el nombre de un fichero subido, el nombre con un enlace al fichero
	 *
	 * @param {string} atributo nombre del atributo
	 * @param {*} valorentrada valor del back
	 * @returns {*} valor a mostrar
	 */
	cambiarmostrarespecial(atributo, valorentrada){
		let personalizado = this.personalizarValorTabla(atributo, valorentrada);
		if (personalizado !== undefined){
			return personalizado;
		}
		let valor = this.valorSimple(atributo, valorentrada);
		if (this.esFecha(atributo)){
			return this.fechaEnvio(valor);
		}
		if (this.esNombreFichero(atributo) && (valor !== '') && (valor !== null)){
			return `${this.escapar(valor)} <a href='${this.urlFichero(atributo, valor)}' target='_blank'><img src='./iconos/FILE.png' /></a>`;
		}
		return valor;
	}

	/**********************************************************************************************
		metodos para personalizar una entidad desde su clase (app/<entidad>/<entidad>_Class.js)
	***********************************************************************************************/

	/**
	 * Html propio para un campo del formulario. En la clase general no se personaliza ningun campo.
	 * Una clase de entidad lo redefine para los atributos que quiera construir de otra forma y
	 * devuelve undefined para el resto. Puede usar envolverCampo para mantener label y span de error.
	 *
	 * @param {string} atributo nombre del atributo
	 * @param {string} accion ADD, EDIT, SEARCH, DELETE o SHOWCURRENT
	 * @param {Object|null} tupla valores de la fila (EDIT, DELETE y SHOWCURRENT)
	 * @returns {string|undefined} html del campo o undefined para construirlo de forma estandar
	 */
	personalizarCampo(atributo, accion, tupla){
		return undefined;
	}

	/**
	 * Valor propio para mostrar un atributo en la tabla de datos. En la clase general no se
	 * personaliza ninguno. Una clase de entidad lo redefine para los atributos que quiera mostrar
	 * de otra forma y devuelve undefined para el resto.
	 *
	 * @param {string} atributo nombre del atributo
	 * @param {*} valor valor del back
	 * @returns {*} valor a mostrar o undefined para mostrarlo de forma estandar
	 */
	personalizarValorTabla(atributo, valor){
		return undefined;
	}

	/**
	 * Se llama al terminar de crear el formulario de cualquier accion. En la clase general no hace
	 * nada. Una clase de entidad lo redefine para cambiar el formulario ya creado, por ejemplo para
	 * rellenar un select con las tuplas de otra entidad (pedirTuplas y rellenarOpcionesSelect).
	 *
	 * @param {string} accion ADD, EDIT, SEARCH, DELETE o SHOWCURRENT
	 * @param {Object|null} tupla valores de la fila (EDIT, DELETE y SHOWCURRENT)
	 * @returns {void}
	 */
	despuesCrearFormulario(accion, tupla){
	}

	/**
	 * Pide al back todas las tuplas de una entidad (SEARCH sin filtros). Sirve para rellenar
	 * campos con datos de otra entidad.
	 *
	 * @param {string} nombreentidad entidad del back de la que se quieren las tuplas
	 * @returns {Promise<Object[]>} tuplas de la entidad (vacio si no hay datos)
	 */
	async pedirTuplas(nombreentidad){
		let respuesta = await this.access_functions.peticionBackGeneral('', nombreentidad, 'SEARCH');
		if (respuesta['code'] == 'RECORDSET_DATOS'){
			return respuesta['resource'];
		}
		return [];
	}

	/**
	 * Rellena el select de un atributo con una opcion por tupla y deja seleccionado el valor
	 * indicado. Cada opcion muestra 'valor - texto', o solo el valor si no se indica campotexto.
	 * Si el formulario ya no esta en la pagina (se cerro mientras se esperaba al back) no hace nada.
	 *
	 * @param {string} atributo nombre del atributo (id del select)
	 * @param {Object[]} tuplas tuplas con las que crear las opciones
	 * @param {string} campovalor atributo de la tupla que se usa como valor de la opcion
	 * @param {string} campotexto atributo de la tupla que se muestra junto al valor ('' para mostrar solo el valor)
	 * @param {string} valorseleccionado valor de la opcion a seleccionar
	 * @param {boolean} opcionvacia si se anade una primera opcion vacia
	 * @returns {void}
	 */
	rellenarOpcionesSelect(atributo, tuplas, campovalor, campotexto, valorseleccionado='', opcionvacia=true){
		let select = document.getElementById(atributo);
		if ((select === null) || (select.tagName != 'SELECT')){
			return;
		}
		select.innerHTML = '';
		if (opcionvacia){
			let vacia = document.createElement('option');
			vacia.value = '';
			select.append(vacia);
		}
		for (let tupla of tuplas){
			let opcion = document.createElement('option');
			opcion.value = tupla[campovalor];
			let texto = ''+tupla[campovalor];
			if ((campotexto != '') && (tupla[campotexto] !== undefined)){
				texto += ' - '+tupla[campotexto];
			}
			opcion.textContent = texto;
			if ((''+tupla[campovalor]) == (''+valorseleccionado)){
				opcion.selected = true;
			}
			select.append(opcion);
		}
	}

	/**********************************************************************************************
		objetos del back, fechas y claves
	***********************************************************************************************/

	/**
	 * Si el back devuelve un atributo como objeto (la tupla de otra entidad referenciada), devuelve
	 * su id: la propiedad con el mismo nombre que el atributo o, si no la tiene, la primera.
	 * Los valores simples y las listas se devuelven sin cambios.
	 *
	 * @param {string} atributo nombre del atributo
	 * @param {*} valor valor del back
	 * @returns {*} valor simple del atributo
	 */
	valorSimple(atributo, valor){
		if ((typeof valor === 'object') && (valor !== null) && (typeof valor.length !== 'number')){
			if (valor[atributo] !== undefined){
				return valor[atributo];
			}
			let claves = Object.keys(valor);
			if (claves.length > 0){
				return valor[claves[0]];
			}
			return '';
		}
		return valor;
	}

	/**
	 * Indica si el atributo es una fecha.
	 *
	 * @param {string} atributo nombre del atributo
	 * @returns {boolean} true si el atributo es una fecha (db.type date o input de tipo date)
	 */
	esFecha(atributo){
		let html = this.html(atributo);
		return (this.db(atributo).type == 'date') || ((html.tag == 'input') && (html.type == 'date'));
	}

	/**
	 * Pasa una fecha aaaa-mm-dd (la del back y la del calendario) a dd/mm/aaaa, que es como se
	 * envia al back y como se muestra. Cualquier otro valor se devuelve sin cambios.
	 *
	 * @param {*} fecha fecha a convertir
	 * @returns {string} fecha en formato dd/mm/aaaa
	 */
	fechaEnvio(fecha){
		let formatoiso = new RegExp('^[0-9]{4}-[0-9]{2}-[0-9]{2}$');
		let texto = ''+fecha;
		if (!formatoiso.test(texto)){
			return texto;
		}
		let partes = texto.split('-');
		return partes[2]+'/'+partes[1]+'/'+partes[0];
	}

	/**
	 * Copia la fecha del calendario de un atributo, convertida a dd/mm/aaaa, en el campo oculto
	 * que se envia al back.
	 *
	 * @param {string} atributo nombre del atributo de fecha
	 * @returns {string} fecha copiada
	 */
	copiarFecha(atributo){
		let fecha = this.fechaEnvio(document.getElementById(atributo).value);
		document.getElementById('envio_'+atributo).value = fecha;
		return fecha;
	}

	/**
	 * Indica si todos los atributos de la estructura son clave primaria.
	 *
	 * @returns {boolean} true si todos los atributos de la estructura son clave primaria
	 * (por ejemplo una tabla de relacion: no hay nada que modificar)
	 */
	todosClave(){
		for (let atributo of this.atributosestructura){
			if (this.db(atributo).is_pk !== true){
				return false;
			}
		}
		return true;
	}

}
