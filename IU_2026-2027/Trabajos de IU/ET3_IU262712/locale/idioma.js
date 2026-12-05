/**
 * Clase de gestion de idiomas.
 *
 * Guarda el idioma elegido en una cookie y coloca en la pagina los textos del idioma: cada
 * elemento cuya class sea una clave de textos_ES / textos_EN (app/Textos_ES.js, app/Textos_EN.js)
 * recibe su traduccion. Como desde JS no se pueden escribir ficheros, los codigos de error que
 * no tienen traduccion (por ejemplo los de una entidad nueva) se muestran como codigo-ES o codigo-EN.
 *
 * Se crea un unico objeto (idioma) al cargar el fichero. Las funciones globales setLang,
 * cambiarLang, setCookie y getCookie llaman a ese objeto, para que el resto del codigo
 * (y los onclick de las banderas de index.html) siga usandolas como hasta ahora.
 */
class Idioma{

	/**
	 * Crea el objeto. No necesita parametros.
	 */
	constructor(){

	}

	/**
	 * Aplica un idioma a la pagina.
	 * Si no se indica idioma usa el de la cookie y, si no hay, ES. Guarda la cookie del idioma,
	 * deja en window.traduccion los textos del idioma y recorre los elementos de la pagina
	 * buscando una class que exista en las traducciones para colocar su texto. Los codigos de
	 * error sin traduccion (class codigo_error) se muestran como codigo-ES o codigo-EN.
	 *
	 * @param {string} lang idioma con dos letras (ES, EN); '' para usar el guardado
	 * @returns {void}
	 */
	setLang(lang=''){

	    if (lang=='') {
	        let cookie = this.getCookie('lang');
	        if ((cookie != null) && (cookie != '')) {
	          lang = cookie;
	        } else {    
	            lang= 'ES';
	        }

	    }

	    this.setCookie('lang', lang, 1);

	    var traduccion;


	    switch(lang) {
	        case 'ES' : 
	            window.traduccion = textos_ES;
	            traduccion=textos_ES;
	        break;
	        case 'EN' :
	            window.traduccion = textos_EN;
	           traduccion=textos_EN;
	        break;
	        default:
	            window.traduccion = textos_ES;
	            traduccion=textos_ES;
	        break;
	    }


	   //**Se recorre el array de traducciones buscando coincidencias una por una*/
	   for(var clave in traduccion) {

	 		var elementos = document.getElementsByClassName(clave);
	        var etiquetas =document.getElementsByTagName('label');
	        var inputs = document.getElementsByTagName('input');
	        var imgs = document.getElementsByTagName('img');
	        var options = document.getElementsByTagName('option');

	        // dentro de una clase el codigo es estricto: se recorren solo los elementos (no length ni item)
	        for (var e = 0; e < elementos.length; e++) {
	            elementos[e].innerHTML = traduccion[clave];
	        }

	        for (var i = 0; i < etiquetas.length; i++) {
	            if (etiquetas[i].htmlFor == clave) {
	                etiquetas[i].innerHTML = traduccion[clave];
	            }
	        }

	        for (var i = 0; i < inputs.length; i++) {
	            var list = inputs[i].classList;
	            for (var j = 0; j < list.length; j++) {
	                if (list[j] == clave) {
	                    inputs[i].placeholder = traduccion[clave];
	                    inputs[i].title = traduccion[clave];
	                }            
	            }
	        }

	        for (var i = 0; i < imgs.length; i++) {
	            var list = imgs[i].classList;
	            for (var j = 0; j < list.length; j++) {
	                 if (list[j] == clave) {
	                    imgs[i].alt = traduccion[clave]; // texto alternativo si no se ve la imagen
	                    imgs[i].title = traduccion[clave]; // texto superpuesto a la imagen al pasar sobre ella
	                }
	            } 
	        } 

	        for (var i = 0; i < options.length; i++) { 
	            if (options[i].className == clave) {
	                options[i].label = traduccion[clave];
	            }
	        }
		}

	    //**Codigos de error sin traduccion (por ejemplo los de una entidad nueva): se muestra el
	    // codigo de error seguido del idioma (-ES, -EN). Son los elementos con la class codigo_error,
	    // cuya primera class es el codigo de error*/
	    var errores = document.getElementsByClassName('codigo_error');
	    for (var i = 0; i < errores.length; i++) {
	        var codigo = errores[i].classList[0];
	        if (traduccion[codigo] === undefined) {
	            errores[i].innerHTML = codigo+'-'+lang;
	        }
	    }
	}

	/**
	 * Cambia el idioma guardado en la cookie y recarga la pagina.
	 *
	 * @param {string} lang idioma con dos letras (ES, EN)
	 * @returns {void}
	 */
	cambiarLang(lang) {

	    this.setCookie('lang',lang,5);
	    window.location.reload(true);

	}

	/**
	 * Guarda una cookie.
	 *
	 * @param {string} name nombre de la cookie
	 * @param {string} value valor de la cookie
	 * @param {number} days dias hasta que caduca
	 * @returns {void}
	 */
	setCookie(name, value, days) {

	    var expires = "";

	    if (days) {
	        var date = new Date();
	        date.setTime(date.getTime() + (days*24*60*60*1000));
	        expires = "; expires=" + date.toUTCString();
	    }

	    document.cookie = name + "=" + (value || "")  + expires + "; path=/";
	    document.cookie += "; Secure; SameSite=none; path=/";
	}

	/**
	 * Lee una cookie.
	 *
	 * @param {string} name nombre de la cookie
	 * @returns {string|null} valor de la cookie o null si no existe
	 */
	getCookie(name) {

	    var nameEQ = name + "=";
	    var ca = document.cookie.split(';');

	    for(var i=0;i < ca.length;i++) {
	        var c = ca[i];
	        while (c.charAt(0)==' ') c = c.substring(1,c.length);
	        if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length,c.length);
	    }

	    return null;

	}

}

/** Objeto de gestion de idiomas de la aplicacion. @type {Idioma} */
var idioma = new Idioma();

/**
 * Aplica un idioma a la pagina (llama a idioma.setLang).
 *
 * @param {string} lang idioma con dos letras (ES, EN); '' para usar el guardado
 * @returns {void}
 */
function setLang(lang=''){
	idioma.setLang(lang);
}

/**
 * Cambia el idioma guardado y recarga la pagina (llama a idioma.cambiarLang).
 *
 * @param {string} lang idioma con dos letras (ES, EN)
 * @returns {void}
 */
function cambiarLang(lang){
	idioma.cambiarLang(lang);
}

/**
 * Guarda una cookie (llama a idioma.setCookie).
 *
 * @param {string} name nombre de la cookie
 * @param {string} value valor de la cookie
 * @param {number} days dias hasta que caduca
 * @returns {void}
 */
function setCookie(name, value, days){
	idioma.setCookie(name, value, days);
}

/**
 * Lee una cookie (llama a idioma.getCookie).
 *
 * @param {string} name nombre de la cookie
 * @returns {string|null} valor de la cookie o null si no existe
 */
function getCookie(name){
	return idioma.getCookie(name);
}
