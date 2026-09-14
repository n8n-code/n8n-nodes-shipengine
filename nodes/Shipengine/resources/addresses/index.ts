import type { INodeProperties } from 'n8n-workflow';

export const addressesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Addresses"
					]
				}
			},
			"options": [
				{
					"name": "Parse Address",
					"value": "Parse Address",
					"action": "Parse an address",
					"description": "The address-recognition API makes it easy for you to extract address data from unstructured text, including the recipient name, line 1, line 2, city, postal code, and more.\n\nData often enters your system as unstructured text (for example: emails, SMS messages, support tickets, or other documents). ShipEngine's address-recognition API helps you extract meaningful, structured data from this unstructured text. The parsed address data is returned in the same structure that's used for other ShipEngine APIs, such as address validation, rate quotes, and shipping labels.\n\n> **Note:** Address recognition is currently supported for the United States, Canada, Australia, New Zealand, the United Kingdom, and Ireland.\n",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v1/addresses/recognize"
						}
					}
				},
				{
					"name": "Validate Address",
					"value": "Validate Address",
					"action": "Validate An Address",
					"description": "Address validation ensures accurate addresses and can lead to reduced shipping costs by preventing address correction surcharges.\nShipEngine cross references multiple databases to validate addresses and identify potential deliverability issues.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/addresses/validate"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "PUT /v1/addresses/recognize",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Addresses"
					],
					"operation": [
						"Parse Address"
					]
				}
			}
		},
		{
			"displayName": "Address",
			"name": "address",
			"type": "json",
			"default": "{\n  \"address_line1\": \"1999 Bishop Grandin Blvd.\",\n  \"address_line2\": \"Unit 408\",\n  \"address_line3\": \"Building #7\",\n  \"city_locality\": \"Winnipeg\",\n  \"company_name\": \"The Home Depot\",\n  \"country_code\": \"CA\",\n  \"email\": \"example@example.com\",\n  \"name\": \"John Doe\",\n  \"phone\": \"+1 204-253-9411 ext. 123\",\n  \"postal_code\": \"78756-3717\",\n  \"state_province\": \"Manitoba\"\n}",
			"description": "A complete or partial mailing address.",
			"routing": {
				"send": {
					"property": "address",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Addresses"
					],
					"operation": [
						"Parse Address"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Text",
			"name": "text",
			"type": "string",
			"default": "Margie McMiller at 3800 North Lamar suite 200 in austin, tx.  The zip code there is 78652.",
			"description": "The unstructured text that contains address-related entities",
			"routing": {
				"send": {
					"property": "text",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Addresses"
					],
					"operation": [
						"Parse Address"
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
						"Addresses"
					],
					"operation": [
						"Parse Address"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/addresses/validate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Addresses"
					],
					"operation": [
						"Validate Address"
					]
				}
			}
		},
		{
			"displayName": "Body",
			"name": "body",
			"type": "json",
			"default": "{\n  \"address_line1\": \"1999 Bishop Grandin Blvd.\",\n  \"address_line2\": \"Unit 408\",\n  \"address_line3\": \"Building #7\",\n  \"city_locality\": \"Winnipeg\",\n  \"company_name\": \"The Home Depot\",\n  \"country_code\": \"CA\",\n  \"email\": \"example@example.com\",\n  \"name\": \"John Doe\",\n  \"phone\": \"+1 204-253-9411 ext. 123\",\n  \"postal_code\": \"78756-3717\",\n  \"state_province\": \"Manitoba\"\n}",
			"description": "A complete or partial mailing address.",
			"routing": {
				"request": {
					"body": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Addresses"
					],
					"operation": [
						"Validate Address"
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
						"Addresses"
					],
					"operation": [
						"Validate Address"
					]
				}
			}
		},
];
