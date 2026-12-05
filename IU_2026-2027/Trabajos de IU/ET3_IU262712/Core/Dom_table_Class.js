/**
 * Creacion de la tabla de datos de una entidad y de la seleccion de columnas a mostrar.
 * Es la primera clase de la cadena dom_table -> dom -> dom_form -> dom_fields.
 */
class dom_table {

	/**
	 * Crea el objeto. No necesita parametros.
	 */
	constructor(){

	}

	/**
	 * Recibe datos en un objeto con clave asociativa lo recorre para construir las columnas de la fila
	 * recibe un parametro tag para saber si utilizar un th o un td en el tr
	 * @param {Array} datosfila valores de las columnas de la fila
	 * @param {string} tag 'th' o 'td'
	 * @returns {HTMLElement} fila (tr) creada
	 */
	construyefila(datosfila, tag){

		var trelement = document.createElement('tr');
		
		for (var i=0;i<datosfila.length;i++){
			var colelement = document.createElement(tag);
			colelement.style.border = '1px solid black';
			colelement.innerText = datosfila[i];
			trelement.append(colelement);
		}

		return trelement;
	}

	/**
	 * Muestra en una tabla los resultados de los test.
	 *
	 * 
	 * @param {string} idcomponente id del elemento donde se coloca la tabla
	 * @param {Array<Object>} test_result resultados de las pruebas (objetos con clave asociativa)
	 * @param {Object|null} marked sin uso (pensado para cambiar el aspecto de una columna)
	 * @returns {void}
	 */

	showData(idcomponente, test_result, marked=null){
		
		switch_display_mode(idcomponente,'block','on');
		document.getElementById(idcomponente).innerHTML = '';

		var mitabla = document.createElement('table');
		mitabla.id = 'tablaresultadostest';

		document.getElementById(idcomponente).append(mitabla);
		
		var micabeceratabla = document.createElement('thead');
		//micabeceratabla.id = 'micabeceratabla';
		mitabla.append(micabeceratabla);
		
		var micuerpotabla = document.createElement('tbody');
		mitabla.append(micuerpotabla);
		
		/**
		 * Recibe datos en un objeto con clave asociativa lo recorre para construir las columnas de la fila
		 * recibe un parametro tag para saber si utilizar un th o un td en el tr
		 * @param {Object} datosfila datos de la fila (clave asociativa)
		 * @param {string} tag 'th' o 'td'
		 * @param {Object|null} marked sin uso
		 * @returns {HTMLElement} fila (tr) creada
		 */
		const filadatos = (datosfila,tag, marked) => {


			var trelement = document.createElement('tr');
			
			

			for (let clave in datosfila) {
				var colelement = document.createElement(tag);
				colelement.name = 'columna_'+clave;
				colelement.classList.add('tabla-'+tag+'-'+clave);
				if (tag == 'td'){
					colelement.innerHTML = datosfila[clave];
				}
				else{
					colelement.innerHTML = clave;
					colelement.classList.add(clave);
				}
				if (!(marked === null)){
					var marcados = Object.keys(marked);
					if (marcados.includes(clave)){
						if (marked[clave].value == datosfila[clave])
						{
							colelement.setAttribute('style',marked[clave].style);
						}
					}
				} 
				trelement.append(colelement); 
			};	

			return trelement;
			
		};

		const misdatos = (datos) => {
		
			// incluyo fila cabecera
			micabeceratabla.append(filadatos(datos[0], 'th', {}));
			
			// incluyo filas datos
			for (var i=0;i<datos.length;i++){
				micuerpotabla.append(filadatos(datos[i],'td', marked));
			}
			
		}

		misdatos(test_result);
		setLang();

	}


}



