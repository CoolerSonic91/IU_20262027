/**
 * estructura de la entidad rol (formato de entidad_estructura.js de la ET3)
 * generada a partir de las validaciones y formularios de la ET2 con las correcciones de la ET2 aplicadas
 */
const estructura_rol = {
	entity: 'rol',
	attributes: {
		id_rol: {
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
						min_size: [1, 'id_rol_min_size_KO'],
						max_size: [11, 'id_rol_max_size_KO'],
						exp_reg: [
							'^[0-9]+$',
							'id_rol_format_KO'
						]
					},
					EDIT: {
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
		},
		rol_name: {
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
						min_size: [5, 'rol_name_min_size_KO'],
						max_size: [48, 'rol_name_max_size_KO'],
						exp_reg: [
							'^[a-zA-Z]+$',
							'rol_name_format_KO'
						]
					},
					EDIT: {
						min_size: [5, 'rol_name_min_size_KO'],
						max_size: [48, 'rol_name_max_size_KO'],
						exp_reg: [
							'^[a-zA-Z]+$',
							'rol_name_format_KO'
						]
					},
					SEARCH: {
						max_size: [48, 'rol_name_max_size_KO'],
						exp_reg: [
							'^[a-zA-Z]*$',
							'rol_name_format_KO'
						]
					}
				}
			}
		},
		rol_description: {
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
						min_size: [5, 'rol_description_min_size_KO'],
						max_size: [200, 'rol_description_max_size_KO'],
						exp_reg: [
							'^[a-zA-Z\\u00f1\\u00d1 .,;:\\u00bf?\\u00a1!()-]+$',
							'rol_description_format_KO'
						]
					},
					EDIT: {
						min_size: [5, 'rol_description_min_size_KO'],
						max_size: [200, 'rol_description_max_size_KO'],
						exp_reg: [
							'^[a-zA-Z\\u00f1\\u00d1 .,;:\\u00bf?\\u00a1!()-]+$',
							'rol_description_format_KO'
						]
					},
					SEARCH: {
						max_size: [200, 'rol_description_max_size_KO'],
						exp_reg: [
							'^[a-zA-Z\\u00f1\\u00d1 .,;:\\u00bf?\\u00a1!()-]*$',
							'rol_description_format_KO'
						]
					}
				}
			}
		}
	}
};
