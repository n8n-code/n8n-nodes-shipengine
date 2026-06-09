# @n8n-dev/n8n-nodes-shipengine

![shipengine Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-shipengine.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-shipengine)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing shipengine API integrations by hand.**

Every time you connect n8n to shipengine, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to shipengine took 5 minutes, not half a day?**

This node gives you **18+ resources** out of the box: **Addresses**, **Batches**, **Carrier Accounts**, **Carriers**, **Downloads**, and 13 more: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-shipengine
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-shipengine`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **shipengine API** → paste your API key
3. Drag the **shipengine** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Addresses</b> (2 operations)</summary>

- Put Parse an address
- Post Validate An Address

</details>

<details>
<summary><b>Batches</b> (10 operations)</summary>

- Get List Batches
- Post Create A Batch
- Get Batch By External ID
- Delete Batch By ID
- Get Batch By ID
- Put Update Batch By ID
- Post Add to a Batch
- Get Batch Errors
- Post Process Batch ID Labels
- Post Remove From Batch

</details>

<details>
<summary><b>Carrier Accounts</b> (4 operations)</summary>

- Post Connect a carrier account
- Delete Disconnect a carrier
- Get carrier settings
- Put Update carrier settings

</details>

<details>
<summary><b>Carriers</b> (6 operations)</summary>

- Get List Carriers
- Get Carrier By ID
- Put Add Funds To Carrier
- Get Carrier Options
- Get List Carrier Package Types
- Get List Carrier Services

</details>

<details>
<summary><b>Downloads</b> (1 operations)</summary>

- Get Download File

</details>

<details>
<summary><b>Insurance</b> (4 operations)</summary>

- Delete Disconnect a Shipsurance Account
- Post Connect a Shipsurance Account
- Patch Add Funds To Insurance
- Get Insurance Funds Balance

</details>

<details>
<summary><b>Labels</b> (9 operations)</summary>

- Get List labels
- Post Purchase Label
- Get Label By External Shipment ID
- Post Purchase Label with Rate ID
- Post Purchase Label with Shipment ID
- Get Label By ID
- Post Create a return label
- Get Label Tracking Information
- Put Void a Label By ID

</details>

<details>
<summary><b>Manifests</b> (4 operations)</summary>

- Get List Manifests
- Post Create Manifest
- Get Manifest Request By ID
- Get Manifest By ID

</details>

<details>
<summary><b>Package Pickups</b> (4 operations)</summary>

- Get List Scheduled Pickups
- Post Schedule a Pickup
- Delete a Scheduled Pickup
- Get Pickup By ID

</details>

<details>
<summary><b>Package Types</b> (5 operations)</summary>

- Get List Custom Package Types
- Post Create Custom Package Type
- Delete A Custom Package By ID
- Get Custom Package Type By ID
- Put Update Custom Package Type By ID

</details>

<details>
<summary><b>Rates</b> (4 operations)</summary>

- Post Get Shipping Rates
- Post Get Bulk Rates
- Post Estimate Rates
- Get Rate By ID

</details>

<details>
<summary><b>Service Points</b> (2 operations)</summary>

- Post List Service Points
- Get Service Point By ID

</details>

<details>
<summary><b>Shipments</b> (10 operations)</summary>

- Get List Shipments
- Post Create Shipments
- Get Shipment By External ID
- Put Parse shipping info
- Get Shipment By ID
- Put Update Shipment By ID
- Put Cancel a Shipment
- Get Shipment Rates
- Delete Remove Tag from Shipment
- Post Add Tag to Shipment

</details>

<details>
<summary><b>Tags</b> (4 operations)</summary>

- Get Tags
- Delete Tag
- Post Create a New Tag
- Put Update Tag Name

</details>

<details>
<summary><b>Tokens</b> (1 operations)</summary>

- Post Get Ephemeral Token

</details>

<details>
<summary><b>Tracking</b> (3 operations)</summary>

- Get Tracking Information
- Post Start Tracking a Package
- Post Stop Tracking a Package

</details>

<details>
<summary><b>Warehouses</b> (6 operations)</summary>

- Get List Warehouses
- Post Create Warehouse
- Delete Warehouse By ID
- Get Warehouse By ID
- Put Update Warehouse By ID
- Put Update Warehouse Settings

</details>

<details>
<summary><b>Webhooks</b> (5 operations)</summary>

- Get List Webhooks
- Post Create a WEBHOOK
- Delete WEBHOOK By ID
- Get WEBHOOK By ID
- Put Update a WEBHOOK

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from shipengine docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official shipengine OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **shipengine** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the shipengine API updates, this node updates too.

---

## Support This Project

If this node saved you hours of work, consider supporting continued development, new APIs, better error handling, and faster updates.

[![Keep It Moving.](https://crypto-donate.insidexofficial.workers.dev/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0/badge)](https://n8n-code.github.io/membership/#/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0)

---

## License

MIT © [kelvinzer0](https://github.com/n8n-code)
