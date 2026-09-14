import type { INodeProperties } from 'n8n-workflow';

export const servicePointsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Service Points"
					]
				}
			},
			"options": [
				{
					"name": "Service Points List",
					"value": "Service Points List",
					"action": "List Service Points",
					"description": "List carrier service points by location",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/service_points/list"
						}
					}
				},
				{
					"name": "Service Points Get By ID",
					"value": "Service Points Get By ID",
					"action": "Get Service Point By ID",
					"description": "Returns a carrier service point by using the service_point_id",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/service_points/{{$parameter[\"carrier_code\"]}}/{{$parameter[\"country_code\"]}}/{{$parameter[\"service_point_id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /v1/service_points/list",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Service Points"
					],
					"operation": [
						"Service Points List"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/service_points/list<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Service Points"
					],
					"operation": [
						"Service Points List"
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
						"Service Points"
					],
					"operation": [
						"Service Points List"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/service_points/{carrier_code}/{country_code}/{service_point_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Service Points"
					],
					"operation": [
						"Service Points Get By ID"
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
						"Service Points"
					],
					"operation": [
						"Service Points Get By ID"
					]
				}
			}
		},
];
