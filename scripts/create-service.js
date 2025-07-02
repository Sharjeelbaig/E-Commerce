#!/usr/bin/env node

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const serviceName = process.argv[2]

if (!serviceName) {
  console.error('❌ Please provide a service name')
  console.log('Usage: npm run create-service <serviceName>')
  process.exit(1)
}

// Validate service name
if (!/^[a-z][a-zA-Z0-9]*$/.test(serviceName)) {
  console.error('❌ Service name must start with lowercase letter and contain only letters and numbers')
  process.exit(1)
}

const serviceFile = path.join(__dirname, '..', 'src', 'services', `${serviceName}.ts`)

// Check if service already exists
if (fs.existsSync(serviceFile)) {
  console.error(`❌ Service ${serviceName} already exists`)
  process.exit(1)
}

const capitalizedName = serviceName.charAt(0).toUpperCase() + serviceName.slice(1)

// Service template
const serviceTemplate = `import { apiClient } from './api'
import type { ApiResponse } from '@types/index'

export interface ${capitalizedName} {
  id: string
  name: string
  createdAt: string
  updatedAt: string
}

export interface Create${capitalizedName}Data {
  name: string
}

export interface Update${capitalizedName}Data {
  name?: string
}

class ${capitalizedName}Service {
  private readonly endpoint = '/${serviceName}s'

  async getAll(): Promise<ApiResponse<${capitalizedName}[]>> {
    return apiClient.get<${capitalizedName}[]>(this.endpoint)
  }

  async getById(id: string): Promise<ApiResponse<${capitalizedName}>> {
    return apiClient.get<${capitalizedName}>(\`\${this.endpoint}/\${id}\`)
  }

  async create(data: Create${capitalizedName}Data): Promise<ApiResponse<${capitalizedName}>> {
    return apiClient.post<${capitalizedName}>(this.endpoint, data)
  }

  async update(id: string, data: Update${capitalizedName}Data): Promise<ApiResponse<${capitalizedName}>> {
    return apiClient.put<${capitalizedName}>(\`\${this.endpoint}/\${id}\`, data)
  }

  async delete(id: string): Promise<ApiResponse<void>> {
    return apiClient.delete<void>(\`\${this.endpoint}/\${id}\`)
  }
}

export const ${serviceName}Service = new ${capitalizedName}Service()
`

// Write service file
fs.writeFileSync(serviceFile, serviceTemplate)

console.log(`✅ Service ${serviceName} created successfully!`)
console.log(`📁 Location: src/services/${serviceName}.ts`)
console.log(`\n🚀 Import with: import { ${serviceName}Service } from '@services/${serviceName}'`)
console.log(`\n📝 The service includes:`)
console.log(`   - TypeScript interfaces for ${capitalizedName}`)
console.log(`   - CRUD operations (getAll, getById, create, update, delete)`)
console.log(`   - Full type safety with ApiResponse wrapper`)