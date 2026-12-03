class funcionalidad_accion extends AbstractEntidad{

	/**
	 * gestion de la relacion entre funcionalidades y acciones.
	 * Al ser una relacion entre dos claves foraneas no tiene EDIT: se muestra una tabla de
	 * asignacion en la que, para la funcionalidad elegida, se marcan (ADD) o desmarcan (DELETE)
	 * las acciones que tiene asignadas.
	 *
	 * @param {string} esTest 'test' si la entidad se crea para ejecutar las pruebas (no se pinta la interfaz)
	 */
	constructor(esTest=null){

		super();

		this.columnasamostrar = ['id_funcionalidad', 'id_accion'];
		this.mostrarespecial = ['id_funcionalidad', 'id_accion'];
		this.nombreentidad = 'funcionalidad_accion';

		// claves foraneas: entidad referenciada y atributo de texto que se muestra junto al id
		this.clavesforaneas = {
			id_funcionalidad: {entidad: 'funcionalidad', texto: 'nombre_funcionalidad'},
			id_accion: {entidad: 'accion', texto: 'nombre_accion'}
		};

		// datos de la tabla de asignacion
		this.funcionalidades = [];
		this.acciones = [];
		this.relaciones = [];
		this.funcionalidadactual = '';
		this.filtroaccion = '';

		this.dom = new entity_dom_fields();
		this.validations = new entity_validations();
		this.access_functions = new ExternalAccess();

		// init
		if (esTest == 'test'){}
		else{
			// visualizar seccion tabla y botones
			document.getElementById('IU_manage_entity').style.display = 'block';
			document.getElementById('text_title_page').className = 'text_titulo_page_'+this.nombreentidad;

			// crear el formulario vacio
			document.getElementById('contenedor_IU_form').innerHTML = this.manual_form_creation();

			// invocar busqueda en back con el formulario vacio
			this.SEARCH();
		}

	}

	/**
	 * formulario de la entidad con todos los atributos (todos son claves foraneas: select)
	 * @returns {string} html del formulario
	 */
	manual_form_creation(){
		var form_content = `
			<form id='form_iu' action="" method="POST" enctype="multipart/form-data" onsubmit="" class='formulario'>

				<label id="label_id_funcionalidad" class="label_id_funcionalidad">id_funcionalidad</label>
				<select id='id_funcionalidad' name='id_funcionalidad'></select>
				<span id="span_error_id_funcionalidad"><a id="error_id_funcionalidad"></a></span>
				<br>

				<label id="label_id_accion" class="label_id_accion">id_accion</label>
				<select id='id_accion' name='id_accion'></select>
				<span id="span_error_id_accion"><a id="error_id_accion"></a></span>
				<br>

			</form>
		`;
		return form_content;
	}

	/**
	 * formulario oculto con los dos valores de la relacion, usado al marcar o desmarcar una casilla
	 * de la tabla de asignacion para enviar la peticion al back
	 * @param {string} id_funcionalidad identificador de la funcionalidad
	 * @param {string} id_accion identificador de la accion
	 * @returns {string} html del formulario
	 */
	form_relacion_creation(id_funcionalidad, id_accion){
		return `
			<form id='form_iu' action="" method="POST" enctype="multipart/form-data" class='formulario'>
				<input type='hidden' id='id_funcionalidad' name='id_funcionalidad' value='${id_funcionalidad}'>
				<span id="span_error_id_funcionalidad"><a id="error_id_funcionalidad"></a></span>
				<input type='hidden' id='id_accion' name='id_accion' value='${id_accion}'>
				<span id="span_error_id_accion"><a id="error_id_accion"></a></span>
			</form>
		`;
	}

	/**
	 * pide al back las tuplas de la entidad referenciada y rellena con ellas el select
	 * @param {string} idselect id del select (nombre de la clave foranea)
	 * @param {string} controlador entidad referenciada
	 * @param {string} campotexto atributo de la entidad referenciada a mostrar
	 * @param {string} valorseleccionado valor a dejar seleccionado
	 * @param {bool} opcionvacia si se incluye la opcion vacia
	 */
	async cargarselect(idselect, controlador, campotexto, valorseleccionado='', opcionvacia=true){
		let respuesta = await this.access_functions.peticionBackGeneral('', controlador, 'SEARCH');
		// el formulario puede haberse cerrado mientras se esperaba la respuesta
		if (document.getElementById(idselect) === null){ return; }
		let datos = (respuesta['code'] == 'RECORDSET_DATOS') ? respuesta['resource'] : [];
		this.dom.rellenarselect(idselect, datos, idselect, campotexto, valorseleccionado, opcionvacia);
	}

	/**
	 * carga en todos los select las tuplas de su entidad referenciada
	 * @param {bool} opcionvacia si se incluye la opcion vacia
	 */
	cargarselects(opcionvacia=true){
		this.cargarselect('id_funcionalidad', 'funcionalidad', 'nombre_funcionalidad', this.funcionalidadactual, opcionvacia);
		this.cargarselect('id_accion', 'accion', 'nombre_accion', '', opcionvacia);
	}

	/**
	 * devuelve el valor simple de una clave foranea (el back puede enviarla como objeto con la tupla referenciada)
	 * @param {any} valor valor del atributo en la tupla
	 * @param {string} campo nombre de la clave foranea
	 * @returns {string} identificador
	 */
	valorclave(valor, campo){
		if (typeof valor === 'object' && valor !== null){
			return String(valor[campo]);
		}
		return String(valor);
	}

	/**
	 * devuelve el valor de un campo del formulario si existe, o cadena vacia si no
	 * @param {string} id id del campo
	 * @returns {string} valor del campo
	 */
	valorformulario(id){
		let elemento = document.getElementById(id);
		return (elemento === null) ? '' : elemento.value;
	}

	/**
	 * realiza una peticion SEARCH al back y devuelve las tuplas (array vacio si no hay datos)
	 * @param {string} controlador entidad del back
	 * @returns {Array} tuplas devueltas
	 */
	async buscartodos(controlador){
		let respuesta = await this.access_functions.peticionBackGeneral('', controlador, 'SEARCH');
		return (respuesta['code'] == 'RECORDSET_DATOS') ? respuesta['resource'] : [];
	}

	/**********************************************************************************************
		tabla de asignacion
	***********************************************************************************************/

	/**
	 * Refactorizado: en una relacion no hay tabla de tuplas con EDIT, DELETE y SHOWCURRENT.
	 * Se leen las funcionalidades, las acciones y las relaciones existentes y se presenta la tabla
	 * de asignacion. Si se viene del formulario de busqueda, la funcionalidad elegida pasa a ser la
	 * actual y la accion elegida filtra las filas.
	 */
	async SEARCH(){

		// filtros del formulario de busqueda (vacios si no se ha usado)
		let filtrofuncionalidad = this.valorformulario('id_funcionalidad');
		this.filtroaccion = this.valorformulario('id_accion');
		if (filtrofuncionalidad != ''){
			this.funcionalidadactual = filtrofuncionalidad;
		}

		// ocultar y limpiar el formulario
		document.getElementById('contenedor_IU_form').innerHTML = this.manual_form_creation();
		this.dom.hide_element('Div_IU_form');

		let resultados = await Promise.all([
			this.buscartodos('funcionalidad'),
			this.buscartodos('accion'),
			this.buscartodos(this.nombreentidad)
		]);
		this.funcionalidades = resultados[0];
		this.acciones = resultados[1];
		this.relaciones = resultados[2].map(fila => ({
			id_funcionalidad: this.valorclave(fila.id_funcionalidad, 'id_funcionalidad'),
			id_accion: this.valorclave(fila.id_accion, 'id_accion')
		}));

		// si no hay funcionalidad elegida (o ya no existe) se toma la primera
		let existe = this.funcionalidades.some(f => String(f.id_funcionalidad) == String(this.funcionalidadactual));
		if ((!existe) && (this.funcionalidades.length > 0)){
			this.funcionalidadactual = String(this.funcionalidades[0].id_funcionalidad);
		}

		this.dom.show_element('IU_manage_entity');
		this.crearTablaAsignacion();
	}

	/**
	 * pinta en IU_manage_table el select de funcionalidad y la tabla con todas las acciones y una
	 * casilla que indica si la accion esta asignada a la funcionalidad actual
	 */
	crearTablaAsignacion(){

		// la tabla de asignacion tiene columnas fijas: se oculta el selector de columnas
		// (entity_dom_fields lo vuelve a mostrar al crear la tabla de cualquier otra entidad)
		document.getElementById('seleccioncolumnas').innerHTML = '';
		this.dom.hide_element('seleccioncolumnas');
		this.dom.hide_element('label_seleccioncolumnas');

		let contenedor = document.getElementById('IU_manage_table');
		contenedor.className = '';
		contenedor.style.display = 'block';

		if (this.funcionalidades.length == 0){
			contenedor.innerHTML = `<span class='RECORDSET_VACIO'></span>`;
			setLang();
			return;
		}

		let opciones = '';
		for (let f of this.funcionalidades){
			let seleccionada = (String(f.id_funcionalidad) == String(this.funcionalidadactual)) ? 'selected' : '';
			opciones += `<option value='${f.id_funcionalidad}' ${seleccionada}>${f.id_funcionalidad} - ${f.nombre_funcionalidad}</option>`;
		}

		let filas = '';
		let acciones = this.acciones.filter(a => (this.filtroaccion == '') || (String(a.id_accion) == String(this.filtroaccion)));
		for (let a of acciones){
			let asignada = this.relaciones.some(r => (r.id_funcionalidad == String(this.funcionalidadactual)) && (r.id_accion == String(a.id_accion)));
			filas += `<tr>
					<td>${a.id_accion}</td>
					<td>${a.nombre_accion}</td>
					<td><input type='checkbox' id='asignacion_${a.id_accion}' ${asignada ? 'checked' : ''}
						onchange="entidad.asignar(this.checked, '${this.funcionalidadactual}', '${a.id_accion}');"></td>
				</tr>`;
		}

		contenedor.innerHTML = `
			<label id='label_asignacion_funcionalidad' class='text_asignacion_funcionalidad'></label>
			<select id='asignacion_funcionalidad' onchange='entidad.cambiarfuncionalidad(this.value);'>${opciones}</select>
			<table id='tabla_asignacion'>
				<thead><tr>
					<th class='id_accion'></th>
					<th class='nombre_accion'></th>
					<th class='text_asignada'></th>
				</tr></thead>
				<tbody>${filas}</tbody>
			</table>
		`;

		setLang();
	}

	/**
	 * cambia la funcionalidad cuyas acciones se muestran en la tabla de asignacion
	 * @param {string} id_funcionalidad identificador de la funcionalidad elegida
	 */
	cambiarfuncionalidad(id_funcionalidad){
		this.funcionalidadactual = String(id_funcionalidad);
		this.crearTablaAsignacion();
	}

	/**
	 * asigna (ADD) o quita (DELETE) una accion a una funcionalidad al marcar o desmarcar su casilla.
	 * Si el back devuelve un error se muestra en el modal y la tabla vuelve a su estado real.
	 * @param {bool} marcar true para asignar, false para quitar
	 * @param {string} id_funcionalidad identificador de la funcionalidad
	 * @param {string} id_accion identificador de la accion
	 */
	async asignar(marcar, id_funcionalidad, id_accion){

		document.getElementById('contenedor_IU_form').innerHTML = this.form_relacion_creation(id_funcionalidad, id_accion);

		let accion = marcar ? 'ADD' : 'DELETE';
		if ((marcar) && (this.ADD_submit_funcionalidad_accion() !== true)){
			document.getElementById('contenedor_IU_form').innerHTML = this.manual_form_creation();
			this.crearTablaAsignacion();
			return;
		}

		let respuesta = await this.access_functions.peticionBackGeneral('form_iu', this.nombreentidad, accion);
		if (!respuesta['ok']){
			this.dom.abrirModalError(respuesta['code']);
		}

		// se vuelve a leer del back para que la tabla refleje el estado real
		document.getElementById('contenedor_IU_form').innerHTML = this.manual_form_creation();
		await this.SEARCH();
	}

	/**********************************************************************************************
		createForm
	***********************************************************************************************/

	/**
	 * prepara y muestra el formulario de alta (ADD) de una asignacion
	 */
	createForm_ADD(){
		// poner titulo al formulario
		this.dom.assign_property_value('class_contenido_titulo_form','class','text_contenido_titulo_form_funcionalidad_accion_ADD');
		// limpiar y poner visible el formulario
		document.getElementById('contenedor_IU_form').innerHTML = this.manual_form_creation();
		this.dom.show_element('Div_IU_form');

		// poner onsubmit y action
		this.dom.assign_property_value('form_iu','onsubmit','return entidad.dom.validarsubmit(entidad.ADD_submit_'+this.nombreentidad+'())');
		this.dom.assign_property_value('form_iu', 'action', 'javascript:entidad.ADD();');

		// cargar los valores posibles de cada clave foranea
		this.cargarselects(true);

		// poner las validaciones
		this.dom.colocarvalidaciones('form_iu','ADD');

		// colocar boton de submit
		this.dom.colocarboton('ADD');

		setLang();
	}

	/**
	 * prepara y muestra el formulario de busqueda (SEARCH): la funcionalidad elegida pasa a ser
	 * la de la tabla de asignacion y la accion elegida filtra sus filas
	 */
	createForm_SEARCH(){
		// poner titulo al formulario
		this.dom.assign_property_value('class_contenido_titulo_form','class','text_contenido_titulo_form_funcionalidad_accion_SEARCH');
		// limpiar y poner visible el formulario
		document.getElementById('contenedor_IU_form').innerHTML = this.manual_form_creation();
		this.dom.show_element('Div_IU_form');

		// poner onsubmit y action
		this.dom.assign_property_value('form_iu','onsubmit','return entidad.dom.validarsubmit(entidad.SEARCH_submit_'+this.nombreentidad+'())');
		this.dom.assign_property_value('form_iu', 'action', 'javascript:entidad.SEARCH();');

		// cargar los valores posibles de cada clave foranea (opcion vacia = sin filtrar)
		this.cargarselects(true);

		// poner las validaciones
		this.dom.colocarvalidaciones('form_iu','SEARCH');

		// colocar boton de submit
		this.dom.colocarboton('SEARCH');

		setLang();
	}

	/**********************************************************************************************
		validaciones de campo ADD
		@returns {string} codigo de error del campo (campo_validacion_KO) o
		@returns {bool} true si el valor del campo es correcto
	***********************************************************************************************/

	/**
	 * valida id_funcionalidad en ADD: obligatorio, hasta 11 digitos
	 * @returns {string|bool} codigo de error o true
	 */
	ADD_id_funcionalidad_validation(){
		if (!(this.validations.min_size('id_funcionalidad',1))){
			this.dom.mostrar_error_campo('id_funcionalidad','id_funcionalidad_min_size_KO');
			return "id_funcionalidad_min_size_KO";
		}
		if (!(this.validations.max_size('id_funcionalidad',11))){
			this.dom.mostrar_error_campo('id_funcionalidad','id_funcionalidad_max_size_KO');
			return "id_funcionalidad_max_size_KO";
		}
		if (!(this.validations.format('id_funcionalidad','^[0-9]+$'))){
			this.dom.mostrar_error_campo('id_funcionalidad','id_funcionalidad_format_KO');
			return "id_funcionalidad_format_KO";
		}
		this.dom.mostrar_exito_campo('id_funcionalidad');
		return true;
	}

	/**
	 * valida id_accion en ADD: obligatorio, hasta 11 digitos
	 * @returns {string|bool} codigo de error o true
	 */
	ADD_id_accion_validation(){
		if (!(this.validations.min_size('id_accion',1))){
			this.dom.mostrar_error_campo('id_accion','id_accion_min_size_KO');
			return "id_accion_min_size_KO";
		}
		if (!(this.validations.max_size('id_accion',11))){
			this.dom.mostrar_error_campo('id_accion','id_accion_max_size_KO');
			return "id_accion_max_size_KO";
		}
		if (!(this.validations.format('id_accion','^[0-9]+$'))){
			this.dom.mostrar_error_campo('id_accion','id_accion_format_KO');
			return "id_accion_format_KO";
		}
		this.dom.mostrar_exito_campo('id_accion');
		return true;
	}

	/**
	 * comprueba todos los campos del formulario de ADD antes de enviarlo al back
	 * @returns {bool|object} true si todos los campos son correctos o el objeto con el resultado de cada campo
	 */
	ADD_submit_funcionalidad_accion(){

		var set_result = {};
		set_result.id_funcionalidad = this.ADD_id_funcionalidad_validation();
		set_result.id_accion = this.ADD_id_accion_validation();

		let result = Boolean(
					(set_result.id_funcionalidad === true) &
					(set_result.id_accion === true)
					);

		if ((typeof result === 'boolean') && (result == true)){
			return result;
		}
		else{
			return set_result;
		}
	}

	/**********************************************************************************************
		validaciones de campo SEARCH (se permite vacio)
	***********************************************************************************************/

	/**
	 * valida id_funcionalidad en SEARCH: puede ir vacio, hasta 11 digitos
	 * @returns {string|bool} codigo de error o true
	 */
	SEARCH_id_funcionalidad_validation(){
		if (!(this.validations.max_size('id_funcionalidad',11))){
			this.dom.mostrar_error_campo('id_funcionalidad','id_funcionalidad_max_size_KO');
			return "id_funcionalidad_max_size_KO";
		}
		if (!(this.validations.format('id_funcionalidad','^[0-9]*$'))){
			this.dom.mostrar_error_campo('id_funcionalidad','id_funcionalidad_format_KO');
			return "id_funcionalidad_format_KO";
		}
		this.dom.mostrar_exito_campo('id_funcionalidad');
		return true;
	}

	/**
	 * valida id_accion en SEARCH: puede ir vacio, hasta 11 digitos
	 * @returns {string|bool} codigo de error o true
	 */
	SEARCH_id_accion_validation(){
		if (!(this.validations.max_size('id_accion',11))){
			this.dom.mostrar_error_campo('id_accion','id_accion_max_size_KO');
			return "id_accion_max_size_KO";
		}
		if (!(this.validations.format('id_accion','^[0-9]*$'))){
			this.dom.mostrar_error_campo('id_accion','id_accion_format_KO');
			return "id_accion_format_KO";
		}
		this.dom.mostrar_exito_campo('id_accion');
		return true;
	}

	/**
	 * comprueba todos los campos del formulario de SEARCH antes de enviarlo al back
	 * @returns {bool|object} true si todos los campos son correctos o el objeto con el resultado de cada campo
	 */
	SEARCH_submit_funcionalidad_accion(){

		var set_result = {};
		set_result.id_funcionalidad = this.SEARCH_id_funcionalidad_validation();
		set_result.id_accion = this.SEARCH_id_accion_validation();

		let result = Boolean(
					(set_result.id_funcionalidad === true) &
					(set_result.id_accion === true)
					);

		if ((typeof result === 'boolean') && (result == true)){
			return result;
		}
		else{
			return set_result;
		}
	}

}
