import type { INodeProperties } from 'n8n-workflow';

export const packageTypesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Package Types"
					]
				}
			},
			"options": [
				{
					"name": "List Package Types",
					"value": "List Package Types",
					"action": "List Custom Package Types",
					"description": "List the custom package types associated with the account",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/packages"
						}
					}
				},
				{
					"name": "Create Package Type",
					"value": "Create Package Type",
					"action": "Create Custom Package Type",
					"description": "Create a custom package type to better assist in getting accurate rate estimates",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/packages"
						}
					}
				},
				{
					"name": "Delete Package Type",
					"value": "Delete Package Type",
					"action": "Delete A Custom Package By ID",
					"description": "Delete a custom package using the ID",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/packages/{{$parameter[\"package_id\"]}}"
						}
					}
				},
				{
					"name": "Get Package Type By ID",
					"value": "Get Package Type By ID",
					"action": "Get Custom Package Type By ID",
					"description": "Get Custom Package Type by ID",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/packages/{{$parameter[\"package_id\"]}}"
						}
					}
				},
				{
					"name": "Update Package Type",
					"value": "Update Package Type",
					"action": "Update Custom Package Type By ID",
					"description": "Update the custom package type object by ID",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v1/packages/{{$parameter[\"package_id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v1/packages",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Package Types"
					],
					"operation": [
						"List Package Types"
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
						"Package Types"
					],
					"operation": [
						"List Package Types"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/packages",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Package Types"
					],
					"operation": [
						"Create Package Type"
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
						"Package Types"
					],
					"operation": [
						"Create Package Type"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/packages/{package_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Package Types"
					],
					"operation": [
						"Delete Package Type"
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
						"Package Types"
					],
					"operation": [
						"Delete Package Type"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/packages/{package_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Package Types"
					],
					"operation": [
						"Get Package Type By ID"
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
						"Package Types"
					],
					"operation": [
						"Get Package Type By ID"
					]
				}
			}
		},
		{
			"displayName": "PUT /v1/packages/{package_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Package Types"
					],
					"operation": [
						"Update Package Type"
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
						"Package Types"
					],
					"operation": [
						"Update Package Type"
					]
				}
			}
		},
];
