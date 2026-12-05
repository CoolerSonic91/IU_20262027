/**
 * estructura de la entidad usuario (formato de entidad_estructura.js de la ET3)
 * generada a partir de las validaciones y formularios de la ET2 con las correcciones de la ET2 aplicadas
 */
const estructura_usuario = {
	entity: 'usuario',
	attributes: {
		dni: {
			html: {
				tag: 'select',
				options: [],
				multiple: false
			},
			db: {
				type: 'string',
				is_pk: true,
				is_null: {
					SEARCH: true
				}
			},
			rules: {
				validations: {
					ADD: {
						min_size: [9, 'dni_min_size_KO'],
						max_size: [9, 'dni_max_size_KO'],
						exp_reg: [
							'^[0-9]{8}[A-Z]$',
							'dni_format_KO'
						],
						personalized: [true, 'dni_letra_KO']
					},
					EDIT: {
						min_size: [9, 'dni_min_size_KO'],
						max_size: [9, 'dni_max_size_KO'],
						exp_reg: [
							'^[0-9]{8}[A-Z]$',
							'dni_format_KO'
						],
						personalized: [true, 'dni_letra_KO']
					},
					SEARCH: {
						max_size: [9, 'dni_max_size_KO'],
						exp_reg: [
							'^[0-9]*[A-Z]?$',
							'dni_format_KO'
						]
					}
				}
			}
		},
		usuario: {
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
						min_size: [5, 'usuario_min_size_KO'],
						max_size: [45, 'usuario_max_size_KO'],
						exp_reg: [
							'^[a-zA-Z]+$',
							'usuario_format_KO'
						]
					},
					EDIT: {
						min_size: [5, 'usuario_min_size_KO'],
						max_size: [45, 'usuario_max_size_KO'],
						exp_reg: [
							'^[a-zA-Z]+$',
							'usuario_format_KO'
						]
					},
					SEARCH: {
						max_size: [45, 'usuario_max_size_KO'],
						exp_reg: [
							'^[a-zA-Z]*$',
							'usuario_format_KO'
						]
					}
				}
			}
		},
		contrasena: {
			html: {
				tag: 'input',
				type: 'password',
				component_visible_size: 45
			},
			db: {
				type: 'string',
				is_null: {
					SEARCH: true,
					ADD: true,
					EDIT: true
				}
			},
			rules: {
				validations: {
					ADD: {
						min_size: [8, 'contrasena_min_size_KO'],
						max_size: [45, 'contrasena_max_size_KO'],
						exp_reg: [
							'^[a-zA-Z]+$',
							'contrasena_format_KO'
						]
					},
					EDIT: {
						min_size: [8, 'contrasena_min_size_KO'],
						max_size: [45, 'contrasena_max_size_KO'],
						exp_reg: [
							'^[a-zA-Z]+$',
							'contrasena_format_KO'
						]
					},
					SEARCH: {
						max_size: [45, 'contrasena_max_size_KO'],
						exp_reg: [
							'^[a-zA-Z]*$',
							'contrasena_format_KO'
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
		}
	}
};
