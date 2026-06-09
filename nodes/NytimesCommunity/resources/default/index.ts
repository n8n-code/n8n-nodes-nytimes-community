import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "GET User Content By Date JSON",
					"value": "GET User Content By Date JSON",
					"action": "Comments by Date",
					"description": "Comments by Date",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/user-content/by-date.json"
						}
					}
				},
				{
					"name": "GET User Content Recent JSON",
					"value": "GET User Content Recent JSON",
					"action": "Recent User Comments",
					"description": "Recent User Comments",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/user-content/recent.json"
						}
					}
				},
				{
					"name": "GET User Content URL JSON",
					"value": "GET User Content URL JSON",
					"action": "Comments by URL",
					"description": "Comments by URL",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/user-content/url.json"
						}
					}
				},
				{
					"name": "GET User Content User JSON",
					"value": "GET User Content User JSON",
					"action": "Comments by User",
					"description": "Comments by User",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/user-content/user.json"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /user-content/by-date.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET User Content By Date JSON"
					]
				}
			}
		},
		{
			"displayName": "Date",
			"name": "date",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET User Content By Date JSON"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "security_api_key",
			"type": "string",
			"default": "",
			"description": "API key for api-key (query: api-key)",
			"required": false,
			"routing": {
				"send": {
					"type": "query",
					"property": "api-key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET User Content By Date JSON"
					]
				}
			}
		},
		{
			"displayName": "GET /user-content/recent.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET User Content Recent JSON"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "security_api_key",
			"type": "string",
			"default": "",
			"description": "API key for api-key (query: api-key)",
			"required": false,
			"routing": {
				"send": {
					"type": "query",
					"property": "api-key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET User Content Recent JSON"
					]
				}
			}
		},
		{
			"displayName": "GET /user-content/url.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET User Content URL JSON"
					]
				}
			}
		},
		{
			"displayName": "URL",
			"name": "url",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "url",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET User Content URL JSON"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "security_api_key",
			"type": "string",
			"default": "",
			"description": "API key for api-key (query: api-key)",
			"required": false,
			"routing": {
				"send": {
					"type": "query",
					"property": "api-key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET User Content URL JSON"
					]
				}
			}
		},
		{
			"displayName": "GET /user-content/user.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET User Content User JSON"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userID",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "userID",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET User Content User JSON"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "security_api_key",
			"type": "string",
			"default": "",
			"description": "API key for api-key (query: api-key)",
			"required": false,
			"routing": {
				"send": {
					"type": "query",
					"property": "api-key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET User Content User JSON"
					]
				}
			}
		},
];
