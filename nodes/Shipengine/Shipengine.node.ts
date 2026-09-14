import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { addressesDescription } from './resources/addresses';
import { batchesDescription } from './resources/batches';
import { carrierAccountsDescription } from './resources/carrier-accounts';
import { carriersDescription } from './resources/carriers';
import { downloadsDescription } from './resources/downloads';
import { insuranceDescription } from './resources/insurance';
import { labelsDescription } from './resources/labels';
import { manifestsDescription } from './resources/manifests';
import { packagePickupsDescription } from './resources/package-pickups';
import { packageTypesDescription } from './resources/package-types';
import { ratesDescription } from './resources/rates';
import { servicePointsDescription } from './resources/service-points';
import { shipmentsDescription } from './resources/shipments';
import { tagsDescription } from './resources/tags';
import { tokensDescription } from './resources/tokens';
import { trackingDescription } from './resources/tracking';
import { warehousesDescription } from './resources/warehouses';
import { webhooksDescription } from './resources/webhooks';

export class Shipengine implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Shipengine',
                name: 'N8nDevShipengine',
                icon: { light: 'file:./shipengine.svg', dark: 'file:./shipengine.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'ShipEngine REST API manages shipping needs, abstracting carrier API complexities.',
                defaults: { name: 'Shipengine' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevShipengineApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Addresses",
					"value": "Addresses",
					"description": "No matter your shipping volume, failed deliveries and address change surcharges cut into your bottom line and damage perception with customers. Our address validation services ensure your packages make it to the right place the first time. [Learn how to leverage our address validation services here.](https://www.shipengine.com/docs/addresses/validation/)\n\nShipEngine supports address validation for virtually every country on Earth, including the United States, Canada, Great Britain, Australia, Germany, France, Norway, Spain, Sweden, Israel, Italy, and over 160 others.\n"
				},
				{
					"name": "Batches",
					"value": "Batches",
					"description": "batches\n"
				},
				{
					"name": "Carrier Accounts",
					"value": "Carrier Accounts",
					"description": "carrier accounts\n"
				},
				{
					"name": "Carriers",
					"value": "Carriers",
					"description": "carriers\n"
				},
				{
					"name": "Downloads",
					"value": "Downloads",
					"description": "downloads\n"
				},
				{
					"name": "Insurance",
					"value": "Insurance",
					"description": "insurance\n"
				},
				{
					"name": "Labels",
					"value": "Labels",
					"description": "Print shipping labels for any of the top global carriers in minutes—instead of weeks. Simply [connect your existing carrier accounts](https://www.shipengine.com/docs/carriers/setup/) in the API dashboard, and then [begin creating labels](https://www.shipengine.com/docs/shipping/use-a-carrier-service/).\n"
				},
				{
					"name": "Manifests",
					"value": "Manifests",
					"description": "manifests\n"
				},
				{
					"name": "Package Pickups",
					"value": "Package Pickups",
					"description": "Scheduled package pickups"
				},
				{
					"name": "Package Types",
					"value": "Package Types",
					"description": "custom package types\n"
				},
				{
					"name": "Rates",
					"value": "Rates",
					"description": "Make sure you ship as cost-effectively as possible by [quickly comparing rates](https://www.shipengine.com/docs/rates/) using the ShipEngine Rates API. As long as you have the carrier connected to your account, you'll be able to see and compare different rates and services.\n"
				},
				{
					"name": "Service Points",
					"value": "Service Points",
					"description": ""
				},
				{
					"name": "Shipments",
					"value": "Shipments",
					"description": "Shipments are at the center of the ShipEngine API.  A shipment is the first step in [creating a shipping label](https://www.shipengine.com/docs/labels/create-a-label/), or [creating a manifest](https://www.shipengine.com/docs/shipping/manifests/).  It's also essential for [getting shipping rates](https://www.shipengine.com/docs/rates/).\n"
				},
				{
					"name": "Tags",
					"value": "Tags",
					"description": "tags\n"
				},
				{
					"name": "Tokens",
					"value": "Tokens",
					"description": ""
				},
				{
					"name": "Tracking",
					"value": "Tracking",
					"description": "[Track packages](https://www.shipengine.com/docs/tracking/) across any of our 20+ supported carrier accounts and create tracking events to keep your customers up-to-date. Easily integrate real-time tracking information for shipments into your app, email, or SMS.\n"
				},
				{
					"name": "Warehouses",
					"value": "Warehouses",
					"description": "warehouses\n"
				},
				{
					"name": "Webhooks",
					"value": "Webhooks",
					"description": "[Webhooks](https://www.shipengine.com/docs/tracking/webhooks/) are a powerful feature of ShipEngine that can save you from sending repeated polling requests to check on the state of something.  With webhooks, ShipEngine will automatically contact your servers when the stage changes.  This can include [parcel tracking](https://www.shipengine.com/docs/tracking/) events, notification of the completion of a [batch operation](https://www.shipengine.com/docs/labels/bulk/),  or new [salses orders](https://www.shipengine.com/docs/orders/).\n"
				}
			],
			"default": ""
		},
		...addressesDescription,
		...batchesDescription,
		...carrierAccountsDescription,
		...carriersDescription,
		...downloadsDescription,
		...insuranceDescription,
		...labelsDescription,
		...manifestsDescription,
		...packagePickupsDescription,
		...packageTypesDescription,
		...ratesDescription,
		...servicePointsDescription,
		...shipmentsDescription,
		...tagsDescription,
		...tokensDescription,
		...trackingDescription,
		...warehousesDescription,
		...webhooksDescription
                ],
        };
}
