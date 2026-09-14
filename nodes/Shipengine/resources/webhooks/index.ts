import type { INodeProperties } from 'n8n-workflow';

export const webhooksDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					]
				}
			},
			"options": [
				{
					"name": "List Webhooks",
					"value": "List Webhooks",
					"action": "List Webhooks",
					"description": "List all webhooks currently enabled for the account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/environment/webhooks"
						}
					}
				},
				{
					"name": "Create Webhook",
					"value": "Create Webhook",
					"action": "Create a Webhook",
					"description": "Create a webook for specific events in the environment.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/environment/webhooks"
						}
					}
				},
				{
					"name": "Delete Webhook",
					"value": "Delete Webhook",
					"action": "Delete Webhook By ID",
					"description": "Delete a webhook",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/environment/webhooks/{{$parameter[\"webhook_id\"]}}"
						}
					}
				},
				{
					"name": "Get Webhook By ID",
					"value": "Get Webhook By ID",
					"action": "Get Webhook By ID",
					"description": "Retrieve individual webhook by an ID",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/environment/webhooks/{{$parameter[\"webhook_id\"]}}"
						}
					}
				},
				{
					"name": "Update Webhook",
					"value": "Update Webhook",
					"action": "Update a Webhook",
					"description": "Update the webhook url property",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v1/environment/webhooks/{{$parameter[\"webhook_id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v1/environment/webhooks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"List Webhooks"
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
						"Webhooks"
					],
					"operation": [
						"List Webhooks"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/environment/webhooks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Create Webhook"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Event",
			"name": "event",
			"type": "options",
			"default": "batch",
			"description": "The possible webook event values",
			"options": [
				{
					"name": "Batch",
					"value": "batch"
				},
				{
					"name": "Carrier Connected",
					"value": "carrier_connected"
				},
				{
					"name": "Order Source Refresh Complete",
					"value": "order_source_refresh_complete"
				},
				{
					"name": "Rate",
					"value": "rate"
				},
				{
					"name": "Report Complete",
					"value": "report_complete"
				},
				{
					"name": "Sales Orders Imported",
					"value": "sales_orders_imported"
				},
				{
					"name": "Track",
					"value": "track"
				}
			],
			"routing": {
				"send": {
					"property": "event",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Create Webhook"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "URL",
			"name": "url",
			"type": "string",
			"default": "http://api.shipengine.com/v1/labels/se-28529731",
			"description": "A URL",
			"routing": {
				"send": {
					"property": "url",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Create Webhook"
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
						"Webhooks"
					],
					"operation": [
						"Create Webhook"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/environment/webhooks/{webhook_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Delete Webhook"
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
						"Webhooks"
					],
					"operation": [
						"Delete Webhook"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/environment/webhooks/{webhook_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Get Webhook By ID"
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
						"Webhooks"
					],
					"operation": [
						"Get Webhook By ID"
					]
				}
			}
		},
		{
			"displayName": "PUT /v1/environment/webhooks/{webhook_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Update Webhook"
					]
				}
			}
		},
		{
			"displayName": "URL",
			"name": "url",
			"type": "string",
			"default": "http://api.shipengine.com/v1/labels/se-28529731",
			"description": "A URL",
			"routing": {
				"send": {
					"property": "url",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Webhooks"
					],
					"operation": [
						"Update Webhook"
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
						"Webhooks"
					],
					"operation": [
						"Update Webhook"
					]
				}
			}
		},
];
