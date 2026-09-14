import type { INodeProperties } from 'n8n-workflow';

export const manifestsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Manifests"
					]
				}
			},
			"options": [
				{
					"name": "List Manifests",
					"value": "List Manifests",
					"action": "List Manifests",
					"description": "Similar to querying shipments, we allow you to query manifests since there will likely be a large number over a long period of time.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/manifests"
						}
					}
				},
				{
					"name": "Create Manifest",
					"value": "Create Manifest",
					"action": "Create Manifest",
					"description": "Each ShipEngine manifest is created for a specific warehouse, so you'll need to provide the warehouse_id\nrather than the ship_from address. You can create a warehouse for each location that you want to create manifests for.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/manifests"
						}
					}
				},
				{
					"name": "Get Manifest Request By ID",
					"value": "Get Manifest Request By ID",
					"action": "Get Manifest Request By Id",
					"description": "Get Manifest Request By Id",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/manifests/requests/{{$parameter[\"manifest_request_id\"]}}"
						}
					}
				},
				{
					"name": "Get Manifest By ID",
					"value": "Get Manifest By ID",
					"action": "Get Manifest By Id",
					"description": "Get Manifest By Id",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/manifests/{{$parameter[\"manifest_id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v1/manifests",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Manifests"
					],
					"operation": [
						"List Manifests"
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
						"Manifests"
					],
					"operation": [
						"List Manifests"
					]
				}
			}
		},
		{
			"displayName": "Ship Date Start",
			"name": "ship_date_start",
			"description": "ship date start range",
			"default": "2018-09-23T15:00:00.000Z",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ship_date_start",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Manifests"
					],
					"operation": [
						"List Manifests"
					]
				}
			}
		},
		{
			"displayName": "Ship Date End",
			"name": "ship_date_end",
			"description": "ship date end range",
			"default": "2018-09-23T15:00:00.000Z",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ship_date_end",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Manifests"
					],
					"operation": [
						"List Manifests"
					]
				}
			}
		},
		{
			"displayName": "Created At Start",
			"name": "created_at_start",
			"description": "Used to create a filter for when a resource was created (ex. A shipment that was created after a certain time)",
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
						"Manifests"
					],
					"operation": [
						"List Manifests"
					]
				}
			}
		},
		{
			"displayName": "Created At End",
			"name": "created_at_end",
			"description": "Used to create a filter for when a resource was created, (ex. A shipment that was created before a certain time)",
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
						"Manifests"
					],
					"operation": [
						"List Manifests"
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
						"Manifests"
					],
					"operation": [
						"List Manifests"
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
						"Manifests"
					],
					"operation": [
						"List Manifests"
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
						"Manifests"
					],
					"operation": [
						"List Manifests"
					]
				}
			}
		},
		{
			"displayName": "Label Ids",
			"name": "label_ids",
			"default": "[\n  \"se-28529731\"\n]",
			"type": "json",
			"description": "Array of label ids",
			"routing": {
				"send": {
					"type": "query",
					"property": "label_ids",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Manifests"
					],
					"operation": [
						"List Manifests"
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
						"Manifests"
					],
					"operation": [
						"List Manifests"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/manifests",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Manifests"
					],
					"operation": [
						"Create Manifest"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/manifests<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Manifests"
					],
					"operation": [
						"Create Manifest"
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
						"Manifests"
					],
					"operation": [
						"Create Manifest"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/manifests/requests/{manifest_request_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Manifests"
					],
					"operation": [
						"Get Manifest Request By ID"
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
						"Manifests"
					],
					"operation": [
						"Get Manifest Request By ID"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/manifests/{manifest_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Manifests"
					],
					"operation": [
						"Get Manifest By ID"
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
						"Manifests"
					],
					"operation": [
						"Get Manifest By ID"
					]
				}
			}
		},
];
