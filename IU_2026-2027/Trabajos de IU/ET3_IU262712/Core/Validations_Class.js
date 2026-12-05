/**
 * Validaciones generales de los campos de formulario. Cada metodo comprueba un valor del
 * elemento con el id indicado y devuelve true si cumple la condicion.
 */
class Validations{

	/**
	 * Crea el objeto. No necesita parametros.
	 */
	constructor(){
		
	}
	
	/**
	 * Comprueba que el valor de un input de texto, numero o email tenga al menos minsize caracteres.
	 *
	 * @param {string} id id del elemento del formulario
	 * @param {number} minsize tamano minimo
	 * @returns {boolean|undefined} true si cumple, false si no; undefined si el elemento no es de esos tipos
	 */
	min_size(id, minsize){
		let elemento = document.getElementById(id);
		switch (elemento.tagName){
			case 'INPUT':
				switch (elemento.type){
					case 'number':
					case 'email':
					case 'text':
						let valorelemento = elemento.value;
						if (valorelemento.length<minsize){
							return false;
						}
						else{
							return true;
						}
						break;
					case 'file':
						break;
					default:
						break;
				
				}
				break;
			case 'SELECT':
				break;
			default:
				break;
		}

	}

	/**
	 * Comprueba que el valor de un input de texto, numero o email no supere maxsize caracteres.
	 *
	 * @param {string} id id del elemento del formulario
	 * @param {number} maxsize tamano maximo
	 * @returns {boolean|undefined} true si cumple, false si no; undefined si el elemento no es de esos tipos
	 */
	max_size(id, maxsize){
		let elemento = document.getElementById(id);
		switch (elemento.tagName){
			case 'INPUT':
				switch (elemento.type){
					case 'number':
					case 'email':
					case 'text':
						let valorelemento = elemento.value;
						if (valorelemento.length>maxsize){
							return false;
						}
						else{
							return true;
						}
						break;
					case 'file':
						break;
					default:
						break;
				
				}
				break;
			case 'SELECT':
				break;
			default:
				break;
		}

	}

	/**
	 * Comprueba que el valor del elemento cumpla una expresion regular.
	 *
	 * @param {string} id id del elemento del formulario
	 * @param {string} exprreg expresion regular
	 * @returns {boolean} true si el valor cumple la expresion regular
	 */
	format(id, exprreg){
		let expresionregular = new RegExp(exprreg);
		let valor = document.getElementById(id).value;
		return expresionregular.test(valor);
	}

	/**
	 * Comprueba que se haya elegido un fichero en un input file.
	 *
	 * @param {string} id id del input file
	 * @returns {boolean} true si hay un fichero elegido
	 */
	exist_file(id){
		let objfile = document.getElementById(id);
		if (objfile.files.length == 0){
			return false;
		}
		return true;
	}
	/**
	 * Comprueba que el fichero elegido no supere un tamano en bytes.
	 *
	 * @param {string} id id del input file
	 * @param {number} maxsize tamano maximo en bytes
	 * @returns {boolean} true si el fichero no supera el tamano
	 */
	max_size_file(id, maxsize){
		let objfile = document.getElementById(id);
		if (objfile.files[0].size>maxsize){
			return false;
		}
		return true;
	}

	/**
	 * Comprueba que el tipo MIME del fichero elegido este entre los permitidos.
	 *
	 * @param {string} id id del input file
	 * @param {string[]} array_tipos tipos MIME permitidos (por ejemplo 'image/jpeg')
	 * @returns {boolean} true si el tipo esta permitido
	 */
	type_file(id, array_tipos){
		let objfile = document.getElementById(id);
		if (!(array_tipos.includes(objfile.files[0].type))){
			return false;
		}
		return true;
	}

	/**
	 * Comprueba que el nombre del fichero elegido cumpla una expresion regular.
	 *
	 * @param {string} id id del input file
	 * @param {string} exprreg expresion regular
	 * @returns {boolean} true si el nombre cumple la expresion regular
	 */
	format_name_file(id, exprreg){
		let objfile = document.getElementById(id);
		let expresionregular = new RegExp(exprreg);
		let valor = objfile.files[0].name;
		return expresionregular.test(valor);
	}

}