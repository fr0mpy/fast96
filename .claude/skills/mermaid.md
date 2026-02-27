# Mermaid Diagrams

## Overview

Use Mermaid for architecture diagrams, flowcharts, and sequence diagrams in documentation.

## Flowchart

```mermaid
flowchart TD
    A[User Opens App] --> B{Authenticated?}
    B -->|Yes| C[Show Home Screen]
    B -->|No| D[Show Login Screen]
    D --> E[Enter Credentials]
    E --> F{Valid?}
    F -->|Yes| G[Store Token]
    G --> C
    F -->|No| H[Show Error]
    H --> E
```

## Sequence Diagram

```mermaid
sequenceDiagram
    participant U as User
    participant A as App
    participant S as Server
    participant D as Database

    U->>A: Tap Login
    A->>S: POST /auth/login
    S->>D: Query User
    D-->>S: User Data
    S-->>A: JWT Token
    A->>A: Store in SecureStore
    A-->>U: Navigate to Home
```

## Component Architecture

```mermaid
flowchart TB
    subgraph App
        direction TB
        Root[RootLayout]
        Root --> Providers
        Providers --> Tabs[TabNavigator]

        subgraph Providers
            direction LR
            Query[QueryProvider]
            Theme[ThemeProvider]
            Auth[AuthProvider]
        end

        subgraph Tabs
            direction LR
            Home[HomeScreen]
            Logs[LogsScreen]
            Settings[SettingsScreen]
        end
    end
```

## State Flow

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Loading: Fetch Data
    Loading --> Success: Data Received
    Loading --> Error: Request Failed
    Success --> Idle: Reset
    Error --> Loading: Retry
    Error --> Idle: Dismiss
```

## Data Flow

```mermaid
flowchart LR
    subgraph Client
        UI[UI Components]
        Hooks[React Query Hooks]
        Cache[Query Cache]
    end

    subgraph Server
        API[REST API]
        DB[(Database)]
    end

    UI --> Hooks
    Hooks --> Cache
    Cache -->|Miss| API
    API --> DB
    DB --> API
    API --> Cache
    Cache --> Hooks
    Hooks --> UI
```

## Navigation Structure

```mermaid
flowchart TB
    subgraph Navigation
        Root[Root Stack]
        Root --> TabNav[Tab Navigator]
        Root --> Modal[Modal Stack]

        subgraph TabNav
            Home[Home Tab]
            Logs[Logs Tab]
            Settings[Settings Tab]
        end

        subgraph Logs
            LogsList[Logs List]
            LogDetail[Log Detail]
        end
    end
```

## Entity Relationship

```mermaid
erDiagram
    USER ||--o{ LOG : creates
    USER {
        string id PK
        string email
        string name
    }
    LOG ||--|{ TAG : has
    LOG {
        string id PK
        string message
        string level
        datetime timestamp
        string userId FK
    }
    TAG {
        string id PK
        string name
        string logId FK
    }
```

## Class Diagram

```mermaid
classDiagram
    class ApiService {
        -baseUrl: string
        -token: string
        +get(path): Promise
        +post(path, data): Promise
        +setToken(token): void
    }

    class LogService {
        -api: ApiService
        +list(filters): Promise~Log[]~
        +get(id): Promise~Log~
        +create(data): Promise~Log~
    }

    ApiService <|-- LogService
```

## When to Use

| Diagram Type | Use For |
|--------------|---------|
| Flowchart | User flows, decision trees |
| Sequence | API interactions, auth flows |
| State | Component states, loading states |
| ER | Database schemas |
| Class | Service architecture |

## Syntax Tips

```markdown
# Nodes
A[Rectangle]
B(Rounded)
C{Diamond}
D((Circle))

# Arrows
A --> B       # Arrow
A --- B       # Line
A -.-> B      # Dotted arrow
A ==> B       # Thick arrow
A -- text --> B  # Arrow with text

# Subgraphs
subgraph Title
    direction TB
    A --> B
end
```
