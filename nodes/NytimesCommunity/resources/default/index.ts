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
					"name": "GET User Content By Date Json",
					"value": "GET User Content By Date Json",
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
					"name": "GET User Content Recent Json",
					"value": "GET User Content Recent Json",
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
					"name": "GET User Content Url Json",
					"value": "GET User Content Url Json",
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
					"name": "GET User Content User Json",
					"value": "GET User Content User Json",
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
						"GET User Content By Date Json"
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
						"GET User Content By Date Json"
					]
				}
			}
		},
		{
			"displayName": "Api Key",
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
						"GET User Content By Date Json"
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
						"GET User Content Recent Json"
					]
				}
			}
		},
		{
			"displayName": "Api Key",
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
						"GET User Content Recent Json"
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
						"GET User Content Url Json"
					]
				}
			}
		},
		{
			"displayName": "Url",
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
						"GET User Content Url Json"
					]
				}
			}
		},
		{
			"displayName": "Api Key",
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
						"GET User Content Url Json"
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
						"GET User Content User Json"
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
						"GET User Content User Json"
					]
				}
			}
		},
		{
			"displayName": "Api Key",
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
						"GET User Content User Json"
					]
				}
			}
		},
];
