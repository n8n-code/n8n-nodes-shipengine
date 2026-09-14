import type { INodeProperties } from 'n8n-workflow';

export const carriersDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Carriers"
					]
				}
			},
			"options": [
				{
					"name": "List Carriers",
					"value": "List Carriers",
					"action": "List Carriers",
					"description": "List all carriers that have been added to this account",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/carriers"
						}
					}
				},
				{
					"name": "Get Carrier By ID",
					"value": "Get Carrier By ID",
					"action": "Get Carrier By ID",
					"description": "Retrive carrier info by ID",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/carriers/{{$parameter[\"carrier_id\"]}}"
						}
					}
				},
				{
					"name": "Add Funds To Carrier",
					"value": "Add Funds To Carrier",
					"action": "Add Funds To Carrier",
					"description": "Add Funds To A Carrier",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v1/carriers/{{$parameter[\"carrier_id\"]}}/add_funds"
						}
					}
				},
				{
					"name": "Get Carrier Options",
					"value": "Get Carrier Options",
					"action": "Get Carrier Options",
					"description": "Get a list of the options available for the carrier",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/carriers/{{$parameter[\"carrier_id\"]}}/options"
						}
					}
				},
				{
					"name": "List Carrier Package Types",
					"value": "List Carrier Package Types",
					"action": "List Carrier Package Types",
					"description": "List the package types associated with the carrier",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/carriers/{{$parameter[\"carrier_id\"]}}/packages"
						}
					}
				},
				{
					"name": "List Carrier Services",
					"value": "List Carrier Services",
					"action": "List Carrier Services",
					"description": "List the services associated with the carrier ID",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/carriers/{{$parameter[\"carrier_id\"]}}/services"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v1/carriers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Carriers"
					],
					"operation": [
						"List Carriers"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "security_api_key",
			"type": "string",
			"default": "",
			"description": "To authenticate yourself to ShipEngine, you need to include an `API-Key` header in each API call. If you don't include a key when making an API request, or if you use an incorrect or expired key, then ShipEngine will respond with a `401 Unauthorized` error.\n\nLearn more about API keys in our [authentication guide](https://www.shipengine.com/docs/auth/).\n",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"API-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Carriers"
					],
					"operation": [
						"List Carriers"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/carriers/{carrier_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Carriers"
					],
					"operation": [
						"Get Carrier By ID"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "security_api_key",
			"type": "string",
			"default": "",
			"description": "To authenticate yourself to ShipEngine, you need to include an `API-Key` header in each API call. If you don't include a key when making an API request, or if you use an incorrect or expired key, then ShipEngine will respond with a `401 Unauthorized` error.\n\nLearn more about API keys in our [authentication guide](https://www.shipengine.com/docs/auth/).\n",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"API-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Carriers"
					],
					"operation": [
						"Get Carrier By ID"
					]
				}
			}
		},
		{
			"displayName": "PUT /v1/carriers/{carrier_id}/add_funds",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Carriers"
					],
					"operation": [
						"Add Funds To Carrier"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "security_api_key",
			"type": "string",
			"default": "",
			"description": "To authenticate yourself to ShipEngine, you need to include an `API-Key` header in each API call. If you don't include a key when making an API request, or if you use an incorrect or expired key, then ShipEngine will respond with a `401 Unauthorized` error.\n\nLearn more about API keys in our [authentication guide](https://www.shipengine.com/docs/auth/).\n",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"API-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Carriers"
					],
					"operation": [
						"Add Funds To Carrier"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/carriers/{carrier_id}/options",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Carriers"
					],
					"operation": [
						"Get Carrier Options"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "security_api_key",
			"type": "string",
			"default": "",
			"description": "To authenticate yourself to ShipEngine, you need to include an `API-Key` header in each API call. If you don't include a key when making an API request, or if you use an incorrect or expired key, then ShipEngine will respond with a `401 Unauthorized` error.\n\nLearn more about API keys in our [authentication guide](https://www.shipengine.com/docs/auth/).\n",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"API-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Carriers"
					],
					"operation": [
						"Get Carrier Options"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/carriers/{carrier_id}/packages",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Carriers"
					],
					"operation": [
						"List Carrier Package Types"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "security_api_key",
			"type": "string",
			"default": "",
			"description": "To authenticate yourself to ShipEngine, you need to include an `API-Key` header in each API call. If you don't include a key when making an API request, or if you use an incorrect or expired key, then ShipEngine will respond with a `401 Unauthorized` error.\n\nLearn more about API keys in our [authentication guide](https://www.shipengine.com/docs/auth/).\n",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"API-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Carriers"
					],
					"operation": [
						"List Carrier Package Types"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/carriers/{carrier_id}/services",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Carriers"
					],
					"operation": [
						"List Carrier Services"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "security_api_key",
			"type": "string",
			"default": "",
			"description": "To authenticate yourself to ShipEngine, you need to include an `API-Key` header in each API call. If you don't include a key when making an API request, or if you use an incorrect or expired key, then ShipEngine will respond with a `401 Unauthorized` error.\n\nLearn more about API keys in our [authentication guide](https://www.shipengine.com/docs/auth/).\n",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"API-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Carriers"
					],
					"operation": [
						"List Carrier Services"
					]
				}
			}
		},
];
