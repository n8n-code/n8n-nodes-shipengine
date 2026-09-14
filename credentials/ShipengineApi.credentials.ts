import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ShipengineApi implements ICredentialType {
        name = 'N8nDevShipengineApi';

        displayName = 'Shipengine API';

        icon: Icon = { light: 'file:../nodes/Shipengine/shipengine.svg', dark: 'file:../nodes/Shipengine/shipengine.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://api.shipengine.com',
                        required: true,
                        placeholder: 'https://api.shipengine.com',
                        description: 'The base URL of your Shipengine API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'API-Key': '={{$credentials.apiKey}}',
                        },
                },
        };


}
