/**
 * estructura de la entidad rolaccionfuncionalidad (formato de entidad_estructura.js de la ET3)
 * generada a partir de las validaciones y formularios de la ET2 con las correcciones de la ET2 aplicadas
 */
const estructura_rolaccionfuncionalidad = {
	entity: 'rolaccionfuncionalidad',
	attributes: {
		id_funcionalidad: {
			html: {
				tag: 'select',
				options: [],
				multiple: false
			},
			db: {
				type: 'int',
				is_pk: true,
				is_null: {
					SEARCH: true
				}
			},
			rules: {
				validations: {
					ADD: {
						min_size: [1, 'id_funcionalidad_min_size_KO'],
						max_size: [11, 'id_funcionalidad_max_size_KO'],
						exp_reg: [
							'^[0-9]+$',
							'id_funcionalidad_format_KO'
						]
					},
					SEARCH: {
						max_size: [11, 'id_funcionalidad_max_size_KO'],
						exp_reg: [
							'^[0-9]*$',
							'id_funcionalidad_format_KO'
						]
					}
				}
			}
		},
		id_accion: {
			html: {
				tag: 'select',
				options: [],
				multiple: false
			},
			db: {
				type: 'int',
				is_pk: true,
				is_null: {
					SEARCH: true
				}
			},
			rules: {
				validations: {
					ADD: {
						min_size: [1, 'id_accion_min_size_KO'],
						max_size: [11, 'id_accion_max_size_KO'],
						exp_reg: [
							'^[0-9]+$',
							'id_accion_format_KO'
						]
					},
					SEARCH: {
						max_size: [11, 'id_accion_max_size_KO'],
						exp_reg: [
							'^[0-9]*$',
							'id_accion_format_KO'
						]
					}
				}
			}
		},
		id_rol: {
			html: {
				tag: 'select',
				options: [],
				multiple: false
			},
			db: {
				type: 'int',
				is_pk: true,
				is_null: {
					SEARCH: true
				}
			},
			rules: {
				validations: {
					ADD: {
						min_size: [1, 'id_rol_min_size_KO'],
						max_size: [11, 'id_rol_max_size_KO'],
						exp_reg: [
							'^[0-9]+$',
							'id_rol_format_KO'
						]
					},
					SEARCH: {
						max_size: [11, 'id_rol_max_size_KO'],
						exp_reg: [
							'^[0-9]*$',
							'id_rol_format_KO'
						]
					}
				}
			}
		}
	}
};
