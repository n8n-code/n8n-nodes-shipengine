import type { INodeProperties } from 'n8n-workflow';

export const warehousesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Warehouses"
					]
				}
			},
			"options": [
				{
					"name": "List Warehouses",
					"value": "List Warehouses",
					"action": "List Warehouses",
					"description": "Retrieve a list of warehouses associated with this account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/warehouses"
						}
					}
				},
				{
					"name": "Create Warehouse",
					"value": "Create Warehouse",
					"action": "Create Warehouse",
					"description": "Create a warehouse location that you can use to create shipping items by simply passing in the generated warehouse id.\nIf the return address is not supplied in the request body then it is assumed that the origin address is the return address as well\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/warehouses"
						}
					}
				},
				{
					"name": "Delete Warehouse",
					"value": "Delete Warehouse",
					"action": "Delete Warehouse By ID",
					"description": "Delete a warehouse by ID",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/warehouses/{{$parameter[\"warehouse_id\"]}}"
						}
					}
				},
				{
					"name": "Get Warehouse By ID",
					"value": "Get Warehouse By ID",
					"action": "Get Warehouse By Id",
					"description": "Retrieve warehouse data based on the warehouse ID",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/warehouses/{{$parameter[\"warehouse_id\"]}}"
						}
					}
				},
				{
					"name": "Update Warehouse",
					"value": "Update Warehouse",
					"action": "Update Warehouse By Id",
					"description": "Update Warehouse object information",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v1/warehouses/{{$parameter[\"warehouse_id\"]}}"
						}
					}
				},
				{
					"name": "Update Warehouse Settings",
					"value": "Update Warehouse Settings",
					"action": "Update Warehouse Settings",
					"description": "Update Warehouse settings object information",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v1/warehouses/{{$parameter[\"warehouse_id\"]}}/settings"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v1/warehouses",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Warehouses"
					],
					"operation": [
						"List Warehouses"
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
						"Warehouses"
					],
					"operation": [
						"List Warehouses"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/warehouses",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Warehouses"
					],
					"operation": [
						"Create Warehouse"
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
						"Warehouses"
					],
					"operation": [
						"Create Warehouse"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/warehouses/{warehouse_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Warehouses"
					],
					"operation": [
						"Delete Warehouse"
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
						"Warehouses"
					],
					"operation": [
						"Delete Warehouse"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/warehouses/{warehouse_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Warehouses"
					],
					"operation": [
						"Get Warehouse By ID"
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
						"Warehouses"
					],
					"operation": [
						"Get Warehouse By ID"
					]
				}
			}
		},
		{
			"displayName": "PUT /v1/warehouses/{warehouse_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Warehouses"
					],
					"operation": [
						"Update Warehouse"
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
						"Warehouses"
					],
					"operation": [
						"Update Warehouse"
					]
				}
			}
		},
		{
			"displayName": "PUT /v1/warehouses/{warehouse_id}/settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Warehouses"
					],
					"operation": [
						"Update Warehouse Settings"
					]
				}
			}
		},
		{
			"displayName": "Is Default",
			"name": "is_default",
			"type": "boolean",
			"default": true,
			"description": "The default property on the warehouse.",
			"routing": {
				"send": {
					"property": "is_default",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Warehouses"
					],
					"operation": [
						"Update Warehouse Settings"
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
						"Warehouses"
					],
					"operation": [
						"Update Warehouse Settings"
					]
				}
			}
		},
];
