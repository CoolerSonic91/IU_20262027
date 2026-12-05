/**
 * estructura de la entidad persona (formato de entidad_estructura.js de la ET3)
 * generada a partir de las validaciones y formularios de la ET2 con las correcciones de la ET2 aplicadas
 */
const estructura_persona = {
	entity: 'persona',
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
		nombre_persona: {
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
						min_size: [2, 'nombre_persona_min_size_KO'],
						max_size: [45, 'nombre_persona_max_size_KO'],
						exp_reg: [
							'^[a-zA-Z\\u00e1\\u00e9\\u00ed\\u00f3\\u00fa\\u00c1\\u00c9\\u00cd\\u00d3\\u00da\\u00fc\\u00dc\\u00f1\\u00d1. -]+$',
							'nombre_persona_format_KO'
						]
					},
					EDIT: {
						min_size: [2, 'nombre_persona_min_size_KO'],
						max_size: [45, 'nombre_persona_max_size_KO'],
						exp_reg: [
							'^[a-zA-Z\\u00e1\\u00e9\\u00ed\\u00f3\\u00fa\\u00c1\\u00c9\\u00cd\\u00d3\\u00da\\u00fc\\u00dc\\u00f1\\u00d1. -]+$',
							'nombre_persona_format_KO'
						]
					},
					SEARCH: {
						max_size: [45, 'nombre_persona_max_size_KO'],
						exp_reg: [
							'^[a-zA-Z\\u00e1\\u00e9\\u00ed\\u00f3\\u00fa\\u00c1\\u00c9\\u00cd\\u00d3\\u00da\\u00fc\\u00dc\\u00f1\\u00d1. -]*$',
							'nombre_persona_format_KO'
						]
					}
				}
			}
		},
		apellidos_persona: {
			html: {
				tag: 'textarea',
				rows: 2,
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
						min_size: [3, 'apellidos_persona_min_size_KO'],
						max_size: [100, 'apellidos_persona_max_size_KO'],
						exp_reg: [
							'^[a-zA-Z\\u00e1\\u00e9\\u00ed\\u00f3\\u00fa\\u00c1\\u00c9\\u00cd\\u00d3\\u00da\\u00fc\\u00dc\\u00f1\\u00d1. -]+$',
							'apellidos_persona_format_KO'
						]
					},
					EDIT: {
						min_size: [3, 'apellidos_persona_min_size_KO'],
						max_size: [100, 'apellidos_persona_max_size_KO'],
						exp_reg: [
							'^[a-zA-Z\\u00e1\\u00e9\\u00ed\\u00f3\\u00fa\\u00c1\\u00c9\\u00cd\\u00d3\\u00da\\u00fc\\u00dc\\u00f1\\u00d1. -]+$',
							'apellidos_persona_format_KO'
						]
					},
					SEARCH: {
						max_size: [100, 'apellidos_persona_max_size_KO'],
						exp_reg: [
							'^[a-zA-Z\\u00e1\\u00e9\\u00ed\\u00f3\\u00fa\\u00c1\\u00c9\\u00cd\\u00d3\\u00da\\u00fc\\u00dc\\u00f1\\u00d1. -]*$',
							'apellidos_persona_format_KO'
						]
					}
				}
			}
		},
		fechaNacimiento_persona: {
			html: {
				tag: 'input',
				type: 'date'
			},
			db: {
				type: 'date',
				is_null: {
					SEARCH: true
				}
			},
			rules: {
				validations: {
					ADD: {
						min_size: [10, 'fechaNacimiento_persona_min_size_KO'],
						max_size: [10, 'fechaNacimiento_persona_max_size_KO'],
						exp_reg: [
							'^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
							'fechaNacimiento_persona_format_KO'
						],
						personalized: [true, 'fechaNacimiento_persona_fecha_anterior_actual_KO']
					},
					EDIT: {
						min_size: [10, 'fechaNacimiento_persona_min_size_KO'],
						max_size: [10, 'fechaNacimiento_persona_max_size_KO'],
						exp_reg: [
							'^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
							'fechaNacimiento_persona_format_KO'
						],
						personalized: [true, 'fechaNacimiento_persona_fecha_anterior_actual_KO']
					},
					SEARCH: {
						max_size: [10, 'fechaNacimiento_persona_max_size_KO'],
						exp_reg: [
							'^[0-9-]*$',
							'fechaNacimiento_persona_format_KO'
						],
						personalized: [true, 'fechaNacimiento_persona_fecha_valida_KO']
					}
				}
			}
		},
		direccion_persona: {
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
						min_size: [10, 'direccion_persona_min_size_KO'],
						max_size: [200, 'direccion_persona_max_size_KO'],
						exp_reg: [
							'^[a-zA-Z0-9\\u00e1\\u00e9\\u00ed\\u00f3\\u00fa\\u00c1\\u00c9\\u00cd\\u00d3\\u00da\\u00fc\\u00dc\\u00f1\\u00d1.;/ -]+$',
							'direccion_persona_format_KO'
						]
					},
					EDIT: {
						min_size: [10, 'direccion_persona_min_size_KO'],
						max_size: [200, 'direccion_persona_max_size_KO'],
						exp_reg: [
							'^[a-zA-Z0-9\\u00e1\\u00e9\\u00ed\\u00f3\\u00fa\\u00c1\\u00c9\\u00cd\\u00d3\\u00da\\u00fc\\u00dc\\u00f1\\u00d1.;/ -]+$',
							'direccion_persona_format_KO'
						]
					},
					SEARCH: {
						max_size: [200, 'direccion_persona_max_size_KO'],
						exp_reg: [
							'^[a-zA-Z0-9\\u00e1\\u00e9\\u00ed\\u00f3\\u00fa\\u00c1\\u00c9\\u00cd\\u00d3\\u00da\\u00fc\\u00dc\\u00f1\\u00d1.;/ -]*$',
							'direccion_persona_format_KO'
						]
					}
				}
			}
		},
		telefono_persona: {
			html: {
				tag: 'input',
				type: 'text',
				component_visible_size: 9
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
						min_size: [9, 'telefono_persona_min_size_KO'],
						max_size: [9, 'telefono_persona_max_size_KO'],
						exp_reg: [
							'^[0-9]+$',
							'telefono_persona_format_KO'
						],
						personalized: [true, 'telefono_persona_prefijo_KO']
					},
					EDIT: {
						min_size: [9, 'telefono_persona_min_size_KO'],
						max_size: [9, 'telefono_persona_max_size_KO'],
						exp_reg: [
							'^[0-9]+$',
							'telefono_persona_format_KO'
						],
						personalized: [true, 'telefono_persona_prefijo_KO']
					},
					SEARCH: {
						max_size: [9, 'telefono_persona_max_size_KO'],
						exp_reg: [
							'^[0-9]*$',
							'telefono_persona_format_KO'
						]
					}
				}
			}
		},
		email_persona: {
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
						min_size: [6, 'email_persona_min_size_KO'],
						max_size: [45, 'email_persona_max_size_KO'],
						exp_reg: [
							'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$',
							'email_persona_format_KO'
						]
					},
					EDIT: {
						min_size: [6, 'email_persona_min_size_KO'],
						max_size: [45, 'email_persona_max_size_KO'],
						exp_reg: [
							'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$',
							'email_persona_format_KO'
						]
					},
					SEARCH: {
						max_size: [45, 'email_persona_max_size_KO'],
						exp_reg: [
							'^[a-zA-Z0-9._%+@-]*$',
							'email_persona_format_KO'
						]
					}
				}
			}
		},
		foto_persona: {
			html: {
				tag: 'input',
				type: 'text',
				component_visible_size: 15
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
					SEARCH: {
						max_size: [15, 'foto_persona_max_size_KO'],
						exp_reg: [
							'^[a-zA-Z.]*$',
							'foto_persona_format_KO'
						]
					}
				}
			}
		},
		nuevo_foto_persona: {
			html: {
				tag: 'input',
				type: 'file'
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
						exist_file: [true, 'nuevo_foto_persona_exist_file_KO'],
						type_file: [
							{
								max_size_file: 2097152
							},
							{
								type_file: 'image/jpeg'
							},
							{
								format_name_file: '^[a-zA-Z.]+$'
							},
							'nuevo_foto_persona_type_file_KO'
						],
						max_size_file: [
							{
								max_size_file: 2097152
							},
							{
								type_file: 'image/jpeg'
							},
							{
								format_name_file: '^[a-zA-Z.]+$'
							},
							'nuevo_foto_persona_max_size_file_KO'
						],
						format_name_file: [
							{
								max_size_file: 2097152
							},
							{
								type_file: 'image/jpeg'
							},
							{
								format_name_file: '^[a-zA-Z.]+$'
							},
							'nuevo_foto_persona_format_name_file_KO'
						],
						// longitud del nombre (3 a 15) y extension .jpg/.jpeg: specialized_test_nuevo_foto_persona de la clase
						personalized: [true, 'nuevo_foto_persona_format_name_file_KO']
					},
					// en EDIT la foto es opcional: solo se comprueba si se sube una nueva
					EDIT: {
						type_file: [
							{
								max_size_file: 2097152
							},
							{
								type_file: 'image/jpeg'
							},
							{
								format_name_file: '^[a-zA-Z.]+$'
							},
							'nuevo_foto_persona_type_file_KO'
						],
						max_size_file: [
							{
								max_size_file: 2097152
							},
							{
								type_file: 'image/jpeg'
							},
							{
								format_name_file: '^[a-zA-Z.]+$'
							},
							'nuevo_foto_persona_max_size_file_KO'
						],
						format_name_file: [
							{
								max_size_file: 2097152
							},
							{
								type_file: 'image/jpeg'
							},
							{
								format_name_file: '^[a-zA-Z.]+$'
							},
							'nuevo_foto_persona_format_name_file_KO'
						],
						// longitud del nombre (3 a 15) y extension .jpg/.jpeg: specialized_test_nuevo_foto_persona de la clase
						personalized: [true, 'nuevo_foto_persona_format_name_file_KO']
					}
				}
			}
		}
	}
};
