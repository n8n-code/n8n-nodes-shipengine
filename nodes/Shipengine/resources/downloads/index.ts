import type { INodeProperties } from 'n8n-workflow';

export const downloadsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Downloads"
					]
				}
			},
			"options": [
				{
					"name": "Download File",
					"value": "Download File",
					"action": "Download File",
					"description": "Get File",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/downloads/{{$parameter[\"dir\"]}}/{{$parameter[\"subdir\"]}}/{{$parameter[\"filename\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v1/downloads/{dir}/{subdir}/{filename}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Downloads"
					],
					"operation": [
						"Download File"
					]
				}
			}
		},
		{
			"displayName": "Download",
			"name": "download",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "download",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Downloads"
					],
					"operation": [
						"Download File"
					]
				}
			}
		},
		{
			"displayName": "Rotation",
			"name": "rotation",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "rotation",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Downloads"
					],
					"operation": [
						"Download File"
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
						"Downloads"
					],
					"operation": [
						"Download File"
					]
				}
			}
		},
];
