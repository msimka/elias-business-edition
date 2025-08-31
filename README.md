# FoxPro Migration SaaS

Tank-hardened, API-first FoxPro migration service with multi-platform support.

## Architecture

- **API-First Design**: RESTful APIs with OpenAPI 3.0 specification
- **Consultation-Driven**: Decision tracking with `.assess` and `.migrate` files
- **Multi-Platform Targets**: Web, Enterprise, Mobile, Desktop
- **Zero-Trust Security**: End-to-end encryption with audit trails
- **Event-Driven Processing**: Async migration pipelines

## Quick Start

```bash
# Install dependencies
npm install

# Start development server  
npm run dev

# Run migration assessment
./bin/assess-foxpro --path /path/to/foxpro/app
```

## Migration Targets

- **Web Stack**: React + Node.js + PostgreSQL
- **Enterprise**: .NET Core, Java Spring, Salesforce
- **Mobile**: React Native, Flutter
- **Desktop**: Electron, Tauri

## Security Features

- mTLS encryption for all connections
- Air-gapped backup strategy (3-2-1 rule)
- Blockchain-based audit logs
- Customer data isolation containers