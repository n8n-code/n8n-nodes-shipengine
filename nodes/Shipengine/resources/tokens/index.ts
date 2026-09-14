import type { INodeProperties } from 'n8n-workflow';

export const tokensDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Tokens"
					]
				}
			},
			"options": [
				{
					"name": "Tokens Get Ephemeral Token",
					"value": "Tokens Get Ephemeral Token",
					"action": "Get Ephemeral Token",
					"description": "This endpoint returns a token that can be passed to an application for authorized access.  The lifetime of this token is 10 seconds.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/tokens/ephemeral"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /v1/tokens/ephemeral",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tokens"
					],
					"operation": [
						"Tokens Get Ephemeral Token"
					]
				}
			}
		},
		{
			"displayName": "Redirect",
			"name": "redirect",
			"description": "Include a redirect url to the application formatted with the ephemeral token.",
			"default": "shipengine-dashboard",
			"type": "options",
			"options": [
				{
					"name": "Shipengine Dashboard",
					"value": "shipengine-dashboard"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "redirect",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Tokens"
					],
					"operation": [
						"Tokens Get Ephemeral Token"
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
						"Tokens"
					],
					"operation": [
						"Tokens Get Ephemeral Token"
					]
				}
			}
		},
];
