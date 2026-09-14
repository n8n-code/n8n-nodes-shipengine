import type { INodeProperties } from 'n8n-workflow';

export const tagsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Tags"
					]
				}
			},
			"options": [
				{
					"name": "List Tags",
					"value": "List Tags",
					"action": "Get Tags",
					"description": "Get a list of all tags associated with an account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/tags"
						}
					}
				},
				{
					"name": "Delete Tag",
					"value": "Delete Tag",
					"action": "Delete Tag",
					"description": "Delete a tag that is no longer needed",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/tags/{{$parameter[\"tag_name\"]}}"
						}
					}
				},
				{
					"name": "Create Tag",
					"value": "Create Tag",
					"action": "Create a New Tag",
					"description": "Create a new Tag for customizing how you track your shipments",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/tags/{{$parameter[\"tag_name\"]}}"
						}
					}
				},
				{
					"name": "Rename Tag",
					"value": "Rename Tag",
					"action": "Update Tag Name",
					"description": "Change a tag name while still keeping the relevant shipments attached to it",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v1/tags/{{$parameter[\"tag_name\"]}}/{{$parameter[\"new_tag_name\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v1/tags",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tags"
					],
					"operation": [
						"List Tags"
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
						"Tags"
					],
					"operation": [
						"List Tags"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/tags/{tag_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tags"
					],
					"operation": [
						"Delete Tag"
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
						"Tags"
					],
					"operation": [
						"Delete Tag"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/tags/{tag_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tags"
					],
					"operation": [
						"Create Tag"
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
						"Tags"
					],
					"operation": [
						"Create Tag"
					]
				}
			}
		},
		{
			"displayName": "PUT /v1/tags/{tag_name}/{new_tag_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tags"
					],
					"operation": [
						"Rename Tag"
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
						"Tags"
					],
					"operation": [
						"Rename Tag"
					]
				}
			}
		},
];
