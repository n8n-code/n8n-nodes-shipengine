import type { INodeProperties } from 'n8n-workflow';

export const batchesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Batches"
					]
				}
			},
			"options": [
				{
					"name": "List Batches",
					"value": "List Batches",
					"action": "List Batches",
					"description": "List Batches associated with your Shipengine account",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/batches"
						}
					}
				},
				{
					"name": "Create Batch",
					"value": "Create Batch",
					"action": "Create A Batch",
					"description": "Create a Batch",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/batches"
						}
					}
				},
				{
					"name": "Get Batch By External ID",
					"value": "Get Batch By External ID",
					"action": "Get Batch By External ID",
					"description": "Get Batch By External ID",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/batches/external_batch_id/{{$parameter[\"external_batch_id\"]}}"
						}
					}
				},
				{
					"name": "Delete Batch",
					"value": "Delete Batch",
					"action": "Delete Batch By Id",
					"description": "Delete Batch By Id",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/batches/{{$parameter[\"batch_id\"]}}"
						}
					}
				},
				{
					"name": "Get Batch By ID",
					"value": "Get Batch By ID",
					"action": "Get Batch By ID",
					"description": "Get Batch By ID",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/batches/{{$parameter[\"batch_id\"]}}"
						}
					}
				},
				{
					"name": "Update Batch",
					"value": "Update Batch",
					"action": "Update Batch By Id",
					"description": "Update Batch By Id",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v1/batches/{{$parameter[\"batch_id\"]}}"
						}
					}
				},
				{
					"name": "Add To Batch",
					"value": "Add To Batch",
					"action": "Add to a Batch",
					"description": "Add a Shipment or Rate to a Batch",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/batches/{{$parameter[\"batch_id\"]}}/add"
						}
					}
				},
				{
					"name": "List Batch Errors",
					"value": "List Batch Errors",
					"action": "Get Batch Errors",
					"description": "Error handling in batches are handled differently than in a single synchronous request.\nYou must retrieve the status of your batch by [getting a batch](https://www.shipengine.com/docs/reference/get-batch-by-id/) and getting an overview of the statuses or you can list errors directly here below to get detailed information about the errors.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/batches/{{$parameter[\"batch_id\"]}}/errors"
						}
					}
				},
				{
					"name": "Process Batch",
					"value": "Process Batch",
					"action": "Process Batch ID Labels",
					"description": "Process Batch ID Labels",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/batches/{{$parameter[\"batch_id\"]}}/process/labels"
						}
					}
				},
				{
					"name": "Remove From Batch",
					"value": "Remove From Batch",
					"action": "Remove From Batch",
					"description": "Remove a shipment or rate from a batch",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/batches/{{$parameter[\"batch_id\"]}}/remove"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v1/batches",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Batches"
					],
					"operation": [
						"List Batches"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"default": "open",
			"type": "options",
			"description": "The possible batch status values",
			"options": [
				{
					"name": "Open",
					"value": "open"
				},
				{
					"name": "Queued",
					"value": "queued"
				},
				{
					"name": "Processing",
					"value": "processing"
				},
				{
					"name": "Completed",
					"value": "completed"
				},
				{
					"name": "Completed With Errors",
					"value": "completed_with_errors"
				},
				{
					"name": "Archived",
					"value": "archived"
				},
				{
					"name": "Notifying",
					"value": "notifying"
				},
				{
					"name": "Invalid",
					"value": "invalid"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Batches"
					],
					"operation": [
						"List Batches"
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
						"Batches"
					],
					"operation": [
						"List Batches"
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
						"Batches"
					],
					"operation": [
						"List Batches"
					]
				}
			}
		},
		{
			"displayName": "Sort Dir",
			"name": "sort_dir",
			"description": "Controls the sort order of the query.",
			"default": "asc",
			"type": "options",
			"options": [
				{
					"name": "Asc",
					"value": "asc"
				},
				{
					"name": "Desc",
					"value": "desc"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "sort_dir",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Batches"
					],
					"operation": [
						"List Batches"
					]
				}
			}
		},
		{
			"displayName": "Batch Number",
			"name": "batch_number",
			"description": "Batch Number",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "batch_number",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Batches"
					],
					"operation": [
						"List Batches"
					]
				}
			}
		},
		{
			"displayName": "Sort By",
			"name": "sort_by",
			"default": "ship_date",
			"type": "options",
			"description": "The possible batches sort by values",
			"options": [
				{
					"name": "Ship Date",
					"value": "ship_date"
				},
				{
					"name": "Processed At",
					"value": "processed_at"
				},
				{
					"name": "Created At",
					"value": "created_at"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "sort_by",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Batches"
					],
					"operation": [
						"List Batches"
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
						"Batches"
					],
					"operation": [
						"List Batches"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/batches",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Batches"
					],
					"operation": [
						"Create Batch"
					]
				}
			}
		},
		{
			"displayName": "Batch Notes",
			"name": "batch_notes",
			"type": "string",
			"default": "This is my batch",
			"description": "Add custom messages for a particular batch",
			"routing": {
				"send": {
					"property": "batch_notes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Batches"
					],
					"operation": [
						"Create Batch"
					]
				}
			}
		},
		{
			"displayName": "External Batch ID",
			"name": "external_batch_id",
			"type": "string",
			"default": "se-28529731",
			"description": "A string that uniquely identifies a ShipEngine resource, such as a carrier, label, shipment, etc.",
			"routing": {
				"send": {
					"property": "external_batch_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Batches"
					],
					"operation": [
						"Create Batch"
					]
				}
			}
		},
		{
			"displayName": "Rate Ids",
			"name": "rate_ids",
			"type": "json",
			"default": "[\n  \"se-28529731\"\n]",
			"description": "Array of rate IDs used in the batch",
			"routing": {
				"send": {
					"property": "rate_ids",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Batches"
					],
					"operation": [
						"Create Batch"
					]
				}
			}
		},
		{
			"displayName": "Shipment Ids",
			"name": "shipment_ids",
			"type": "json",
			"default": "[\n  \"se-28529731\"\n]",
			"description": "Array of shipment IDs used in the batch",
			"routing": {
				"send": {
					"property": "shipment_ids",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Batches"
					],
					"operation": [
						"Create Batch"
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
						"Batches"
					],
					"operation": [
						"Create Batch"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/batches/external_batch_id/{external_batch_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Batches"
					],
					"operation": [
						"Get Batch By External ID"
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
						"Batches"
					],
					"operation": [
						"Get Batch By External ID"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/batches/{batch_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Batches"
					],
					"operation": [
						"Delete Batch"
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
						"Batches"
					],
					"operation": [
						"Delete Batch"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/batches/{batch_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Batches"
					],
					"operation": [
						"Get Batch By ID"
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
						"Batches"
					],
					"operation": [
						"Get Batch By ID"
					]
				}
			}
		},
		{
			"displayName": "PUT /v1/batches/{batch_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Batches"
					],
					"operation": [
						"Update Batch"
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
						"Batches"
					],
					"operation": [
						"Update Batch"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/batches/{batch_id}/add",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Batches"
					],
					"operation": [
						"Add To Batch"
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
						"Batches"
					],
					"operation": [
						"Add To Batch"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/batches/{batch_id}/errors",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Batches"
					],
					"operation": [
						"List Batch Errors"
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
						"Batches"
					],
					"operation": [
						"List Batch Errors"
					]
				}
			}
		},
		{
			"displayName": "Pagesize",
			"name": "pagesize",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pagesize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Batches"
					],
					"operation": [
						"List Batch Errors"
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
						"Batches"
					],
					"operation": [
						"List Batch Errors"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/batches/{batch_id}/process/labels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Batches"
					],
					"operation": [
						"Process Batch"
					]
				}
			}
		},
		{
			"displayName": "Display Scheme",
			"name": "display_scheme",
			"type": "options",
			"default": "label",
			"description": "The display format that the label should be shown in.",
			"options": [
				{
					"name": "Label",
					"value": "label"
				},
				{
					"name": "Qr Code",
					"value": "qr_code"
				},
				{
					"name": "Label And Qr Code",
					"value": "label_and_qr_code"
				}
			],
			"routing": {
				"send": {
					"property": "display_scheme",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Batches"
					],
					"operation": [
						"Process Batch"
					]
				}
			}
		},
		{
			"displayName": "Label Format",
			"name": "label_format",
			"type": "options",
			"default": "pdf",
			"description": "The possible file formats in which shipping labels can be downloaded.  We recommend `pdf` format because it is supported by all carriers, whereas some carriers do not support the `png` or `zpl` formats.\n\n|Label Format  | Supported Carriers\n|--------------|-----------------------------------\n|`pdf`         | All carriers\n|`png`         | `fedex` <br> `stamps_com` <br> `ups` <br> `usps`\n|`zpl`         | `access_worldwide` <br> `apc` <br> `asendia` <br> `dhl_global_mail` <br> `dhl_express` <br> `dhl_express_australia` <br> `dhl_express_canada` <br> `dhl_express_worldwide` <br> `dhl_express_uk` <br> `dpd` <br> `endicia` <br> `fedex` <br> `fedex_uk` <br> `firstmile` <br> `imex` <br> `newgistics` <br> `ontrac` <br> `rr_donnelley` <br> `stamps_com` <br> `ups` <br> `usps`\n",
			"options": [
				{
					"name": "PDF",
					"value": "pdf"
				},
				{
					"name": "Png",
					"value": "png"
				},
				{
					"name": "Zpl",
					"value": "zpl"
				}
			],
			"routing": {
				"send": {
					"property": "label_format",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Batches"
					],
					"operation": [
						"Process Batch"
					]
				}
			}
		},
		{
			"displayName": "Label Layout",
			"name": "label_layout",
			"type": "options",
			"default": "4x6",
			"description": "The available layouts (sizes) in which shipping labels can be downloaded.  The label format determines which sizes are supported.  `4x6` is supported for all label formats, whereas `letter` (8.5\" x 11\") is only supported for `pdf` format.\n",
			"options": [
				{
					"name": "4 X 6",
					"value": "4x6"
				},
				{
					"name": "Letter",
					"value": "letter"
				}
			],
			"routing": {
				"send": {
					"property": "label_layout",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Batches"
					],
					"operation": [
						"Process Batch"
					]
				}
			}
		},
		{
			"displayName": "Ship Date",
			"name": "ship_date",
			"type": "string",
			"default": "2018-09-23T15:00:00.000Z",
			"description": "An [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) string that represents a date and time.\n",
			"routing": {
				"send": {
					"property": "ship_date",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Batches"
					],
					"operation": [
						"Process Batch"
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
						"Batches"
					],
					"operation": [
						"Process Batch"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/batches/{batch_id}/remove",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Batches"
					],
					"operation": [
						"Remove From Batch"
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
						"Batches"
					],
					"operation": [
						"Remove From Batch"
					]
				}
			}
		},
];
