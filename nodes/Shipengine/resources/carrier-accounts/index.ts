import type { INodeProperties } from 'n8n-workflow';

export const carrierAccountsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Carrier Accounts"
					]
				}
			},
			"options": [
				{
					"name": "Connect Carrier",
					"value": "Connect Carrier",
					"action": "Connect a carrier account",
					"description": "Connect a carrier account",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/connections/carriers/{{$parameter[\"carrier_name\"]}}"
						}
					}
				},
				{
					"name": "Disconnect Carrier",
					"value": "Disconnect Carrier",
					"action": "Disconnect a carrier",
					"description": "Disconnect a carrier",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/connections/carriers/{{$parameter[\"carrier_name\"]}}/{{$parameter[\"carrier_id\"]}}"
						}
					}
				},
				{
					"name": "Get Carrier Settings",
					"value": "Get Carrier Settings",
					"action": "Get carrier settings",
					"description": "Get carrier settings",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/connections/carriers/{{$parameter[\"carrier_name\"]}}/{{$parameter[\"carrier_id\"]}}/settings"
						}
					}
				},
				{
					"name": "Update Carrier Settings",
					"value": "Update Carrier Settings",
					"action": "Update carrier settings",
					"description": "Update carrier settings",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v1/connections/carriers/{{$parameter[\"carrier_name\"]}}/{{$parameter[\"carrier_id\"]}}/settings"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /v1/connections/carriers/{carrier_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Carrier Accounts"
					],
					"operation": [
						"Connect Carrier"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/connections/carriers/{carrier_name}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Carrier Accounts"
					],
					"operation": [
						"Connect Carrier"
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
						"Carrier Accounts"
					],
					"operation": [
						"Connect Carrier"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/connections/carriers/{carrier_name}/{carrier_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Carrier Accounts"
					],
					"operation": [
						"Disconnect Carrier"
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
						"Carrier Accounts"
					],
					"operation": [
						"Disconnect Carrier"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/connections/carriers/{carrier_name}/{carrier_id}/settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Carrier Accounts"
					],
					"operation": [
						"Get Carrier Settings"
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
						"Carrier Accounts"
					],
					"operation": [
						"Get Carrier Settings"
					]
				}
			}
		},
		{
			"displayName": "PUT /v1/connections/carriers/{carrier_name}/{carrier_id}/settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Carrier Accounts"
					],
					"operation": [
						"Update Carrier Settings"
					]
				}
			}
		},
		{
			"displayName": "PUT /v1/connections/carriers/{carrier_name}/{carrier_id}/settings<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Carrier Accounts"
					],
					"operation": [
						"Update Carrier Settings"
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
						"Carrier Accounts"
					],
					"operation": [
						"Update Carrier Settings"
					]
				}
			}
		},
];
