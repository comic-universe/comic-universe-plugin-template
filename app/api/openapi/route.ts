import { NextResponse } from 'next/server'
import packageJson from '../../../package.json'

const openApiDocument = {
  openapi: '3.0.3',
  info: {
    title: 'Comic Universe Plugin Template API',
    version: packageJson.version,
    description: 'HTTP API a Comic Universe 3 plugin exposes.'
  },
  servers: [{ url: '/' }],
  paths: {
    '/api/getList': {
      post: {
        tags: ['Comics'],
        summary: 'Get default comics list',
        responses: {
          '200': {
            description: 'List of comics',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: { $ref: '#/components/schemas/Comic' }
                }
              }
            }
          }
        }
      }
    },
    '/api/search': {
      post: {
        tags: ['Comics'],
        summary: 'Search comics by name',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['search'],
                properties: {
                  search: { type: 'string', example: 'batman' }
                }
              }
            }
          }
        },
        responses: {
          '200': {
            description: 'List of comics',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: { $ref: '#/components/schemas/Comic' }
                }
              }
            }
          }
        }
      }
    },
    '/api/getDetails': {
      post: {
        tags: ['Comics'],
        summary: 'Get comic details by site id',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['siteId'],
                properties: {
                  siteId: { type: 'string', example: '123' }
                }
              }
            }
          }
        },
        responses: {
          '200': {
            description: 'Comic details',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ComicDetails' }
              }
            }
          }
        }
      }
    },
    '/api/getChapters': {
      post: {
        tags: ['Chapters'],
        summary: 'Get comic chapters',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['siteId'],
                properties: {
                  siteId: { type: 'string', example: '123' }
                }
              }
            }
          }
        },
        responses: {
          '200': {
            description: 'List of chapters',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: { $ref: '#/components/schemas/Chapter' }
                }
              }
            }
          }
        }
      }
    },
    '/api/getPages': {
      post: {
        tags: ['Chapters'],
        summary: 'Get pages for a chapter',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  chapter: {
                    type: 'object',
                    properties: {
                      pages: {
                        description: 'JSON string or array of pages',
                        oneOf: [{ type: 'string' }, { type: 'array', items: { type: 'object' } }]
                      }
                    }
                  },
                  siteLink: { type: 'string' }
                }
              }
            }
          }
        },
        responses: {
          '200': {
            description: 'List of pages',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: { $ref: '#/components/schemas/Page' }
                }
              }
            }
          }
        }
      }
    },
    '/api/getFiles': {
      post: {
        tags: ['Chapters'],
        summary: 'Where the file of a chapter is (only with features.files, Comic Universe 3.1)',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['chapterSiteId'],
                properties: { chapterSiteId: { type: 'string', example: '1-1' } }
              }
            }
          }
        },
        responses: {
          '200': {
            description: 'Places to get the same chapter, tried in order',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    files: { type: 'array', items: { $ref: '#/components/schemas/ChapterFile' } }
                  }
                }
              }
            }
          }
        }
      }
    }
  },
  components: {
    schemas: {
      Comic: {
        type: 'object',
        properties: {
          siteId: { type: 'string' },
          name: { type: 'string' },
          synopsis: { type: 'string' },
          status: { type: 'string' }
        }
      },
      ComicDetails: {
        type: 'object',
        properties: {
          siteId: { type: 'string' },
          type: { type: 'string', example: 'comic' },
          cover: { type: 'string' },
          publisher: { type: 'string' }
        }
      },
      Chapter: {
        type: 'object',
        properties: {
          siteId: { type: 'string' },
          name: { type: 'string' },
          number: { type: 'number' },
          offline: { type: 'boolean' },
          pages: { type: 'string' }
        }
      },
      ChapterFile: {
        type: 'object',
        description: 'One of url, magnet or torrent',
        properties: {
          url: { type: 'string', description: 'https link to the file' },
          magnet: { type: 'string' },
          torrent: { type: 'string', description: 'https link to a .torrent' },
          paths: { type: 'array', items: { type: 'string' }, description: 'Files inside the torrent' }
        }
      },
      Page: {
        type: 'object',
        properties: {
          filename: { type: 'string' },
          path: { type: 'string' }
        }
      }
    }
  }
}

export async function GET() {
  return NextResponse.json(openApiDocument)
}
