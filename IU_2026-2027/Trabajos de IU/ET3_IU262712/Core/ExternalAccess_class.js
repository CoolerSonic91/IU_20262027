/**
 * Acceso al back: envia las peticiones de las entidades y devuelve su respuesta.
 */
class ExternalAccess{

	/**
	 * Crea el objeto. No necesita parametros.
	 */
	constructor(){

	}

    /**
     * Envia una peticion POST al back con los datos de un formulario y los datos extra indicados.
     *
     * @param {string} formulario id del formulario cuyos datos se envian, o '' para no enviar ninguno
     * @param {string} controlador entidad del back (persona, usuario, rol...)
     * @param {string} action accion del back (ADD, EDIT, DELETE, SEARCH)
     * @param {Object|null} datosextra pares atributo: valor que se anaden a la peticion
     * @returns {Promise<Object>} respuesta del back: {ok, code, resource}
     */
    peticionBackGeneral(formulario, controlador, action, datosextra=null){

        var datos;
        
        if (formulario === ''){
            datos = new FormData();
        }
        else{
            var formulario = document.getElementById(formulario);
            datos = new FormData(formulario);
        }
    
        datos.append('controlador', controlador);
        datos.append('action', action);
    
        if (datosextra==null){}
        else{
            for(var clave in datosextra){
                datos.append(clave, datosextra[clave]);
            }
        }
        
        return new Promise(function(resolve) { 
            $.ajax({
                type :"POST",
                url : "http://193.147.87.202/ET2/index.php",
                data : datos,
                processData : false,
                contentType : false,
            })
            .done(res => {
                resolve(res);
            })
            .fail(res => {
                alert('error : '+res.status);
            })
    
        });
    
    }


}