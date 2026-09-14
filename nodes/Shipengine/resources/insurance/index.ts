import type { INodeProperties } from 'n8n-workflow';

export const insuranceDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Insurance"
					]
				}
			},
			"options": [
				{
					"name": "Disconnect Insurer",
					"value": "Disconnect Insurer",
					"action": "Disconnect a Shipsurance Account",
					"description": "Disconnect a Shipsurance Account",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/connections/insurance/shipsurance"
						}
					}
				},
				{
					"name": "Connect Insurer",
					"value": "Connect Insurer",
					"action": "Connect a Shipsurance Account",
					"description": "Connect a Shipsurance Account",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/connections/insurance/shipsurance"
						}
					}
				},
				{
					"name": "Add Funds To Insurance",
					"value": "Add Funds To Insurance",
					"action": "Add Funds To Insurance",
					"description": "You may need to auto fund your account from time to time. For example, if you don't normally ship items over $100,\nand may want to add funds to insurance rather than keeping the account funded.\n",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/v1/insurance/shipsurance/add_funds"
						}
					}
				},
				{
					"name": "Get Insurance Balance",
					"value": "Get Insurance Balance",
					"action": "Get Insurance Funds Balance",
					"description": "Retrieve the balance of your Shipsurance account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/insurance/shipsurance/balance"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /v1/connections/insurance/shipsurance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Insurance"
					],
					"operation": [
						"Disconnect Insurer"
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
						"Insurance"
					],
					"operation": [
						"Disconnect Insurer"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/connections/insurance/shipsurance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Insurance"
					],
					"operation": [
						"Connect Insurer"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Email",
			"name": "email",
			"type": "string",
			"default": "john.doe@example.com",
			"description": "An email address.",
			"routing": {
				"send": {
					"property": "email",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Insurance"
					],
					"operation": [
						"Connect Insurer"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Policy ID",
			"name": "policy_id",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "policy_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Insurance"
					],
					"operation": [
						"Connect Insurer"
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
						"Insurance"
					],
					"operation": [
						"Connect Insurer"
					]
				}
			}
		},
		{
			"displayName": "PATCH /v1/insurance/shipsurance/add_funds",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Insurance"
					],
					"operation": [
						"Add Funds To Insurance"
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
						"Insurance"
					],
					"operation": [
						"Add Funds To Insurance"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/insurance/shipsurance/balance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Insurance"
					],
					"operation": [
						"Get Insurance Balance"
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
						"Insurance"
					],
					"operation": [
						"Get Insurance Balance"
					]
				}
			}
		},
];
