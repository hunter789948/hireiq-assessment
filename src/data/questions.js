export const SECTIONS = [
  {
    id: "uiux",
    name: "UI/UX Design",
    icon: "🎨",
    color: "#f472b6",
  },
  {
    id: "frontend",
    name: "Frontend & React",
    icon: "⚛️",
    color: "#38bdf8",
  },
  {
    id: "backend",
    name: "Backend & APIs",
    icon: "⚙️",
    color: "#34d399",
  },
  {
    id: "system",
    name: "System Design",
    icon: "🏗️",
    color: "#a78bfa",
  },
  {
    id: "logic",
    name: "Problem Solving",
    icon: "🧠",
    color: "#fbbf24",
  },
];

export const TRACKS = [
  {
    id: "fullstack",
    name: "Full-Stack & Product",
    badge: "Comprehensive",
    description: "Complete 50-question evaluation across UI/UX, Frontend, Backend, System Design, and Problem Solving.",
    durationMinutes: 60,
    sections: ["uiux", "frontend", "backend", "system", "logic"],
  },
  {
    id: "frontend",
    name: "Frontend & UI/UX",
    badge: "Client & Design",
    description: "Focused 30-question track covering design heuristics, React internals, browser performance, and logic.",
    durationMinutes: 45,
    sections: ["uiux", "frontend", "logic"],
  },
  {
    id: "backend",
    name: "Backend & Systems",
    badge: "Infrastructure",
    description: "Focused 30-question track covering API architecture, databases, distributed systems, and algorithms.",
    durationMinutes: 45,
    sections: ["backend", "system", "logic"],
  },
  {
    id: "design",
    name: "UI/UX Specialist",
    badge: "Design & Web",
    description: "Targeted 20-question track evaluating usability heuristics, accessibility, visual hierarchy, and UI engineering.",
    durationMinutes: 35,
    sections: ["uiux", "frontend"],
  },
];

export const QUESTIONS = [
  // ==================== UI/UX DESIGN ====================
  {
    id: 1,
    sectionId: "uiux",
    section: "UI/UX Design",
    icon: "🎨",
    color: "#f472b6",
    marks: 3,
    difficulty: "Medium",
    q: "Which principle states that users should not have to wonder whether different words, situations, or actions mean the same thing?",
    opts: ["Consistency", "Visibility", "Feedback", "Affordance"],
    ans: 0,
    explanation:
      "Jakob Nielsen's Consistency and Standards heuristic states that users should not have to wonder whether different words, situations, or actions mean the same thing—following platform and internal conventions reduces cognitive load.",
  },
  {
    id: 2,
    sectionId: "uiux",
    section: "UI/UX Design",
    icon: "🎨",
    color: "#f472b6",
    marks: 3,
    difficulty: "Medium",
    q: "According to Fitts's Law, which adjustment makes a primary call-to-action button fastest and easiest to acquire with a pointer?",
    opts: [
      "Decreasing padding while increasing color saturation",
      "Increasing the target's size and placing it closer to the user's current cursor region",
      "Using a serif typeface with uppercase tracking",
      "Hiding secondary actions inside a hover-only dropdown",
    ],
    ans: 1,
    explanation:
      "Fitts's Law models movement time as a function of distance to the target and target width: larger targets at shorter distances are acquired faster and with fewer errors.",
  },
  {
    id: 3,
    sectionId: "uiux",
    section: "UI/UX Design",
    icon: "🎨",
    color: "#f472b6",
    marks: 3,
    difficulty: "Medium",
    q: "Under WCAG 2.1 Level AA, what is the minimum contrast ratio required for normal-sized body text against its background?",
    opts: ["2.5 : 1", "3.0 : 1", "4.5 : 1", "7.0 : 1"],
    ans: 2,
    explanation:
      "WCAG 2.1 AA requires a contrast ratio of at least 4.5:1 for normal text and 3:1 for large text (18pt+ or 14pt+ bold). 7:1 is the Level AAA threshold for normal text.",
  },
  {
    id: 4,
    sectionId: "uiux",
    section: "UI/UX Design",
    icon: "🎨",
    color: "#f472b6",
    marks: 3,
    difficulty: "Easy",
    q: "Which Gestalt principle explains why users perceive form fields separated by generous whitespace into distinct logical groups even without visible borders?",
    opts: ["Closure", "Proximity", "Continuity", "Figure-Ground"],
    ans: 1,
    explanation:
      "The Gestalt law of Proximity states that elements placed closer together are perceived as a unified group compared to elements spaced farther apart.",
  },
  {
    id: 5,
    sectionId: "uiux",
    section: "UI/UX Design",
    icon: "🎨",
    color: "#f472b6",
    marks: 4,
    difficulty: "Hard",
    q: "Hick's Law directly informs navigation design by demonstrating that:",
    opts: [
      "Users always scan pages in a strict Z-pattern regardless of content density",
      "Decision time grows logarithmically with the number and complexity of choices",
      "Visual hierarchy depends solely on font weight rather than spacing",
      "Users remember only the first item in a list of any length",
    ],
    ans: 1,
    explanation:
      "Hick-Hyman Law states that reaction/decision time increases logarithmically as the number of choices increases. Categorizing options or using progressive disclosure reduces decision latency.",
  },
  {
    id: 6,
    sectionId: "uiux",
    section: "UI/UX Design",
    icon: "🎨",
    color: "#f472b6",
    marks: 4,
    difficulty: "Hard",
    q: "When designing a destructive action (e.g., permanently deleting a production workspace), which combination best balances error prevention with low friction?",
    opts: [
      "Instant deletion with no feedback so power users move faster",
      "A generic 'Are you sure? OK / Cancel' browser alert",
      "Clear consequence copy, distinct destructive styling, and either an Undo toast or explicit confirmation input",
      "Disabling the delete button until the user refreshes the page",
    ],
    ans: 2,
    explanation:
      "Effective error prevention pairs unambiguous wording about the consequences with explicit confirmation (like typing the resource name) for irreversible actions, or a reversible Undo window when recovery is feasible.",
  },

  // ==================== FRONTEND & REACT ====================
  {
    id: 7,
    sectionId: "frontend",
    section: "Frontend & React",
    icon: "⚛️",
    color: "#38bdf8",
    marks: 3,
    difficulty: "Medium",
    q: "Why is using an array index as the React `key` prop problematic when items in a list can be reordered, inserted, or deleted?",
    opts: [
      "React refuses to compile JSX when numeric keys are used",
      "Component state and DOM nodes stay tied to positional index rather than item identity, causing stale or mismatched UI",
      "Array index keys force a full browser page reload on every render",
      "Index keys disable CSS Flexbox and Grid layouts inside the list",
    ],
    ans: 1,
    explanation:
      "React reconciles list children by key. If keys shift when items are inserted or reordered, React reuses component instances at the same index for different data, corrupting uncontrolled inputs or local state.",
  },
  {
    id: 8,
    sectionId: "frontend",
    section: "Frontend & React",
    icon: "⚛️",
    color: "#38bdf8",
    marks: 3,
    difficulty: "Medium",
    q: "In a `useEffect` interval timer that reads state, why can calling `onSubmit(answers)` inside `setInterval(..., 1000)` with an empty dependency array `[]` submit outdated answers?",
    opts: [
      "`setInterval` automatically freezes JavaScript arrays",
      "The interval callback forms a stale closure over the initial `answers` reference from the first render",
      "`useEffect` runs only in production builds",
      "React discards state updates made inside event handlers",
    ],
    ans: 1,
    explanation:
      "With `[]` dependencies, the effect registers once on mount and captures the initial `answers` variable in its closure. Storing the latest value in a `useRef` or using functional/effect updates prevents stale submissions.",
  },
  {
    id: 9,
    sectionId: "frontend",
    section: "Frontend & React",
    icon: "⚛️",
    color: "#38bdf8",
    marks: 3,
    difficulty: "Medium",
    q: "Which Core Web Vital specifically measures unexpected visual shifting of page content during loading and interaction?",
    opts: [
      "LCP (Largest Contentful Paint)",
      "INP (Interaction to Next Paint)",
      "CLS (Cumulative Layout Shift)",
      "TTFB (Time to First Byte)",
    ],
    ans: 2,
    explanation:
      "Cumulative Layout Shift (CLS) quantifies layout instability caused by elements (such as unsized images or late-injected banners) moving unexpectedly after initial render.",
  },
  {
    id: 10,
    sectionId: "frontend",
    section: "Frontend & React",
    icon: "⚛️",
    color: "#38bdf8",
    marks: 3,
    difficulty: "Easy",
    q: "In CSS Grid, what does `grid-template-columns: repeat(auto-fit, minmax(260px, 1fr))` accomplish?",
    opts: [
      "Fixes the layout to exactly 260 columns at all viewport widths",
      "Responsive wrapping of cards that are at least 260px wide and expand equally to fill remaining row space",
      "Forces horizontal scrolling whenever the screen is narrower than 1040px",
      "Centers a single column vertically inside the viewport",
    ],
    ans: 1,
    explanation:
      "`auto-fit` with `minmax(260px, 1fr)` automatically fits as many 260px+ tracks as can fit in the container and stretches them evenly across the available width without media queries.",
  },
  {
    id: 11,
    sectionId: "frontend",
    section: "Frontend & React",
    icon: "⚛️",
    color: "#38bdf8",
    marks: 4,
    difficulty: "Hard",
    q: "What is the primary difference between `useMemo` and `React.memo`?",
    opts: [
      "`useMemo` caches a computed value inside a component, whereas `React.memo` memoizes a component's rendered output based on shallow prop comparison",
      "`useMemo` persists data in `localStorage`, whereas `React.memo` stores data in `sessionStorage`",
      "`React.memo` replaces `useEffect` for data fetching",
      "There is no difference; both are aliases for `useCallback`",
    ],
    ans: 0,
    explanation:
      "`useMemo` is a hook that memoizes an expensive calculation between renders when dependencies haven't changed. `React.memo` is a higher-order component that skips re-rendering a child component if its props are shallowly equal.",
  },
  {
    id: 12,
    sectionId: "frontend",
    section: "Frontend & React",
    icon: "⚛️",
    color: "#38bdf8",
    marks: 4,
    difficulty: "Hard",
    q: "Which ARIA pattern is most appropriate for notifying screen-reader users of a non-blocking form validation error or timer warning without moving keyboard focus?",
    opts: [
      "`tabindex='-1'` on the `<body>` element",
      "An `aria-live='polite'` (or `role='status'`) region containing the dynamic message",
      "`aria-hidden='true'` on the error banner",
      "`display: none` toggled rapidly via `setTimeout`",
    ],
    ans: 1,
    explanation:
      "An `aria-live='polite'` region announces dynamic updates when the user is idle without hijacking keyboard focus, making it ideal for status banners and non-blocking feedback.",
  },

  // ==================== BACKEND & APIS ====================
  {
    id: 13,
    sectionId: "backend",
    section: "Backend & APIs",
    icon: "⚙️",
    color: "#34d399",
    marks: 3,
    difficulty: "Medium",
    q: "Which HTTP method is defined by RFC 9110 as safe and idempotent, and which is idempotent but NOT safe?",
    opts: [
      "`POST` is safe and idempotent; `GET` is idempotent but not safe",
      "`GET` is safe and idempotent; `PUT` is idempotent but not safe",
      "`PATCH` is safe and idempotent; `DELETE` is neither",
      "`PUT` is safe and idempotent; `POST` is idempotent but not safe",
    ],
    ans: 1,
    explanation:
      "`GET` is safe (read-only) and idempotent. `PUT` modifies server state (not safe), yet repeating the exact same `PUT` request produces the same resulting resource state (idempotent).",
  },
  {
    id: 14,
    sectionId: "backend",
    section: "Backend & APIs",
    icon: "⚙️",
    color: "#34d399",
    marks: 3,
    difficulty: "Medium",
    q: "Why should a client-side application avoid storing long-lived OAuth refresh tokens in `localStorage` when security against XSS is a concern?",
    opts: [
      "`localStorage` is limited to 128 bytes per origin",
      "Any JavaScript running on the origin (including injected XSS scripts) can read `localStorage`, whereas `HttpOnly` cookies are inaccessible to `document.cookie`",
      "`localStorage` automatically clears itself every 60 seconds",
      "Browsers do not allow JSON strings inside `localStorage`",
    ],
    ans: 1,
    explanation:
      "`localStorage` is readable by all scripts executing on that origin. Storing sensitive credentials in `HttpOnly`, `Secure`, `SameSite` cookies prevents JavaScript from exfiltrating them via XSS.",
  },
  {
    id: 15,
    sectionId: "backend",
    section: "Backend & APIs",
    icon: "⚙️",
    color: "#34d399",
    marks: 3,
    difficulty: "Medium",
    q: "A table `orders(customer_id, created_at, status)` has a composite B-tree index on `(customer_id, created_at)`. Which query can use this index most effectively?",
    opts: [
      "`WHERE status = 'paid'`",
      "`WHERE customer_id = 42 AND created_at >= '2026-01-01'`",
      "`WHERE MONTH(created_at) = 5`",
      "`WHERE status LIKE '%shipped%'`",
    ],
    ans: 1,
    explanation:
      "B-tree composite indexes satisfy leftmost-prefix predicates. Filtering by the leading column `customer_id` followed by a range on `created_at` performs an efficient index range scan.",
  },
  {
    id: 16,
    sectionId: "backend",
    section: "Backend & APIs",
    icon: "⚙️",
    color: "#34d399",
    marks: 3,
    difficulty: "Easy",
    q: "What is the N+1 query problem in ORM-backed REST/GraphQL endpoints?",
    opts: [
      "Running one query to fetch N parent records and then N separate queries to fetch each parent's related child records",
      "Returning HTTP 404 when N+1 items are requested in a paginated list",
      "Using N+1 database replicas for read-heavy traffic",
      "Adding one extra column to a relational table after deployment",
    ],
    ans: 0,
    explanation:
      "The N+1 problem happens when lazy-loading associations triggers a separate SQL query per row in a list of N items. Eager loading (`JOIN`, `IN` batching, or DataLoader) reduces it to 1–2 queries.",
  },
  {
    id: 17,
    sectionId: "backend",
    section: "Backend & APIs",
    icon: "⚙️",
    color: "#34d399",
    marks: 4,
    difficulty: "Hard",
    q: "When implementing an idempotent payment-charge endpoint (`POST /v1/charges`), what ensures duplicate retries from a flaky mobile network never double-charge the customer?",
    opts: [
      "Disabling HTTPS keep-alive connections",
      "Requiring a client-generated `Idempotency-Key` stored atomically with the request hash and cached response",
      "Setting `Cache-Control: public, max-age=3600` on the `POST` response",
      "Using `Math.random()` on the server to skip every second request",
    ],
    ans: 1,
    explanation:
      "An `Idempotency-Key` stored in a transactional table or atomic lock lets the server recognize retried requests, reject mismatched payloads, and replay the original outcome without executing the charge twice.",
  },
  {
    id: 18,
    sectionId: "backend",
    section: "Backend & APIs",
    icon: "⚙️",
    color: "#34d399",
    marks: 4,
    difficulty: "Hard",
    q: "Which HTTP status code and header combination best communicates to an API consumer that they have exceeded their rate limit and when they should retry?",
    opts: [
      "`500 Internal Server Error` with `Content-Length: 0`",
      "`429 Too Many Requests` with a `Retry-After` header",
      "`401 Unauthorized` with `WWW-Authenticate`",
      "`304 Not Modified` with `ETag`",
    ],
    ans: 1,
    explanation:
      "HTTP `429 Too Many Requests` paired with `Retry-After` (seconds or HTTP-date) is the standard way to signal throttling and guide exponential backoff or scheduled retries.",
  },

  // ==================== SYSTEM DESIGN ====================
  {
    id: 19,
    sectionId: "system",
    section: "System Design",
    icon: "🏗️",
    color: "#a78bfa",
    marks: 3,
    difficulty: "Medium",
    q: "In distributed systems, what does the CAP theorem state must be chosen between when a network partition occurs?",
    opts: [
      "CPU speed and Memory bandwidth",
      "Consistency (linearizability) and Availability",
      "Encryption and Compression",
      "Horizontal scaling and Vertical scaling",
    ],
    ans: 1,
    explanation:
      "During a network partition (P), a distributed data store must either guarantee Consistency (every read receives the most recent write or an error) or Availability (every request receives a non-error response, possibly stale).",
  },
  {
    id: 20,
    sectionId: "system",
    section: "System Design",
    icon: "🏗️",
    color: "#a78bfa",
    marks: 3,
    difficulty: "Medium",
    q: "Why is consistent hashing preferred over `hash(key) % N` when partitioning cache keys across N Redis nodes?",
    opts: [
      "Consistent hashing eliminates the need for network sockets",
      "Adding or removing a node only remaps ~1/N of the keys instead of invalidating nearly the entire cache",
      "Modulo hashing cannot hash string keys",
      "Consistent hashing automatically encrypts all cached values",
    ],
    ans: 1,
    explanation:
      "With `hash(key) % N`, changing `N` moves almost every key to a different node, causing a massive cache stampede. Consistent hashing places nodes and keys on a ring so resizing only affects neighboring key ranges.",
  },
  {
    id: 21,
    sectionId: "system",
    section: "System Design",
    icon: "🏗️",
    color: "#a78bfa",
    marks: 3,
    difficulty: "Medium",
    q: "Which pattern prevents a slow or failing downstream microservice from exhausting threads and cascading failures across upstream services?",
    opts: [
      "Circuit Breaker",
      "Two-Phase Commit",
      "Singleton Factory",
      "Busy-Wait Polling",
    ],
    ans: 0,
    explanation:
      "A Circuit Breaker monitors failure/timeout rates and trips to an open state, failing fast or serving fallbacks while giving the downstream dependency time to recover.",
  },
  {
    id: 22,
    sectionId: "system",
    section: "System Design",
    icon: "🏗️",
    color: "#a78bfa",
    marks: 3,
    difficulty: "Easy",
    q: "Why do high-traffic platforms place a message queue (e.g., Kafka or SQS) between an API gateway and video-transcoding workers?",
    opts: [
      "To convert JSON requests into SQL queries",
      "To decouple ingestion from processing, absorb traffic spikes, and enable reliable asynchronous retries",
      "To bypass TLS termination at the edge",
      "To store relational foreign keys",
    ],
    ans: 1,
    explanation:
      "Message queues buffer bursty workloads, keep API response latency low by offloading heavy work to background consumers, and support retry/dead-letter handling if workers crash.",
  },
  {
    id: 23,
    sectionId: "system",
    section: "System Design",
    icon: "🏗️",
    color: "#a78bfa",
    marks: 4,
    difficulty: "Hard",
    q: "What causes a 'thundering herd' (cache stampede) when a hot cache key expires, and how is it commonly mitigated?",
    opts: [
      "Too many DNS TXT records; mitigated by disabling TTLs",
      "Hundreds of concurrent requests miss simultaneously and hit the database; mitigated via request coalescing (singleflight), mutex locks, or probabilistic early refresh",
      "Oversized cookies; mitigated by switching from GET to POST",
      "Slow CSS animations; mitigated by `will-change: transform`",
    ],
    ans: 1,
    explanation:
      "When a heavily requested key expires, concurrent misses all query the origin DB at once. Request coalescing (one in-flight fetch shared across waiters) or staggered/probabilistic early refresh prevents origin overload.",
  },
  {
    id: 24,
    sectionId: "system",
    section: "System Design",
    icon: "🏗️",
    color: "#a78bfa",
    marks: 4,
    difficulty: "Hard",
    q: "When designing a multi-region read-heavy service with strict write durability, which replication strategy minimizes read latency for global users while preserving a single source of truth for writes?",
    opts: [
      "Single-region database with no caching or replicas",
      "Primary-leader writes in one region with asynchronous read replicas and edge caching closer to users",
      "Randomly routing writes to any node without conflict resolution",
      "Storing all application state only in browser `sessionStorage`",
    ],
    ans: 1,
    explanation:
      "Routing writes to a single primary (or consensus group) avoids write-write conflicts while regional read replicas and CDN/edge caches serve global reads with low latency.",
  },

  // ==================== PROBLEM SOLVING ====================
  {
    id: 25,
    sectionId: "logic",
    section: "Problem Solving",
    icon: "🧠",
    color: "#fbbf24",
    marks: 3,
    difficulty: "Medium",
    q: "What is the worst-case time complexity of checking whether any two numbers in an unsorted array of length n sum to a target value k using a HashSet in a single pass?",
    opts: ["O(n²)", "O(n log n)", "O(n) expected", "O(log n)"],
    ans: 2,
    explanation:
      "For each element `x`, checking if `k - x` exists in a hash set and inserting `x` takes O(1) expected time, yielding O(n) overall time and O(n) extra space.",
  },
  {
    id: 26,
    sectionId: "logic",
    section: "Problem Solving",
    icon: "🧠",
    color: "#fbbf24",
    marks: 3,
    difficulty: "Medium",
    q: "Which data structure best supports implementing an LRU (Least Recently Used) Cache with O(1) average time for both `get` and `put`?",
    opts: [
      "A binary search tree alone",
      "A hash map combined with a doubly linked list",
      "A singly linked list sorted by value",
      "Two stacks without pointers",
    ],
    ans: 1,
    explanation:
      "The hash map provides O(1) key lookup to node pointers, while the doubly linked list supports O(1) removal and move-to-front on access as well as O(1) tail eviction.",
  },
  {
    id: 27,
    sectionId: "logic",
    section: "Problem Solving",
    icon: "🧠",
    color: "#fbbf24",
    marks: 3,
    difficulty: "Easy",
    q: "Given the JavaScript snippet below, what does it log to the console?",
    code: `const a = [1, 2, 3];\nconst b = a;\nb.push(4);\nconsole.log(a.length, b.length);`,
    opts: ["3 4", "4 4", "3 3", "TypeError"],
    ans: 1,
    explanation:
      "Arrays are assigned by reference in JavaScript. `b = a` points both variables to the same array instance, so `b.push(4)` mutates that shared array, making both lengths `4`.",
  },
  {
    id: 28,
    sectionId: "logic",
    section: "Problem Solving",
    icon: "🧠",
    color: "#fbbf24",
    marks: 3,
    difficulty: "Medium",
    q: "A function searches a sorted array of 1,000,000 items using binary search. Roughly how many comparisons does it need in the worst case?",
    opts: ["~10", "~20", "~500,000", "~1,000"],
    ans: 1,
    explanation:
      "Because 2²⁰ = 1,048,576, binary search halves the search space each step and requires at most ⌈log₂(1,000,000)⌉ = 20 comparisons.",
  },
  {
    id: 29,
    sectionId: "logic",
    section: "Problem Solving",
    icon: "🧠",
    color: "#fbbf24",
    marks: 4,
    difficulty: "Hard",
    q: "You have a stream of tasks where each task has dependencies on other tasks (directed edges). Which algorithm determines a valid execution order or detects a circular dependency?",
    opts: [
      "Dijkstra's shortest path",
      "Topological Sort (Kahn's algorithm or DFS cycle detection)",
      "Quickselect",
      "Bloom filter lookup",
    ],
    ans: 1,
    explanation:
      "Dependency resolution forms a directed graph. Topological sorting (e.g., Kahn's in-degree algorithm) yields a valid execution order if and only if the graph is a DAG, and detects cycles when nodes remain unprocessed.",
  },
  {
    id: 30,
    sectionId: "logic",
    section: "Problem Solving",
    icon: "🧠",
    color: "#fbbf24",
    marks: 4,
    difficulty: "Hard",
    q: "In a sliding-window rate limiter or maximum-subarray problem over an array of length n, why does a two-pointer window achieve O(n) time even with a nested `while` loop?",
    opts: [
      "Because JavaScript runs `while` loops in parallel threads",
      "Because each pointer (`left` and `right`) moves monotonically forward at most n times total",
      "Because the inner `while` loop always runs exactly once",
      "Because arrays smaller than 1000 elements are O(1)",
    ],
    ans: 1,
    explanation:
      "Amortized analysis shows that although an inner `while` loop may advance `left` multiple times during one step of `right`, `left` never moves backward, so the total increments across the entire run are bounded by 2n = O(n).",
  },
  {
    id: 31,
    sectionId: "uiux",
    section: "UI/UX Design",
    icon: "🎨",
    color: "#f472b6",
    marks: 3,
    difficulty: "Medium",
    q: "Which design approach helps users act without memorizing commands by making available choices visible?",
    opts: ["Recognition rather than recall", "Progressive disclosure", "Aesthetic consistency", "Error recovery"],
    ans: 0,
    explanation: "Recognition reduces memory load by keeping relevant choices and context visible instead of asking users to recall information.",
  },
  {
    id: 32,
    sectionId: "uiux",
    section: "UI/UX Design",
    icon: "🎨",
    color: "#f472b6",
    marks: 3,
    difficulty: "Easy",
    q: "Which implementation best communicates the current keyboard focus to a user navigating a form?",
    opts: ["Remove all focus outlines", "Show a clear, high-contrast focus indicator", "Only change the cursor on hover", "Use color without changing the focused control's outline or shape"],
    ans: 1,
    explanation: "A visible focus indicator lets keyboard users track their position and identify which control will receive input.",
  },
  {
    id: 33,
    sectionId: "uiux",
    section: "UI/UX Design",
    icon: "🎨",
    color: "#f472b6",
    marks: 4,
    difficulty: "Medium",
    q: "What is the primary purpose of a moderated usability test?",
    opts: ["Observe representative users attempting realistic tasks", "Collect the largest possible number of feature requests", "Measure server response time under load", "Ask users to rate a finished design without interacting with it"],
    ans: 0,
    explanation: "Usability testing reveals how effectively representative users complete realistic tasks and where the interface causes friction.",
  },
  {
    id: 34,
    sectionId: "uiux",
    section: "UI/UX Design",
    icon: "🎨",
    color: "#f472b6",
    marks: 3,
    difficulty: "Easy",
    q: "How should an interface communicate an error if users may have difficulty distinguishing colors?",
    opts: ["Use red text only", "Use color and an additional text or icon cue", "Move the field without explanation", "Rely on a brief animation"],
    ans: 1,
    explanation: "Pairing color with text, icons, or other visual cues ensures that meaning is not conveyed by color alone.",
  },
  {
    id: 35,
    sectionId: "frontend",
    section: "Frontend & React",
    icon: "⚛️",
    color: "#38bdf8",
    marks: 3,
    difficulty: "Medium",
    q: "In a controlled React input, where does the displayed value come from?",
    opts: ["The browser's internal state only", "A React prop or state value updated by an event handler", "The element's CSS declaration", "A value generated once by the server and never changed"],
    ans: 1,
    explanation: "A controlled input receives its value from React state or props, and an event handler updates that state when the user types.",
  },
  {
    id: 36,
    sectionId: "frontend",
    section: "Frontend & React",
    icon: "⚛️",
    color: "#38bdf8",
    marks: 3,
    difficulty: "Medium",
    q: "What should an effect that subscribes to an event source do when its component unmounts?",
    opts: ["Remove the event listener or unsubscribe", "Set every state value to an empty string", "Call the effect again synchronously", "Keep the subscription so it can be reused by any page"],
    ans: 0,
    explanation: "Effect cleanup releases subscriptions and listeners, preventing stale callbacks and resource leaks after the component is removed.",
  },
  {
    id: 37,
    sectionId: "frontend",
    section: "Frontend & React",
    icon: "⚛️",
    color: "#38bdf8",
    marks: 4,
    difficulty: "Hard",
    q: "What is the main benefit of splitting a large JavaScript bundle into route-level chunks?",
    opts: ["Every user downloads more code before the first render", "Users can download code for a route only when it is needed", "It removes the need to handle loading states", "It guarantees that API requests are faster"],
    ans: 1,
    explanation: "Route-level code splitting defers code that is not needed for the current page, reducing the initial JavaScript payload.",
  },
  {
    id: 38,
    sectionId: "frontend",
    section: "Frontend & React",
    icon: "⚛️",
    color: "#38bdf8",
    marks: 3,
    difficulty: "Easy",
    q: "Why should a page use semantic elements such as `main`, `nav`, and `button` instead of generic elements for every control?",
    opts: ["They provide useful meaning and behavior to browsers and assistive technology", "They automatically make every layout responsive", "They prevent all JavaScript errors", "They are required for CSS Grid to work"],
    ans: 0,
    explanation: "Semantic HTML communicates the purpose and behavior of content to browsers, assistive technology, and other tools.",
  },
  {
    id: 39,
    sectionId: "backend",
    section: "Backend & APIs",
    icon: "⚙️",
    color: "#34d399",
    marks: 4,
    difficulty: "Hard",
    q: "Which common transaction isolation level prevents dirty reads but may still allow non-repeatable reads?",
    opts: ["Read Uncommitted", "Read Committed", "Serializable", "Snapshot isolation always prevents every anomaly"],
    ans: 1,
    explanation: "Read Committed only exposes committed data, preventing dirty reads, but a second read may observe a later committed update.",
  },
  {
    id: 40,
    sectionId: "backend",
    section: "Backend & APIs",
    icon: "⚙️",
    color: "#34d399",
    marks: 3,
    difficulty: "Medium",
    q: "How can an HTTP client efficiently check whether a cached representation has changed?",
    opts: ["Send the saved ETag in an `If-None-Match` request header", "Repeat the request with a different HTTP method", "Add the full response body to the URL", "Disable cache validation on every request"],
    ans: 0,
    explanation: "A client can send its saved ETag using `If-None-Match`; the server returns `304 Not Modified` when the representation is unchanged.",
  },
  {
    id: 41,
    sectionId: "backend",
    section: "Backend & APIs",
    icon: "⚙️",
    color: "#34d399",
    marks: 3,
    difficulty: "Easy",
    q: "What is the difference between authentication and authorization?",
    opts: ["Authentication verifies identity; authorization determines permitted actions", "Authentication grants permissions; authorization verifies a password", "They are two names for encrypting a network connection", "Authorization applies only to database backups"],
    ans: 0,
    explanation: "Authentication establishes who a user is. Authorization checks what that authenticated identity is allowed to do.",
  },
  {
    id: 42,
    sectionId: "backend",
    section: "Backend & APIs",
    icon: "⚙️",
    color: "#34d399",
    marks: 4,
    difficulty: "Medium",
    q: "Why can cursor-based pagination be more reliable than offset pagination for a frequently changing dataset?",
    opts: ["It always returns the entire dataset in one response", "It continues from a stable sort key instead of relying on row positions that can shift", "It eliminates the need for an index", "It guarantees every row is returned in random order"],
    ans: 1,
    explanation: "A cursor tied to a stable ordering key avoids many duplicate or skipped rows when inserts shift offset positions between requests.",
  },
  {
    id: 43,
    sectionId: "system",
    section: "System Design",
    icon: "🏗️",
    color: "#a78bfa",
    marks: 3,
    difficulty: "Medium",
    q: "What makes a stateless application service easier to scale horizontally?",
    opts: ["Each instance stores the only copy of every user's session in memory", "Any instance can handle a request because shared state is stored in a common data service", "Every request must reach the same server", "The service avoids using a load balancer"],
    ans: 1,
    explanation: "When request handling does not depend on per-instance memory, a load balancer can route requests to any healthy instance.",
  },
  {
    id: 44,
    sectionId: "system",
    section: "System Design",
    icon: "🏗️",
    color: "#a78bfa",
    marks: 3,
    difficulty: "Easy",
    q: "Where should a content delivery network typically serve cacheable static assets from?",
    opts: ["A point of presence near the requesting user", "Only the application's primary database", "A single origin server for every global request", "The user's authentication cookie"],
    ans: 0,
    explanation: "A CDN serves cached assets from an edge location near the user, reducing network distance and origin load.",
  },
  {
    id: 45,
    sectionId: "system",
    section: "System Design",
    icon: "🏗️",
    color: "#a78bfa",
    marks: 4,
    difficulty: "Medium",
    q: "What does an error budget represent when a service has a defined availability SLO?",
    opts: ["The amount of unreliability permitted before the SLO is missed", "The total cost of the service's error logs", "The number of application servers allowed in production", "A guarantee that outages will never happen"],
    ans: 0,
    explanation: "An error budget is the acceptable amount of service failure implied by an SLO over a defined period.",
  },
  {
    id: 46,
    sectionId: "system",
    section: "System Design",
    icon: "🏗️",
    color: "#a78bfa",
    marks: 4,
    difficulty: "Hard",
    q: "What should a client expect from an eventually consistent read replica shortly after a successful write to the primary?",
    opts: ["The write is guaranteed to be visible immediately on every replica", "A replica may briefly return older data before it catches up", "The primary must discard the write", "Reads from replicas are always rejected"],
    ans: 1,
    explanation: "Replication lag means a read replica may temporarily serve a value from before the latest write, then converge as updates propagate.",
  },
  {
    id: 47,
    sectionId: "logic",
    section: "Problem Solving",
    icon: "🧠",
    color: "#fbbf24",
    marks: 3,
    difficulty: "Medium",
    q: "Which algorithm finds the shortest path by number of edges in an unweighted graph?",
    opts: ["Breadth-first search", "Depth-first search", "Quickselect", "Heap sort"],
    ans: 0,
    explanation: "Breadth-first search explores vertices in layers, so the first visit to a vertex uses the fewest edges from the start.",
  },
  {
    id: 48,
    sectionId: "logic",
    section: "Problem Solving",
    icon: "🧠",
    color: "#fbbf24",
    marks: 3,
    difficulty: "Medium",
    q: "After building a prefix-sum array in O(n), what is the time complexity of answering a sum query over any inclusive range?",
    opts: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    ans: 0,
    explanation: "A range sum can be computed by subtracting two prefix sums, using a constant number of array accesses.",
  },
  {
    id: 49,
    sectionId: "logic",
    section: "Problem Solving",
    icon: "🧠",
    color: "#fbbf24",
    marks: 3,
    difficulty: "Easy",
    q: "What precondition must hold before standard binary search can reliably find a value in a collection?",
    opts: ["The collection is sorted according to the search order", "The collection contains no duplicate values", "The collection has a power-of-two length", "The collection is stored in a linked list"],
    ans: 0,
    explanation: "Binary search eliminates half of the remaining candidates based on ordering, so the searched collection must be sorted.",
  },
  {
    id: 50,
    sectionId: "logic",
    section: "Problem Solving",
    icon: "🧠",
    color: "#fbbf24",
    marks: 4,
    difficulty: "Medium",
    q: "Which data structure is the natural choice for checking whether brackets in an expression are balanced?",
    opts: ["A stack", "A queue", "A min-heap", "A hash function with no stored values"],
    ans: 0,
    explanation: "A stack tracks opening brackets in last-in, first-out order, allowing each closing bracket to be checked against the most recent opener.",
  },
];

export function getTrackById(trackId) {
  return TRACKS.find((t) => t.id === trackId) || TRACKS[0];
}

export function getQuestionsForTrack(trackId) {
  const track = getTrackById(trackId);
  return QUESTIONS.filter((q) => track.sections.includes(q.sectionId));
}

export function computeAssessmentSummary(questions, answers, marked, elapsedSeconds, tabSwitches) {
  let earnedMarks = 0;
  let totalMarks = 0;
  let correctCount = 0;
  let incorrectCount = 0;
  let skippedCount = 0;

  const sectionMap = {};

  questions.forEach((q, idx) => {
    totalMarks += q.marks;
    const chosen = answers[idx];
    const isAnswered = chosen !== null && chosen !== undefined;
    const isCorrect = isAnswered && chosen === q.ans;

    if (!sectionMap[q.sectionId]) {
      sectionMap[q.sectionId] = {
        sectionId: q.sectionId,
        name: q.section,
        icon: q.icon,
        color: q.color,
        total: 0,
        answered: 0,
        correct: 0,
        earnedMarks: 0,
        totalMarks: 0,
      };
    }

    const sec = sectionMap[q.sectionId];
    sec.total += 1;
    sec.totalMarks += q.marks;

    if (!isAnswered) {
      skippedCount += 1;
    } else {
      sec.answered += 1;
      if (isCorrect) {
        correctCount += 1;
        earnedMarks += q.marks;
        sec.correct += 1;
        sec.earnedMarks += q.marks;
      } else {
        incorrectCount += 1;
      }
    }
  });

  const percentage = totalMarks > 0 ? Math.round((earnedMarks / totalMarks) * 100) : 0;
  const answeredCount = correctCount + incorrectCount;
  const accuracy = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;
  const markedCount = marked.filter(Boolean).length;

  let band;
  if (percentage >= 85) {
    band = {
      label: "Strong Hire",
      color: "#047857",
      bg: "rgba(4, 120, 87, 0.1)",
      border: "rgba(4, 120, 87, 0.3)",
      summary: "Exceptional command across core fundamentals, architecture, and problem solving.",
    };
  } else if (percentage >= 70) {
    band = {
      label: "Hire",
      color: "#1d4ed8",
      bg: "rgba(29, 78, 216, 0.1)",
      border: "rgba(29, 78, 216, 0.3)",
      summary: "Strong technical proficiency and readiness for production engineering & design work.",
    };
  } else if (percentage >= 50) {
    band = {
      label: "Consider",
      color: "#a35200",
      bg: "rgba(163, 82, 0, 0.1)",
      border: "rgba(163, 82, 0, 0.3)",
      summary: "Solid foundational understanding with targeted growth areas to explore in live interviews.",
    };
  } else {
    band = {
      label: "Needs Development",
      color: "#b42318",
      bg: "rgba(180, 35, 24, 0.1)",
      border: "rgba(180, 35, 24, 0.3)",
      summary: "Score indicates gaps across evaluated areas; review section breakdown for specifics.",
    };
  }

  return {
    earnedMarks,
    totalMarks,
    percentage,
    accuracy,
    correctCount,
    incorrectCount,
    skippedCount,
    answeredCount,
    markedCount,
    totalQuestions: questions.length,
    elapsedSeconds,
    tabSwitches,
    band,
    sections: Object.values(sectionMap),
  };
}
