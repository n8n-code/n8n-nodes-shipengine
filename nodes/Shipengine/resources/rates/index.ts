import type { INodeProperties } from 'n8n-workflow';

export const ratesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Rates"
					]
				}
			},
			"options": [
				{
					"name": "Calculate Rates",
					"value": "Calculate Rates",
					"action": "Get Shipping Rates",
					"description": "It's not uncommon that you want to give your customer the choice between whether they want to ship the fastest, cheapest, or the most trusted route. Most companies don't solely ship things using a single shipping option;\nso we provide functionality to show you all your options!\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/rates"
						}
					}
				},
				{
					"name": "Compare Bulk Rates",
					"value": "Compare Bulk Rates",
					"action": "Get Bulk Rates",
					"description": "Get Bulk Shipment Rates",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/rates/bulk"
						}
					}
				},
				{
					"name": "Estimate Rates",
					"value": "Estimate Rates",
					"action": "Estimate Rates",
					"description": "Get Rate Estimates",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/rates/estimate"
						}
					}
				},
				{
					"name": "Get Rate By ID",
					"value": "Get Rate By ID",
					"action": "Get Rate By ID",
					"description": "Retrieve a previously queried rate by its ID",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/rates/{{$parameter[\"rate_id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /v1/rates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Rates"
					],
					"operation": [
						"Calculate Rates"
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
						"Rates"
					],
					"operation": [
						"Calculate Rates"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/rates/bulk",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Rates"
					],
					"operation": [
						"Compare Bulk Rates"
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
						"Rates"
					],
					"operation": [
						"Compare Bulk Rates"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/rates/estimate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Rates"
					],
					"operation": [
						"Estimate Rates"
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
						"Rates"
					],
					"operation": [
						"Estimate Rates"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/rates/{rate_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Rates"
					],
					"operation": [
						"Get Rate By ID"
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
						"Rates"
					],
					"operation": [
						"Get Rate By ID"
					]
				}
			}
		},
];
