# Performance Baseline and Optimizations

| Metric / Issue | Baseline Score / Observation | Root Cause Analysis | Proposed Solution Hypothesis |
| :--- | :--- | :--- | :--- |
| **LCP** | ~8.5s | Large, unoptimized hero image blocking the main thread. | Compress image, serve in WebP format, use `srcset`, and lazy load. |
| **INP (from TBT)** | TBT: ~1200ms, lag on input | Re-rendering 500+ DOM nodes on every keystroke in the filter. | Implement list virtualization to only render visible items. |
| **CLS** | ~0.45 | Hero image loading without dimensions, pushing content down. | Add explicit `width` and `height` attributes to the `<img>` tag. |
| **Bundle Size (main.js)** | ~1.5MB | Importing full `lodash` library; no code splitting. | Use cherry-picked imports for `lodash`; implement code splitting. |
| **Network Waterfall** | ~501 serial requests | Sequential fetch calls in a `for` loop. | Parallelize data fetching with `Promise.all`. |

## Optimizations

### 1. Parallelize Network Requests
* **Change**: Refactored data fetching to use `Promise.all` instead of a sequential loop.
* **Result**: Reduced total data fetching time drastically. The network waterfall is now a single burst of parallel requests.
* **Why**: The browser can handle multiple network requests concurrently, eliminating the idle waiting time for sequential requests.

### 2. Implement List Virtualization
* **Change**: Used `@tanstack/react-virtual` to only render articles visible in the viewport.
* **Result**: Reduced DOM nodes from thousands to around 10-20. INP / TBT improved significantly. Input lag is gone.
* **Why**: Less DOM nodes means the browser has less work to do for layout, paint, and memory management during state updates.

### 3. Optimize Dependencies and Expensive Calculations
* **Change**: Replaced `import _ from 'lodash'` with `import sortBy from 'lodash/sortBy'`. Memoized `ArticleItem` and date formatting.
* **Result**: Bundle size reduced by removing unused lodash utilities. Re-renders are faster.
* **Why**: Cherry-picking reduces the amount of JavaScript parsed and executed. Memoization skips redundant renders.

### 4. Optimize Image Delivery
* **Change**: Added `width`, `height`, and `srcset` to the hero image.
* **Result**: CLS dropped to near 0. LCP improved slightly.
* **Why**: Explicit dimensions prevent the browser from recalculating layout when the image loads. `srcset` serves appropriate sizes.

### 5. Implement Code Splitting
* **Change**: Used `React.lazy` and `Suspense` for non-critical components.
* **Result**: Initial JS payload is smaller, improving TTI.
* **Why**: By deferring non-essential code, the browser parses and executes the main app logic faster.
