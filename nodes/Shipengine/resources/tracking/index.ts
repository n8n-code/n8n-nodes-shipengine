import type { INodeProperties } from 'n8n-workflow';

export const trackingDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Tracking"
					]
				}
			},
			"options": [
				{
					"name": "Get Tracking Log",
					"value": "Get Tracking Log",
					"action": "Get Tracking Information",
					"description": "Retrieve package tracking information",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/tracking"
						}
					}
				},
				{
					"name": "Start Tracking",
					"value": "Start Tracking",
					"action": "Start Tracking a Package",
					"description": "Allows you to subscribe to tracking updates for a package. You specify the carrier_code and tracking_number of the package,\nand receive notifications via webhooks whenever the shipping status changes.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/tracking/start"
						}
					}
				},
				{
					"name": "Stop Tracking",
					"value": "Stop Tracking",
					"action": "Stop Tracking a Package",
					"description": "Unsubscribe from tracking updates for a package.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/tracking/stop"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v1/tracking",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tracking"
					],
					"operation": [
						"Get Tracking Log"
					]
				}
			}
		},
		{
			"displayName": "Carrier Code",
			"name": "carrier_code",
			"description": "Carrier code used to retrieve tracking information",
			"default": "stamps_com",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "carrier_code",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Tracking"
					],
					"operation": [
						"Get Tracking Log"
					]
				}
			}
		},
		{
			"displayName": "Tracking Number",
			"name": "tracking_number",
			"description": "The tracking number associated with a shipment",
			"default": "9405511899223197428490",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tracking_number",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Tracking"
					],
					"operation": [
						"Get Tracking Log"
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
						"Tracking"
					],
					"operation": [
						"Get Tracking Log"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/tracking/start",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tracking"
					],
					"operation": [
						"Start Tracking"
					]
				}
			}
		},
		{
			"displayName": "Carrier Code",
			"name": "carrier_code",
			"description": "Carrier code used to retrieve tracking information",
			"default": "stamps_com",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "carrier_code",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Tracking"
					],
					"operation": [
						"Start Tracking"
					]
				}
			}
		},
		{
			"displayName": "Tracking Number",
			"name": "tracking_number",
			"description": "The tracking number associated with a shipment",
			"default": "9405511899223197428490",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tracking_number",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Tracking"
					],
					"operation": [
						"Start Tracking"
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
						"Tracking"
					],
					"operation": [
						"Start Tracking"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/tracking/stop",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tracking"
					],
					"operation": [
						"Stop Tracking"
					]
				}
			}
		},
		{
			"displayName": "Carrier Code",
			"name": "carrier_code",
			"description": "Carrier code used to retrieve tracking information",
			"default": "stamps_com",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "carrier_code",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Tracking"
					],
					"operation": [
						"Stop Tracking"
					]
				}
			}
		},
		{
			"displayName": "Tracking Number",
			"name": "tracking_number",
			"description": "The tracking number associated with a shipment",
			"default": "9405511899223197428490",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tracking_number",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Tracking"
					],
					"operation": [
						"Stop Tracking"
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
						"Tracking"
					],
					"operation": [
						"Stop Tracking"
					]
				}
			}
		},
];
