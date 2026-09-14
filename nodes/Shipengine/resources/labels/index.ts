import type { INodeProperties } from 'n8n-workflow';

export const labelsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Labels"
					]
				}
			},
			"options": [
				{
					"name": "List Labels",
					"value": "List Labels",
					"action": "List labels",
					"description": "This endpoint returns a list of labels that you've [created](https://www.shipengine.com/docs/labels/create-a-label/). You can optionally filter the results as well as control their sort order and the number of results returned at a time.\n\nBy default, all labels are returned, 25 at a time, starting with the most recently created ones.  You can combine multiple filter options to narrow-down the results.  For example, if you only want to get your UPS labels for your east coast warehouse you could query by both `warehouse_id` and `carrier_id`\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/labels"
						}
					}
				},
				{
					"name": "Create Label",
					"value": "Create Label",
					"action": "Purchase Label",
					"description": "Purchase and print a label for shipment",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/labels"
						}
					}
				},
				{
					"name": "Get Label By External Shipment ID",
					"value": "Get Label By External Shipment ID",
					"action": "Get Label By External Shipment ID",
					"description": "Find a label by using the external shipment id that was used during label creation\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/labels/external_shipment_id/{{$parameter[\"external_shipment_id\"]}}"
						}
					}
				},
				{
					"name": "Create Label From Rate",
					"value": "Create Label From Rate",
					"action": "Purchase Label with Rate ID",
					"description": "When retrieving rates for shipments using the `/rates` endpoint, the returned information contains a `rate_id` property that can be used\nto generate a label without having to refill in the shipment information repeatedly.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/labels/rates/{{$parameter[\"rate_id\"]}}"
						}
					}
				},
				{
					"name": "Create Label From Shipment",
					"value": "Create Label From Shipment",
					"action": "Purchase Label with Shipment ID",
					"description": "Purchase a label using a shipment ID that has already been created with the desired address and\npackage info.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/labels/shipment/{{$parameter[\"shipment_id\"]}}"
						}
					}
				},
				{
					"name": "Get Label By ID",
					"value": "Get Label By ID",
					"action": "Get Label By ID",
					"description": "Retrieve information for individual labels.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/labels/{{$parameter[\"label_id\"]}}"
						}
					}
				},
				{
					"name": "Create Return Label",
					"value": "Create Return Label",
					"action": "Create a return label",
					"description": "Create a return label",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/labels/{{$parameter[\"label_id\"]}}/return"
						}
					}
				},
				{
					"name": "Get Tracking Log From Label",
					"value": "Get Tracking Log From Label",
					"action": "Get Label Tracking Information",
					"description": "Retrieve the label's tracking information",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/labels/{{$parameter[\"label_id\"]}}/track"
						}
					}
				},
				{
					"name": "Void Label",
					"value": "Void Label",
					"action": "Void a Label By ID",
					"description": "Void a label by ID to get a refund.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v1/labels/{{$parameter[\"label_id\"]}}/void"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v1/labels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Labels"
					],
					"operation": [
						"List Labels"
					]
				}
			}
		},
		{
			"displayName": "Label Status",
			"name": "label_status",
			"description": "Only return labels that are currently in the specified status",
			"default": "processing",
			"type": "options",
			"options": [
				{
					"name": "Processing",
					"value": "processing"
				},
				{
					"name": "Completed",
					"value": "completed"
				},
				{
					"name": "Error",
					"value": "error"
				},
				{
					"name": "Voided",
					"value": "voided"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "label_status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Labels"
					],
					"operation": [
						"List Labels"
					]
				}
			}
		},
		{
			"displayName": "Service Code",
			"name": "service_code",
			"description": "Only return labels for a specific [carrier service](https://www.shipengine.com/docs/shipping/use-a-carrier-service/)",
			"default": "usps_first_class_mail",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "service_code",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Labels"
					],
					"operation": [
						"List Labels"
					]
				}
			}
		},
		{
			"displayName": "Carrier ID",
			"name": "carrier_id",
			"description": "Only return labels for a specific [carrier account](https://www.shipengine.com/docs/carriers/setup/)",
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
						"Labels"
					],
					"operation": [
						"List Labels"
					]
				}
			}
		},
		{
			"displayName": "Tracking Number",
			"name": "tracking_number",
			"description": "Only return labels with a specific tracking number",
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
						"Labels"
					],
					"operation": [
						"List Labels"
					]
				}
			}
		},
		{
			"displayName": "Batch ID",
			"name": "batch_id",
			"description": "Only return labels that were created in a specific [batch](https://www.shipengine.com/docs/labels/bulk/)",
			"default": "se-28529731",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "batch_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Labels"
					],
					"operation": [
						"List Labels"
					]
				}
			}
		},
		{
			"displayName": "Rate ID",
			"name": "rate_id",
			"description": "Rate ID",
			"default": "se-28529731",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "rate_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Labels"
					],
					"operation": [
						"List Labels"
					]
				}
			}
		},
		{
			"displayName": "Shipment ID",
			"name": "shipment_id",
			"description": "Shipment ID",
			"default": "se-28529731",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "shipment_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Labels"
					],
					"operation": [
						"List Labels"
					]
				}
			}
		},
		{
			"displayName": "Warehouse ID",
			"name": "warehouse_id",
			"description": "Only return labels that originate from a specific [warehouse](https://www.shipengine.com/docs/shipping/ship-from-a-warehouse/)",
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
						"Labels"
					],
					"operation": [
						"List Labels"
					]
				}
			}
		},
		{
			"displayName": "Created At Start",
			"name": "created_at_start",
			"description": "Only return labels that were created on or after a specific date/time",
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
						"Labels"
					],
					"operation": [
						"List Labels"
					]
				}
			}
		},
		{
			"displayName": "Created At End",
			"name": "created_at_end",
			"description": "Only return labels that were created on or before a specific date/time",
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
						"Labels"
					],
					"operation": [
						"List Labels"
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
						"Labels"
					],
					"operation": [
						"List Labels"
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
						"Labels"
					],
					"operation": [
						"List Labels"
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
						"Labels"
					],
					"operation": [
						"List Labels"
					]
				}
			}
		},
		{
			"displayName": "Sort By",
			"name": "sort_by",
			"description": "Controls which field the query is sorted by.",
			"default": "created_at",
			"type": "options",
			"options": [
				{
					"name": "Modified At",
					"value": "modified_at"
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
						"Labels"
					],
					"operation": [
						"List Labels"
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
						"Labels"
					],
					"operation": [
						"List Labels"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/labels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Labels"
					],
					"operation": [
						"Create Label"
					]
				}
			}
		},
		{
			"displayName": "Ship From Service Point ID",
			"name": "ship_from_service_point_id",
			"type": "string",
			"default": "614940",
			"description": "A unique identifier for a carrier drop off point where a merchant plans to deliver packages. This will take precedence over a shipment's ship from address.",
			"routing": {
				"send": {
					"property": "ship_from_service_point_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Labels"
					],
					"operation": [
						"Create Label"
					]
				}
			}
		},
		{
			"displayName": "Ship To Service Point ID",
			"name": "ship_to_service_point_id",
			"type": "string",
			"default": "614940",
			"description": "A unique identifier for a carrier service point where the shipment will be delivered by the carrier. This will take precedence over a shipment's ship to address.",
			"routing": {
				"send": {
					"property": "ship_to_service_point_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Labels"
					],
					"operation": [
						"Create Label"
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
						"Labels"
					],
					"operation": [
						"Create Label"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/labels/external_shipment_id/{external_shipment_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Labels"
					],
					"operation": [
						"Get Label By External Shipment ID"
					]
				}
			}
		},
		{
			"displayName": "Label Download Type",
			"name": "label_download_type",
			"default": "url",
			"type": "options",
			"description": "There are two different ways to [download a label](https://www.shipengine.com/docs/labels/downloading/):\n\n|Label Download Type | Description\n|--------------------|------------------------------\n|`url`               |You will receive a URL, which you can use to download the label in a separate request. The URL will remain valid for 90 days.<br><br>This is the default if `label_download_type` is unspecified.\n|`inline`            |You will receive the Base64-encoded label as part of the response. No need for a second request to download the label.\n",
			"options": [
				{
					"name": "URL",
					"value": "url"
				},
				{
					"name": "Inline",
					"value": "inline"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "label_download_type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Labels"
					],
					"operation": [
						"Get Label By External Shipment ID"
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
						"Labels"
					],
					"operation": [
						"Get Label By External Shipment ID"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/labels/rates/{rate_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Labels"
					],
					"operation": [
						"Create Label From Rate"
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
						"Labels"
					],
					"operation": [
						"Create Label From Rate"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/labels/shipment/{shipment_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Labels"
					],
					"operation": [
						"Create Label From Shipment"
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
						"Labels"
					],
					"operation": [
						"Create Label From Shipment"
					]
				}
			}
		},
		{
			"displayName": "Label Download Type",
			"name": "label_download_type",
			"type": "options",
			"default": "url",
			"description": "There are two different ways to [download a label](https://www.shipengine.com/docs/labels/downloading/):\n\n|Label Download Type | Description\n|--------------------|------------------------------\n|`url`               |You will receive a URL, which you can use to download the label in a separate request. The URL will remain valid for 90 days.<br><br>This is the default if `label_download_type` is unspecified.\n|`inline`            |You will receive the Base64-encoded label as part of the response. No need for a second request to download the label.\n",
			"options": [
				{
					"name": "URL",
					"value": "url"
				},
				{
					"name": "Inline",
					"value": "inline"
				}
			],
			"routing": {
				"send": {
					"property": "label_download_type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Labels"
					],
					"operation": [
						"Create Label From Shipment"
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
						"Labels"
					],
					"operation": [
						"Create Label From Shipment"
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
						"Labels"
					],
					"operation": [
						"Create Label From Shipment"
					]
				}
			}
		},
		{
			"displayName": "Validate Address",
			"name": "validate_address",
			"type": "options",
			"default": "no_validation",
			"description": "The possible validate address values",
			"options": [
				{
					"name": "No Validation",
					"value": "no_validation"
				},
				{
					"name": "Validate Only",
					"value": "validate_only"
				},
				{
					"name": "Validate And Clean",
					"value": "validate_and_clean"
				}
			],
			"routing": {
				"send": {
					"property": "validate_address",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Labels"
					],
					"operation": [
						"Create Label From Shipment"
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
						"Labels"
					],
					"operation": [
						"Create Label From Shipment"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/labels/{label_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Labels"
					],
					"operation": [
						"Get Label By ID"
					]
				}
			}
		},
		{
			"displayName": "Label Download Type",
			"name": "label_download_type",
			"default": "url",
			"type": "options",
			"description": "There are two different ways to [download a label](https://www.shipengine.com/docs/labels/downloading/):\n\n|Label Download Type | Description\n|--------------------|------------------------------\n|`url`               |You will receive a URL, which you can use to download the label in a separate request. The URL will remain valid for 90 days.<br><br>This is the default if `label_download_type` is unspecified.\n|`inline`            |You will receive the Base64-encoded label as part of the response. No need for a second request to download the label.\n",
			"options": [
				{
					"name": "URL",
					"value": "url"
				},
				{
					"name": "Inline",
					"value": "inline"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "label_download_type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Labels"
					],
					"operation": [
						"Get Label By ID"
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
						"Labels"
					],
					"operation": [
						"Get Label By ID"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/labels/{label_id}/return",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Labels"
					],
					"operation": [
						"Create Return Label"
					]
				}
			}
		},
		{
			"displayName": "Charge Event",
			"name": "charge_event",
			"type": "options",
			"default": "carrier_default",
			"description": "Determines when the user's account will be charged for the label.",
			"options": [
				{
					"name": "Carrier Default",
					"value": "carrier_default"
				},
				{
					"name": "On Creation",
					"value": "on_creation"
				},
				{
					"name": "On Carrier Acceptance",
					"value": "on_carrier_acceptance"
				}
			],
			"routing": {
				"send": {
					"property": "charge_event",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Labels"
					],
					"operation": [
						"Create Return Label"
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
						"Labels"
					],
					"operation": [
						"Create Return Label"
					]
				}
			}
		},
		{
			"displayName": "Label Download Type",
			"name": "label_download_type",
			"type": "options",
			"default": "url",
			"description": "There are two different ways to [download a label](https://www.shipengine.com/docs/labels/downloading/):\n\n|Label Download Type | Description\n|--------------------|------------------------------\n|`url`               |You will receive a URL, which you can use to download the label in a separate request. The URL will remain valid for 90 days.<br><br>This is the default if `label_download_type` is unspecified.\n|`inline`            |You will receive the Base64-encoded label as part of the response. No need for a second request to download the label.\n",
			"options": [
				{
					"name": "URL",
					"value": "url"
				},
				{
					"name": "Inline",
					"value": "inline"
				}
			],
			"routing": {
				"send": {
					"property": "label_download_type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Labels"
					],
					"operation": [
						"Create Return Label"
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
						"Labels"
					],
					"operation": [
						"Create Return Label"
					]
				}
			}
		},
		{
			"displayName": "Label Image ID",
			"name": "label_image_id",
			"type": "string",
			"default": "img_DtBXupDBxREpHnwEXhTfgK",
			"description": "Used to identify an image resource.",
			"routing": {
				"send": {
					"property": "label_image_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Labels"
					],
					"operation": [
						"Create Return Label"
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
						"Labels"
					],
					"operation": [
						"Create Return Label"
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
						"Labels"
					],
					"operation": [
						"Create Return Label"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/labels/{label_id}/track",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Labels"
					],
					"operation": [
						"Get Tracking Log From Label"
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
						"Labels"
					],
					"operation": [
						"Get Tracking Log From Label"
					]
				}
			}
		},
		{
			"displayName": "PUT /v1/labels/{label_id}/void",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Labels"
					],
					"operation": [
						"Void Label"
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
						"Labels"
					],
					"operation": [
						"Void Label"
					]
				}
			}
		},
];
