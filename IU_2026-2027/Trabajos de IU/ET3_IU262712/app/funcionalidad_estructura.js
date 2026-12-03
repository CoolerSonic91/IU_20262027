/**
 * estructura de la entidad funcionalidad (formato de entidad_estructura.js de la ET3)
 * generada a partir de las validaciones y formularios de la ET2 con las correcciones de la ET2 aplicadas
 */
const estructura_funcionalidad = {
	entity: 'funcionalidad',
	attributes: {
		id_funcionalidad: {
			html: {
				tag: 'input',
				type: 'text',
				component_visible_size: 11
			},
			db: {
				type: 'int',
				is_pk: true,
				is_autoincrement: true,
				is_null: {
					SEARCH: true,
					ADD: true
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
					EDIT: {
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
		nombre_funcionalidad: {
			html: {
				tag: 'input',
				type: 'text',
				component_visible_size: 45
			},
			db: {
				type: 'string',
				is_null: {
					SEARCH: true
				}
			},
			rules: {
				validations: {
					ADD: {
						min_size: [5, 'nombre_funcionalidad_min_size_KO'],
						max_size: [48, 'nombre_funcionalidad_max_size_KO'],
						exp_reg: [
							'^[a-zA-Z\\u00f1\\u00d1]+$',
							'nombre_funcionalidad_format_KO'
						]
					},
					EDIT: {
						min_size: [5, 'nombre_funcionalidad_min_size_KO'],
						max_size: [48, 'nombre_funcionalidad_max_size_KO'],
						exp_reg: [
							'^[a-zA-Z\\u00f1\\u00d1]+$',
							'nombre_funcionalidad_format_KO'
						]
					},
					SEARCH: {
						max_size: [48, 'nombre_funcionalidad_max_size_KO'],
						exp_reg: [
							'^[a-zA-Z\\u00f1\\u00d1]*$',
							'nombre_funcionalidad_format_KO'
						]
					}
				}
			}
		},
		descrip_funcionalidad: {
			html: {
				tag: 'textarea',
				rows: 4,
				columns: 50
			},
			db: {
				type: 'string',
				is_null: {
					SEARCH: true
				}
			},
			rules: {
				validations: {
					ADD: {
						min_size: [5, 'descrip_funcionalidad_min_size_KO'],
						max_size: [200, 'descrip_funcionalidad_max_size_KO'],
						exp_reg: [
							'^[a-zA-Z\\u00f1\\u00d1 .,;:\\u00bf?\\u00a1!()-]+$',
							'descrip_funcionalidad_format_KO'
						]
					},
					EDIT: {
						min_size: [5, 'descrip_funcionalidad_min_size_KO'],
						max_size: [200, 'descrip_funcionalidad_max_size_KO'],
						exp_reg: [
							'^[a-zA-Z\\u00f1\\u00d1 .,;:\\u00bf?\\u00a1!()-]+$',
							'descrip_funcionalidad_format_KO'
						]
					},
					SEARCH: {
						max_size: [200, 'descrip_funcionalidad_max_size_KO'],
						exp_reg: [
							'^[a-zA-Z\\u00f1\\u00d1 .,;:\\u00bf?\\u00a1!()-]*$',
							'descrip_funcionalidad_format_KO'
						]
					}
				}
			}
		}
	}
};
