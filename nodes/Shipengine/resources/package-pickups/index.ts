import type { INodeProperties } from 'n8n-workflow';

export const packagePickupsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Package Pickups"
					]
				}
			},
			"options": [
				{
					"name": "List Scheduled Pickups",
					"value": "List Scheduled Pickups",
					"action": "List Scheduled Pickups",
					"description": "List all pickups that have been scheduled for this carrier",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/pickups"
						}
					}
				},
				{
					"name": "Schedule Pickup",
					"value": "Schedule Pickup",
					"action": "Schedule a Pickup",
					"description": "Schedule a package pickup with a carrier",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/pickups"
						}
					}
				},
				{
					"name": "Delete Scheduled Pickup",
					"value": "Delete Scheduled Pickup",
					"action": "Delete a Scheduled Pickup",
					"description": "Delete a previously-scheduled pickup by ID",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/pickups/{{$parameter[\"pickup_id\"]}}"
						}
					}
				},
				{
					"name": "Get Pickup By ID",
					"value": "Get Pickup By ID",
					"action": "Get Pickup By ID",
					"description": "Get Pickup By ID",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/pickups/{{$parameter[\"pickup_id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v1/pickups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Package Pickups"
					],
					"operation": [
						"List Scheduled Pickups"
					]
				}
			}
		},
		{
			"displayName": "Carrier ID",
			"name": "carrier_id",
			"description": "Carrier ID",
			"default": "se-28529731",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "carrier_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Package Pickups"
					],
					"operation": [
						"List Scheduled Pickups"
					]
				}
			}
		},
		{
			"displayName": "Warehouse ID",
			"name": "warehouse_id",
			"description": "Warehouse ID",
			"default": "se-28529731",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "warehouse_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Package Pickups"
					],
					"operation": [
						"List Scheduled Pickups"
					]
				}
			}
		},
		{
			"displayName": "Created At Start",
			"name": "created_at_start",
			"description": "Only return scheduled pickups that were created on or after a specific date/time",
			"default": "2019-03-12T19:24:13.657Z",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "created_at_start",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Package Pickups"
					],
					"operation": [
						"List Scheduled Pickups"
					]
				}
			}
		},
		{
			"displayName": "Created At End",
			"name": "created_at_end",
			"description": "Only return scheduled pickups that were created on or before a specific date/time",
			"default": "2019-03-12T19:24:13.657Z",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "created_at_end",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Package Pickups"
					],
					"operation": [
						"List Scheduled Pickups"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"description": "Return a specific page of results. Defaults to the first page. If set to a number that's greater than the number of pages of results, an empty page is returned.\n",
			"default": 2,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Package Pickups"
					],
					"operation": [
						"List Scheduled Pickups"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "page_size",
			"description": "The number of results to return per response.",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page_size",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Package Pickups"
					],
					"operation": [
						"List Scheduled Pickups"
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
						"Package Pickups"
					],
					"operation": [
						"List Scheduled Pickups"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/pickups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Package Pickups"
					],
					"operation": [
						"Schedule Pickup"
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
						"Package Pickups"
					],
					"operation": [
						"Schedule Pickup"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/pickups/{pickup_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Package Pickups"
					],
					"operation": [
						"Delete Scheduled Pickup"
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
						"Package Pickups"
					],
					"operation": [
						"Delete Scheduled Pickup"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/pickups/{pickup_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Package Pickups"
					],
					"operation": [
						"Get Pickup By ID"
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
						"Package Pickups"
					],
					"operation": [
						"Get Pickup By ID"
					]
				}
			}
		},
];
