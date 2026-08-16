# @pablojtech/loyalty-shared-web

Shared package for the [loyalty-platform](https://github.com/PabloJTechDev/loyalty-platform) web apps. It provides reusable UI, i18n helpers, demo session handling and metrics instrumentation; it does not own product-specific business rules or message dictionaries.

Consumed by `loyalty-web-points`, `loyalty-web-ecommerce`, and `loyalty-web-backoffice` via git dependency.

## Contents

| Module | Exports |
|---|---|
| `i18n` | `isLocale`, `Locale`, `getDictionary`, `formatDate`, `formatPoints` |
| `auth` | `DemoSession`, `encodeDemoSession`, `decodeDemoSession`, `getDemoSession` |
| `metrics` | `businessTransactionsTotal`, `observeRequest` |
| `ui` | `MetricCard`, `SectionTitle`, `LocaleSwitcher` |
| `ui/state` | `EmptyState`, `ErrorState`, `LoadingState` |

## Installation (git dependency)

```json
// package.json
{
  "dependencies": {
    "@pablojtech/loyalty-shared-web": "github:PabloJTechDev/loyalty-shared-web#main"
  }
}
```

```bash
npm install
```

## Usage

```typescript
import { getDictionary, formatPoints, type Dictionaries } from '@pablojtech/loyalty-shared-web/i18n'
import { getDemoSession } from '@pablojtech/loyalty-shared-web/auth'
import { MetricCard } from '@pablojtech/loyalty-shared-web/ui'

const dictionaries: Dictionaries = { es: messagesEs, en: messagesEn }
const dictionary = getDictionary('es', dictionaries)
```

Consumers own and provide their application-specific dictionaries. The package performs no network or filesystem I/O; session helpers use Next.js cookies and Node.js crypto, while metrics use `prom-client`.

## Compatibility

| Package version | Node.js | Next.js | React |
|---|---|---|---|
| 0.1.x | current and previous supported lines | 15+ | 19+ |

## Development

```bash
npm ci
npm run typecheck
npm run build
npm run pack:check
```

Releases use SemVer. Build and package checks must pass before creating a version tag.

## Part of loyalty-platform

See the [monorepo root](https://github.com/PabloJTechDev/loyalty-platform) for the full architecture.
