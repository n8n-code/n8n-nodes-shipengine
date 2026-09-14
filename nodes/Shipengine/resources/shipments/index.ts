import type { INodeProperties } from 'n8n-workflow';

export const shipmentsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Shipments"
					]
				}
			},
			"options": [
				{
					"name": "List Shipments",
					"value": "List Shipments",
					"action": "List Shipments",
					"description": "Get list of Shipments",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/shipments"
						}
					}
				},
				{
					"name": "Create Shipments",
					"value": "Create Shipments",
					"action": "Create Shipments",
					"description": "Create one or multiple shipments.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/shipments"
						}
					}
				},
				{
					"name": "Get Shipment By External ID",
					"value": "Get Shipment By External ID",
					"action": "Get Shipment By External ID",
					"description": "Query Shipments created using your own custom ID convention using this endpint",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/shipments/external_shipment_id/{{$parameter[\"external_shipment_id\"]}}"
						}
					}
				},
				{
					"name": "Parse Shipment",
					"value": "Parse Shipment",
					"action": "Parse shipping info",
					"description": "The shipment-recognition API makes it easy for you to extract shipping data from unstructured text, including people's names, addresses, package weights and dimensions, insurance and delivery requirements, and more.\n\nData often enters your system as unstructured text (for example: emails, SMS messages, support tickets, or other documents). ShipEngine's shipment-recognition API helps you extract meaningful, structured data from this unstructured text. The parsed shipment data is returned in the same structure that's used for other ShipEngine APIs, so you can easily use the parsed data to create a shipping label.\n\n> **Note:** Shipment recognition is currently supported for the United States, Canada, Australia, New Zealand, the United Kingdom, and Ireland.\n",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v1/shipments/recognize"
						}
					}
				},
				{
					"name": "Get Shipment By ID",
					"value": "Get Shipment By ID",
					"action": "Get Shipment By ID",
					"description": "Get an individual shipment based on its ID",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/shipments/{{$parameter[\"shipment_id\"]}}"
						}
					}
				},
				{
					"name": "Update Shipment",
					"value": "Update Shipment",
					"action": "Update Shipment By ID",
					"description": "Update a shipment object based on its ID",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v1/shipments/{{$parameter[\"shipment_id\"]}}"
						}
					}
				},
				{
					"name": "Cancel Shipments",
					"value": "Cancel Shipments",
					"action": "Cancel a Shipment",
					"description": "Mark a shipment cancelled, if it is no longer needed or being used by your organized. Any label associated with the shipment needs to be voided first\nAn example use case would be if a batch label creation job is going to run at a set time and only queries `pending` shipments. Marking a shipment as cancelled\nwould remove it from this process\n",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v1/shipments/{{$parameter[\"shipment_id\"]}}/cancel"
						}
					}
				},
				{
					"name": "List Shipment Rates",
					"value": "List Shipment Rates",
					"action": "Get Shipment Rates",
					"description": "Get Rates for the shipment information associated with the shipment ID",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/shipments/{{$parameter[\"shipment_id\"]}}/rates"
						}
					}
				},
				{
					"name": "Untag Shipment",
					"value": "Untag Shipment",
					"action": "Remove Tag from Shipment",
					"description": "Remove an existing tag from the Shipment object",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/shipments/{{$parameter[\"shipment_id\"]}}/tags/{{$parameter[\"tag_name\"]}}"
						}
					}
				},
				{
					"name": "Tag Shipment",
					"value": "Tag Shipment",
					"action": "Add Tag to Shipment",
					"description": "Add a tag to the shipment object",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/shipments/{{$parameter[\"shipment_id\"]}}/tags/{{$parameter[\"tag_name\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v1/shipments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Shipments"
					],
					"operation": [
						"List Shipments"
					]
				}
			}
		},
		{
			"displayName": "Shipment Status",
			"name": "shipment_status",
			"default": "pending",
			"type": "options",
			"description": "The possible shipment status values",
			"options": [
				{
					"name": "Pending",
					"value": "pending"
				},
				{
					"name": "Processing",
					"value": "processing"
				},
				{
					"name": "Label Purchased",
					"value": "label_purchased"
				},
				{
					"name": "Cancelled",
					"value": "cancelled"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "shipment_status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Shipments"
					],
					"operation": [
						"List Shipments"
					]
				}
			}
		},
		{
			"displayName": "Batch ID",
			"name": "batch_id",
			"description": "Batch ID",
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
						"Shipments"
					],
					"operation": [
						"List Shipments"
					]
				}
			}
		},
		{
			"displayName": "Tag",
			"name": "tag",
			"description": "Search for shipments based on the custom tag added to the shipment object",
			"default": "Letters_to_santa",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tag",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Shipments"
					],
					"operation": [
						"List Shipments"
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
						"Shipments"
					],
					"operation": [
						"List Shipments"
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
						"Shipments"
					],
					"operation": [
						"List Shipments"
					]
				}
			}
		},
		{
			"displayName": "Modified At Start",
			"name": "modified_at_start",
			"description": "Used to create a filter for when a resource was modified (ex. A shipment that was modified after a certain time)",
			"default": "2019-03-12T19:24:13.657Z",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "modified_at_start",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Shipments"
					],
					"operation": [
						"List Shipments"
					]
				}
			}
		},
		{
			"displayName": "Modified At End",
			"name": "modified_at_end",
			"description": "Used to create a filter for when a resource was modified (ex. A shipment that was modified before a certain time)",
			"default": "2019-03-12T19:24:13.657Z",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "modified_at_end",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Shipments"
					],
					"operation": [
						"List Shipments"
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
						"Shipments"
					],
					"operation": [
						"List Shipments"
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
						"Shipments"
					],
					"operation": [
						"List Shipments"
					]
				}
			}
		},
		{
			"displayName": "Sales Order ID",
			"name": "sales_order_id",
			"description": "Sales Order ID",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "sales_order_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Shipments"
					],
					"operation": [
						"List Shipments"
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
						"Shipments"
					],
					"operation": [
						"List Shipments"
					]
				}
			}
		},
		{
			"displayName": "Sort By",
			"name": "sort_by",
			"default": "modified_at",
			"type": "options",
			"description": "The possible shipments sort by values",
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
						"Shipments"
					],
					"operation": [
						"List Shipments"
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
						"Shipments"
					],
					"operation": [
						"List Shipments"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/shipments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Shipments"
					],
					"operation": [
						"Create Shipments"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Shipments",
			"name": "shipments",
			"type": "json",
			"default": "[\n  {\n    \"advanced_options\": {\n      \"bill_to_account\": null,\n      \"bill_to_country_code\": \"CA\",\n      \"bill_to_postal_code\": null,\n      \"collect_on_delivery\": {\n        \"payment_amount\": {}\n      },\n      \"contains_alcohol\": false,\n      \"custom_field1\": null,\n      \"custom_field2\": null,\n      \"custom_field3\": null,\n      \"delivered_duty_paid\": false,\n      \"dry_ice\": false,\n      \"dry_ice_weight\": {},\n      \"fedex_freight\": {},\n      \"freight_class\": 77.5,\n      \"non_machinable\": false,\n      \"saturday_delivery\": false,\n      \"shipper_release\": null,\n      \"third_party_consignee\": false,\n      \"use_ups_ground_freight_pricing\": null\n    },\n    \"carrier_id\": \"se-28529731\",\n    \"created_at\": \"2018-09-23T15:00:00.000Z\",\n    \"customs\": {\n      \"customs_items\": []\n    },\n    \"items\": [],\n    \"modified_at\": {},\n    \"origin_type\": {},\n    \"packages\": [\n      {\n        \"content_description\": \"Hand knitted wool socks\",\n        \"dimensions\": {\n          \"height\": 0,\n          \"length\": 0,\n          \"width\": 0\n        },\n        \"form_download\": {\n          \"href\": \"http://api.shipengine.com/v1/labels/se-28529731\"\n        },\n        \"insured_value\": {\n          \"currency\": {}\n        },\n        \"label_download\": {\n          \"href\": {},\n          \"pdf\": {},\n          \"png\": {},\n          \"zpl\": {}\n        },\n        \"label_messages\": {\n          \"reference1\": null,\n          \"reference2\": null,\n          \"reference3\": null\n        },\n        \"package_code\": \"small_flat_rate_box\",\n        \"package_id\": {},\n        \"tracking_number\": \"1Z932R800392060079\",\n        \"weight\": {}\n      }\n    ],\n    \"return_to\": {\n      \"address_line1\": \"1999 Bishop Grandin Blvd.\",\n      \"address_line2\": \"Unit 408\",\n      \"address_line3\": \"Building #7\",\n      \"city_locality\": \"Winnipeg\",\n      \"company_name\": \"The Home Depot\",\n      \"country_code\": {},\n      \"email\": \"example@example.com\",\n      \"name\": \"John Doe\",\n      \"phone\": \"+1 204-253-9411 ext. 123\",\n      \"postal_code\": \"78756-3717\",\n      \"state_province\": \"Manitoba\"\n    },\n    \"service_code\": \"usps_first_class_mail\",\n    \"ship_date\": \"2018-09-23T00:00:00.000Z\",\n    \"ship_from\": {},\n    \"ship_to\": {},\n    \"shipment_id\": {},\n    \"tags\": [],\n    \"tax_identifiers\": [\n      {}\n    ],\n    \"total_weight\": {},\n    \"warehouse_id\": {}\n  }\n]",
			"description": "An array of shipments to be created.",
			"routing": {
				"send": {
					"property": "shipments",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Shipments"
					],
					"operation": [
						"Create Shipments"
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
						"Shipments"
					],
					"operation": [
						"Create Shipments"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/shipments/external_shipment_id/{external_shipment_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Shipments"
					],
					"operation": [
						"Get Shipment By External ID"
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
						"Shipments"
					],
					"operation": [
						"Get Shipment By External ID"
					]
				}
			}
		},
		{
			"displayName": "PUT /v1/shipments/recognize",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Shipments"
					],
					"operation": [
						"Parse Shipment"
					]
				}
			}
		},
		{
			"displayName": "Shipment",
			"name": "shipment",
			"type": "json",
			"default": "{\n  \"advanced_options\": {\n    \"bill_to_account\": null,\n    \"bill_to_country_code\": \"CA\",\n    \"bill_to_postal_code\": null,\n    \"collect_on_delivery\": {\n      \"payment_amount\": {}\n    },\n    \"contains_alcohol\": false,\n    \"custom_field1\": null,\n    \"custom_field2\": null,\n    \"custom_field3\": null,\n    \"delivered_duty_paid\": false,\n    \"dry_ice\": false,\n    \"dry_ice_weight\": {},\n    \"fedex_freight\": {},\n    \"freight_class\": 77.5,\n    \"non_machinable\": false,\n    \"saturday_delivery\": false,\n    \"shipper_release\": null,\n    \"third_party_consignee\": false,\n    \"use_ups_ground_freight_pricing\": null\n  },\n  \"carrier_id\": \"se-28529731\",\n  \"created_at\": \"2018-09-23T15:00:00.000Z\",\n  \"customs\": {\n    \"customs_items\": []\n  },\n  \"items\": [],\n  \"modified_at\": {},\n  \"origin_type\": {},\n  \"packages\": [\n    {\n      \"content_description\": \"Hand knitted wool socks\",\n      \"dimensions\": {\n        \"height\": 0,\n        \"length\": 0,\n        \"width\": 0\n      },\n      \"form_download\": {\n        \"href\": \"http://api.shipengine.com/v1/labels/se-28529731\"\n      },\n      \"insured_value\": {\n        \"currency\": {}\n      },\n      \"label_download\": {\n        \"href\": {},\n        \"pdf\": {},\n        \"png\": {},\n        \"zpl\": {}\n      },\n      \"label_messages\": {\n        \"reference1\": null,\n        \"reference2\": null,\n        \"reference3\": null\n      },\n      \"package_code\": \"small_flat_rate_box\",\n      \"package_id\": {},\n      \"tracking_number\": \"1Z932R800392060079\",\n      \"weight\": {}\n    }\n  ],\n  \"return_to\": {\n    \"address_line1\": \"1999 Bishop Grandin Blvd.\",\n    \"address_line2\": \"Unit 408\",\n    \"address_line3\": \"Building #7\",\n    \"city_locality\": \"Winnipeg\",\n    \"company_name\": \"The Home Depot\",\n    \"country_code\": {},\n    \"email\": \"example@example.com\",\n    \"name\": \"John Doe\",\n    \"phone\": \"+1 204-253-9411 ext. 123\",\n    \"postal_code\": \"78756-3717\",\n    \"state_province\": \"Manitoba\"\n  },\n  \"service_code\": \"usps_first_class_mail\",\n  \"ship_date\": \"2018-09-23T00:00:00.000Z\",\n  \"ship_from\": {},\n  \"ship_to\": {},\n  \"shipment_id\": {},\n  \"tags\": [],\n  \"tax_identifiers\": [\n    {}\n  ],\n  \"total_weight\": {},\n  \"warehouse_id\": {}\n}",
			"description": "The information necessary to ship a package, such as the origin, the destination, the carrier service, and the package dimensions and weight.\n",
			"routing": {
				"send": {
					"property": "shipment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Shipments"
					],
					"operation": [
						"Parse Shipment"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Text",
			"name": "text",
			"type": "string",
			"default": "I have a 4oz package that's 5x10x14in, and I need to ship it to Margie McMiller at 3800 North Lamar suite 200 in austin, tx 78652. Please send it via USPS first class and require an adult signature. It also needs to be insured for $400.\n",
			"description": "The unstructured text that contains shipping-related entities",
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
						"Shipments"
					],
					"operation": [
						"Parse Shipment"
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
						"Shipments"
					],
					"operation": [
						"Parse Shipment"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/shipments/{shipment_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Shipments"
					],
					"operation": [
						"Get Shipment By ID"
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
						"Shipments"
					],
					"operation": [
						"Get Shipment By ID"
					]
				}
			}
		},
		{
			"displayName": "PUT /v1/shipments/{shipment_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Shipments"
					],
					"operation": [
						"Update Shipment"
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
						"Shipments"
					],
					"operation": [
						"Update Shipment"
					]
				}
			}
		},
		{
			"displayName": "PUT /v1/shipments/{shipment_id}/cancel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Shipments"
					],
					"operation": [
						"Cancel Shipments"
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
						"Shipments"
					],
					"operation": [
						"Cancel Shipments"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/shipments/{shipment_id}/rates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Shipments"
					],
					"operation": [
						"List Shipment Rates"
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
						"Shipments"
					],
					"operation": [
						"List Shipment Rates"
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
						"Shipments"
					],
					"operation": [
						"List Shipment Rates"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/shipments/{shipment_id}/tags/{tag_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Shipments"
					],
					"operation": [
						"Untag Shipment"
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
						"Shipments"
					],
					"operation": [
						"Untag Shipment"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/shipments/{shipment_id}/tags/{tag_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Shipments"
					],
					"operation": [
						"Tag Shipment"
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
						"Shipments"
					],
					"operation": [
						"Tag Shipment"
					]
				}
			}
		},
];
