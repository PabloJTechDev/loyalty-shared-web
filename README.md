# @pablojtech/loyalty-shared-web

Shared package for the [loyalty-platform](https://github.com/PabloJTechDev/loyalty-platform) web apps.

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
import { getDictionary, formatPoints } from '@pablojtech/loyalty-shared-web/i18n'
import { getDemoSession } from '@pablojtech/loyalty-shared-web/auth'
import { MetricCard } from '@pablojtech/loyalty-shared-web/ui'
```

## Part of loyalty-platform

See the [monorepo root](https://github.com/PabloJTechDev/loyalty-platform) for the full architecture.
