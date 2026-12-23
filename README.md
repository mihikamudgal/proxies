# Proxies

**Your personal AI workforce.**

*You assign. They figure it out.*

[Live Demo](https://proxies-eight.vercel.app/) · [Backend Repository](https://github.com/mihikamudgal/agent-mesh)

![Java](https://img.shields.io/badge/Java-21-orange) ![Spring Boot](https://img.shields.io/badge/Spring_Boot-4.1-green) ![React](https://img.shields.io/badge/React-Vite-blue) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Neon-blue) ![Status](https://img.shields.io/badge/Status-MVP_deployed-brightgreen)

## Overview

Proxies is a full-stack AI agent platform that provides specialized AI assistants for software engineering, design and architecture, and DevOps. It combines LLM-powered reasoning, tool calling, persistent memory, task-based agent routing and authenticated, user-specific file workspaces.

Unlike a conventional chatbot, Proxies allows authorized agents to interact with workspace files through backend-controlled tools. Users can maintain conversations and agent context across sessions.

## Features

- **Specialized agents:** distinct identities, roles and task-specific instructions.
- **Agent routing:** automatic task-based selection or explicit agent selection.
- **Tool calling:** authorized agents can read, search, create, edit and delete workspace files and manage directories.
- **Persistent memory:** agent memories and chat history stored in PostgreSQL.
- **Authentication:** JWT-based authentication and protected API endpoints.
- **User isolation:** account-scoped chats, memories and filesystem workspaces.
- **Interactive frontend:** React-based chat interface with conversation management.
- **Cloud deployment:** containerized backend, managed PostgreSQL and hosted frontend.

## Agents

| Agent | Responsibility |
| --- | --- |
| AgentCoder | Software engineering, code generation and workspace file operations |
| DesignerAgent | Design, architecture and maintainability guidance |
| OpsAgent | Deployment, configuration and operational guidance |

Automatic inter-agent delegation and terminal execution are disabled in the current public MVP.

## System Architecture

```mermaid
flowchart TD
    U[User] --> F[React frontend / Vercel]
    F -->|HTTPS / REST / JWT| B[Spring Boot backend / Render]
    B --> S[Spring Security and JWT filter]
    S --> R[Agent routing]
    R --> E[Agent execution and prompt construction]
    E --> M[Memory service]
    M --> D[(Neon PostgreSQL)]
    S --> C[Chat and account services]
    C --> D
    E --> L[Spring AI ChatClient]
    L <-->|LLM requests and responses| G[Groq API]
    L --> T[Authorized tool registry]
    T --> W[Workspace service]
    W --> FS[User-specific filesystem]
```

### Request lifecycle

1. The user authenticates and receives a JWT.
2. The React frontend sends an authenticated request to the backend.
3. The backend selects the requested agent or routes the task automatically.
4. Agent instructions and bounded stored memory are assembled into a prompt.
5. Spring AI communicates with the Groq-hosted LLM.
6. If needed, the model invokes an authorized tool. Filesystem operations are checked against the authenticated user's workspace boundaries.
7. The response is returned to the frontend, with chat history managed through the persistence layer.

## Technology Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, Vite, JavaScript, HTML, CSS |
| Backend | Java 21, Spring Boot 4.1.0, Spring MVC, REST APIs |
| AI | Spring AI 2.0.2, Groq API, GPT-OSS-120B, tool calling, prompt engineering |
| Security | Spring Security, JWT, BCrypt, user-level authorization |
| Persistence | PostgreSQL, Spring Data JPA, Hibernate |
| Testing | JUnit, Mockito, Maven, Postman |
| Deployment | Docker, Render, Vercel, Neon |
| Version control | Git, GitHub |

## Security Design

- Stateless JWT authentication and protected API endpoints.
- User-scoped chat and memory access.
- Separate filesystem directories for authenticated users.
- Path validation to reject absolute paths and traversal outside the workspace.
- Symbolic-link checks and limits on file sizes and search results.
- Centralized agent tool registration.
- Explicit CORS origin configuration and environment-based secrets.
- Unrestricted shell execution and automatic delegation disabled for the public MVP.
- Non-root backend container runtime.

These controls have been functionally tested but do not constitute a comprehensive security audit or hardened filesystem sandbox.

## Getting Started

### Prerequisites

- Java 21
- Node.js and npm
- PostgreSQL (local or hosted)
- Groq API key
- Git

### Backend setup

```bash
git clone https://github.com/mihikamudgal/agent-mesh.git
cd agent-mesh
```

Create a `.env` file alongside `pom.xml`:

```dotenv
DB_URL=jdbc:postgresql://localhost:5432/agentmesh
DB_USERNAME=postgres
DB_PASSWORD=your_database_password
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=openai/gpt-oss-120b
JWT_SECRET=your_secure_base64_encoded_secret
JWT_EXPIRATION=900000
AGENT_WORKSPACE_ROOT=./workspaces
FRONTEND_URL=http://localhost:5173
PORT=8080
```

Create the PostgreSQL database first. For a hosted database, use its JDBC connection details and required TLS settings. Generate a cryptographically random Base64-encoded JWT secret (64 random bytes recommended). Never commit credentials or private workspace files.

Start the backend on Windows:

```powershell
.\mvnw.cmd spring-boot:run
```

On Linux or macOS:

```bash
chmod +x mvnw
./mvnw spring-boot:run
```

The backend runs at `http://localhost:8080`.

### Frontend setup

Open the frontend repository (`agent-mesh-ui`) in a separate terminal:

```bash
npm install
```

Create `.env.local` in the frontend root:

```dotenv
VITE_API_URL=http://localhost:8080
```

```bash
npm run dev
```

Open `http://localhost:5173`.

Only public configuration belongs in Vite environment variables. Backend secrets must remain on the server.

## Testing

Run the backend test suite:

```powershell
.\mvnw.cmd clean package
```

Or on Linux/macOS:

```bash
./mvnw clean package
```

The application startup test requires valid backend configuration and an accessible database. Use a dedicated development or test database.

The MVP passed nine automated tests, including eight direct workspace validation tests covering valid paths, parent traversal, nested traversal, absolute paths, cross-account paths, workspace root modification, empty paths and unauthenticated access.

Production smoke tests covered authentication, AI responses, chat persistence, workspace file operations and cross-account isolation.

## Deployment

| Component | Platform |
| --- | --- |
| Frontend | Vercel |
| Backend | Render (Docker) |
| Database | Neon PostgreSQL |
| LLM inference | Groq |

**Live application:** https://proxies-eight.vercel.app/

The frontend uses `VITE_API_URL` to locate the backend. The backend reads its database credentials, JWT secret, Groq key, workspace location and allowed frontend origins from environment configuration.

## Current Limitations

- Free-tier backend cold starts may increase initial response latency.
- Workspace files are stored on an ephemeral filesystem in the current deployment and may be lost on restart or redeployment.
- Shell execution, automated test execution, Git diff tools and automatic inter-agent delegation are disabled in the public MVP.
- The current security controls are not a substitute for a fully isolated execution sandbox.

## Roadmap

- [ ] Sandboxed command execution with resource limits and timeouts
- [ ] Multi-agent delegation and coordination
- [ ] Agent activity visualization
- [ ] Persistent workspace storage
- [ ] Streaming responses and latency optimization
- [ ] Advanced memory retrieval and RAG
- [ ] Scheduling and external integrations

## Author

Developed by [Mihika Mudgal](https://github.com/mihikamudgal).

**MVP deployed:** December 2026.
