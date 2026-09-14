// JavaScript Core (1-15)

// 1. var vs let vs const: var function-scoped, hoist hota hai with undefined, redeclare ho sakta hai. let/const block-scoped, temporal dead zone mein rehte hain hoisting ke time. const reassign nahi ho sakta (but object/array mutate ho sakte hain).

// 2. Closures: Function apne outer scope ki variables ko "remember" karta hai even after outer function return ho jaye. Example: counter function jo ek private variable maintain kare — function counter(){let c=0; return ()=>++c}.

// 3. Event loop: Call stack synchronous code run karta hai. Async kaam (setTimeout, promises) Web APIs mein jaata hai, phir callback/microtask queue mein aata hai. Event loop check karta hai stack empty hai to queue se task uthata hai. Microtasks (promises) macrotasks (setTimeout) se pehle run hote hain.

// 4. Promise vs async/await: Async/await promise ka syntactic sugar hai — synchronous jaisa dikhta hai, readable hota hai, try/catch se error handle hota hai. Under the hood same promise mechanism.

// 5. Promise.all vs allSettled vs race: all — sab resolve hone chahiye, ek reject to poora fail. allSettled — sabka result milta hai chahe reject ho ya resolve. race — jo pehle settle (resolve/reject) ho wahi return hota hai.

// 6. Debounce vs throttle: Debounce — event ruk jaane ke baad ek fixed delay pe function call hota hai (search input). Throttle — fixed interval mein max ek baar call hota hai (scroll/resize).

// 7. Prototypal inheritance: Har object ka ek internal [[Prototype]] link hota hai kisi doosre object se. Property na milne pe JS prototype chain traverse karta hai. Object.create() ya class extends isko use karte hain.

// 8. this keyword: Regular function mein caller decide karta hai (implicit binding). Arrow function mein lexical this hota hai (surrounding scope se aata hai). Global mein this = window/undefined (strict mode).

// 9. call/apply/bind: Teeno this ko explicitly set karte hain. call args comma-separated deta hai, apply array mein, bind naya function return karta hai without calling immediately.

// 10. Hoisting: Variable aur function declarations execution se pehle memory mein move ho jaate hain. var undefined ke sath hoist hota hai, let/const TDZ mein rehte hain, function declarations poori tarah hoist hoti hain.

// 11. Shallow vs deep copy: Shallow — top-level properties copy hoti hain but nested objects reference se share hote hain ({...obj}, Object.assign). Deep — poora nested structure independently copy hota hai (structuredClone, JSON parse/stringify with limitations).

// 12. Currying: Function jo multiple arguments ko ek-ek karke leta hai, har call pe naya function return karta hai jab tak sab args na mil jayein. const add = a => b => a+b.

// 13. Map/Set/WeakMap/WeakSet: Map — key-value pairs, koi bhi type key ho sakta hai. Set — unique values collection. WeakMap/WeakSet — keys weakly referenced hoti hain, garbage collection allow karte hain, memory leaks avoid karne mein useful.

// 14. Event delegation: Parent element pe ek hi listener attach karke child events ko handle karna, event bubbling ka use karke. Performance better hoti hai jab bahut saare similar children hote hain (list items).

// 15. Memory leaks: Common causes — global variables, forgotten event listeners/timers, closures holding large references, detached DOM nodes. Prevention — cleanup in useEffect return, removeEventListener, clearInterval/Timeout.

// React Fundamentals (16-35)

// 16. Virtual DOM: Real DOM ka lightweight JS object representation. State change pe naya virtual DOM tree banta hai, purane se diff hota hai (reconciliation), sirf changed parts real DOM mein update hote hain — expensive DOM manipulation minimize hoti hai.

// 17. Reconciliation: React diffing algorithm jo old aur new virtual DOM tree compare karta hai element type aur keys ke basis pe, minimum DOM operations decide karta hai. Same type elements update hote hain, different type unmount-remount hote hain.

// 18. Keys in lists: React ko batati hain kaunsa element kaunsa hai across re-renders, taaki efficiently identify kar sake kya add/remove/reorder hua. Index ko key use karna anti-pattern hai jab list reorder ho sakti hai — bugs aate hain state mismatch mein.

// 19. Controlled vs uncontrolled: Controlled — form value React state se driven hoti hai (value + onChange). Uncontrolled — DOM khud value maintain karta hai, ref se access karte hain. Controlled predictable hota hai, validation easy.

// 20. useState vs useReducer: Simple independent state ke liye useState. Complex state logic, multiple sub-values, ya next state prev pe depend kare to useReducer — predictable state transitions, testing easy.

// 21. useEffect dependency array: Empty array [] — mount pe ek baar run. No array — har render pe run. Values ke sath — jab bhi wo values change hoon tabhi re-run. Stale closures avoid karne ke liye sahi dependencies dena zaroori.

// 22. useEffect vs useLayoutEffect: useEffect async hai, paint ke baad run hota hai. useLayoutEffect synchronous hai, paint se pehle run hota hai — DOM measurements ya visual glitches avoid karne ke liye use karte hain.

// 23. useMemo vs useCallback: useMemo computed value memoize karta hai (expensive calculation). useCallback function reference memoize karta hai — child components ko unnecessary re-render se bachane ke liye jab function prop pass karte hain.

// 24. Custom hooks: Reusable stateful logic extract karne ke liye jab multiple components mein same logic repeat ho raha ho — jaise useFetch, useDebounce. Naming convention use prefix.

// 25. React.memo: Component ko memoize karta hai, props change na hone pe re-render skip karta hai. Pure functional components ke liye useful, especially list items mein.

// 26. Props drilling: Jab props ko multiple intermediate components se pass karna padta hai jinko unki zaroorat nahi. Avoid karne ke liye — Context API, state management library, ya component composition.

// 27. Context API: Global-ish data (theme, auth user) ko bina props drilling ke share karne ke liye. createContext + Provider + useContext.

// 28. Context vs Redux: Context simple, low-frequency updates ke liye theek hai (theme, locale). Redux large apps mein complex, frequently-changing state, middleware, devtools, time-travel debugging ke liye better — Context re-renders sab consumers ko trigger karta hai jo perf issue ban sakta hai.

// 29. React Fiber: React ka internal reconciliation engine (React 16+) jo rendering work ko chhote units mein todta hai, prioritize kar sakta hai, interrupt/resume kar sakta hai — concurrent features (Suspense, transitions) enable karta hai.

// 30. Synthetic events: React ka cross-browser wrapper around native DOM events, consistent API deta hai across browsers, event pooling karta hai performance ke liye.

// 31. Error boundaries: Class component jo componentDidCatch/getDerivedStateFromError implement karta hai, child tree mein JS errors catch karke fallback UI dikhata hai. Hooks mein directly nahi bante, third-party libs (react-error-boundary) use karte hain.

// 32. Lazy loading + Suspense: React.lazy() component ko dynamically import karta hai (code splitting), Suspense loading fallback dikhata hai jab tak component load ho raha ho.

// 33. Portals: Component ko parent DOM hierarchy ke bahar render karne ke liye (modals, tooltips) — ReactDOM.createPortal, but React tree mein event bubbling normal rehta hai.

// 34. Strict mode: Development-only tool jo potential problems detect karta hai — deprecated APIs, side effects double-invoke karke impure functions catch karta hai. Production mein koi effect nahi.

// 35. Server vs Client components (Next.js): Server components server pe render hote hain, JS bundle nahi bhejte, data fetching direct kar sakte hain. Client components ('use client') browser mein hydrate hote hain, interactivity (hooks, event handlers) ke liye zaroori.

// State Management (36-45)

// 36. Redux Toolkit flow: createSlice (reducers + actions auto-generate), configureStore, component useSelector se state read karta hai, useDispatch se action dispatch karta hai, reducer immutably (Immer ke through) state update karta hai.

// 37. Middleware: Dispatch aur reducer ke beech intercept karta hai — logging, async logic. redux-thunk function-based async actions allow karta hai, redux-saga generator-based complex async flows ke liye.

// 38. Normalized state: Nested/relational data ko flat structure mein store karna (IDs ke reference se, jaise database tables) — duplication avoid hoti hai, updates efficient hote hain.

// 39. Redux vs Context vs Zustand: Redux — predictable, devtools, boilerplate zyada (RTK se kam hua). Context — simple but perf issues large frequent updates mein. Zustand — minimal boilerplate, hooks-based, no provider wrapping zaroori, good middle ground.

// 40. Large app state structure: Feature-based slices, normalized entities, local state components mein hi rakhna jo truly local hai, server state ke liye separate layer (RTK Query/React Query) use karna.

// 41. Local vs global state: Agar state sirf ek component/uske children tak limited hai — local. Agar multiple unrelated components ko chahiye ya persist karna hai — global.

// 42. Selectors + reselect: Selectors state se derived data nikalte hain. reselect memoized selectors banata hai — inputs same rehne pe recompute skip karta hai, performance improve hoti hai.

// 43. Optimistic updates: UI ko turant update kar dena as if server call succeed ho gaya, background mein actual request bhejna, fail hone pe rollback karna — better perceived performance.

// 44. RTK Query: Data fetching/caching layer Redux Toolkit ke andar — auto caching, refetching, loading/error states, cache invalidation tags ke through.

// 45. State persistence: redux-persist library, ya manually localStorage mein useEffect ke through state save/load karna app load pe.

// Performance (46-60)

// 46. Slow app debug: React DevTools Profiler use karke re-renders identify karna, unnecessary re-renders check karna, network tab dekhna, Lighthouse run karna, bundle analyzer se bundle size dekhna.

// 47. Code splitting: React.lazy + dynamic import(), route-based splitting (each page alag chunk), component-level splitting for heavy components.

// 48. Bundle size reduce: Tree shaking, unused imports remove karna, lighter alternatives libraries ke, code splitting, compression (gzip/brotli), lazy loading images/routes.

// 49. Virtualization: Sirf visible items ko DOM mein render karna instead of poori list — react-window/react-virtualized. Large lists (1000+ items) ke liye essential.

// 50. Infinite scroll: IntersectionObserver se bottom detect karna, pagination API call karna, naye items append karna, loading state manage karna, virtualization combine karna large data ke liye.

// 51. Minimize re-renders: React.memo, useMemo/useCallback, state ko sahi level pe rakhna (not too high), keys sahi dena, component splitting.

// 52. Memoization overuse: Har cheez memoize karna khud overhead add karta hai (comparison cost). Sirf expensive computations ya jab child components genuinely unnecessary re-render se affect ho rahe hon tabhi use karo.

// 53. Lighthouse improve: Image optimization, code splitting, lazy loading, critical CSS inline, unused JS/CSS remove, caching headers, CDN use.

// 54. Image optimization: Next-gen formats (WebP/AVIF), responsive images (srcset), lazy loading (loading="lazy"), proper compression, CDN delivery, Next.js Image component.

// 55. Critical rendering path: Browser HTML parse → DOM build → CSS parse → CSSOM → Render tree → Layout → Paint. Optimize karne ke liye render-blocking resources minimize karna (async/defer scripts, critical CSS inline).

// 56. Web Vitals: LCP (Largest Contentful Paint — main content load speed), FID/INP (interactivity responsiveness), CLS (Cumulative Layout Shift — visual stability). Google ranking aur UX metrics.

// 57. Tree shaking: Bundler (webpack/vite) dead code ko final bundle se remove karta hai jo use nahi ho raha, ES modules ke static structure ka fayda uthake.

// 58. Lazy loading images: loading="lazy" attribute native browser support, ya IntersectionObserver custom implementation ke through — off-screen images tabhi load hoti hain jab viewport ke paas aayein.

// 59. Debounced search: Input change pe timer set karna, agar user type karta rahe to timer reset, delay ke baad hi API call — unnecessary requests reduce hoti hain.

// 60. Large list render: Virtualization (react-window), pagination, infinite scroll with windowing, avoid inline functions in map, proper keys.

// Architecture & Design (61-75)

// 61. Folder structure large app: Feature-based structure (har feature ka apna folder — components, hooks, api, slice), shared/common folder reusable UI ke liye, clear separation of concerns (UI, business logic, API layer).

// 62. Micro-frontend architecture: Large app ko independent deployable smaller apps mein todna, different teams alag-alag frontends own karte hain, Module Federation (Webpack) ya iframe/web components se integrate hota hai. Large orgs mein scale aur team autonomy ke liye.

// 63. Component design principles: Single responsibility, composition over inheritance, reusable + configurable via props, presentational vs container separation, atomic design (atoms→molecules→organisms) ek approach hai.

// 64. Reusable component library: Design tokens define karna, Storybook se document/test karna, TypeScript se props strongly type karna, consistent API pattern, versioning + npm package banake distribute karna.

// 65. API layer decouple: Service/API layer alag folder mein (axios instances, endpoints), components directly fetch calls na karein, custom hooks ya RTK Query use karke abstraction dena — testing aur maintenance easy hoti hai.

// 66. Feature-based vs type-based: Type-based — sab components ek folder, sab reducers ek folder (chhote apps ke liye theek). Feature-based — har feature apna self-contained module (large apps, scalability, team ownership better).

// 67. Design system: Shared design tokens (colors, spacing, typography), reusable component library, documentation (Storybook), consistent theming — Figma se code tak consistency maintain karta hai.

// 68. Monorepo vs polyrepo: Monorepo — shared code easy, single CI/CD, atomic commits across projects, tools (Turborepo/Nx) chahiye. Polyrepo — independent deployment/versioning, but code sharing/duplication issue.

// 69. Scalability decisions: Modular architecture, lazy loading, proper state management boundaries, API caching strategy, component reusability, performance monitoring, CI/CD automation.

// 70. CI/CD pipeline frontend: Git push trigger → lint/test → build → deploy to staging → automated/manual QA → deploy to production. Tools — GitHub Actions, Vercel, Jenkins.

// 71. Environment configs: .env files per environment (dev/staging/prod), build-time variables injection, never commit secrets, config validation at startup.

// 72. Feature flags: Runtime toggles jo features ko without deployment enable/disable karte hain — gradual rollout, A/B testing, quick rollback agar bug mile. Tools — LaunchDarkly, ya custom remote config.

// 73. Error tracking: Sentry jaisa tool integrate karna jo production errors capture kare with stack trace, user context, source maps — proactively bugs identify karne ke liye before users complain karein.

// 74. Testing strategy: Unit tests (Jest — functions/hooks logic), Integration tests (RTL — component behavior), E2E tests (Cypress/Playwright — full user flows). Test pyramid — zyada unit, kam E2E.

// 75. Accessibility in architecture: Semantic HTML from start, ARIA attributes jahan zaroori, keyboard navigation design mein consider karna, color contrast, component library level pe a11y baked in karna (not afterthought).

// TypeScript (76-85)

// 76. Interface vs Type: Interface — object shapes ke liye, extendable (extends), declaration merging possible. Type — union/intersection types, primitives bhi, zyada flexible but no merging. Objects ke liye generally interface preferred convention se.

// 77. Generics: Reusable, type-safe components/functions jo multiple types ke sath kaam karein without losing type info. function identity<T>(arg: T): T.

// 78. Utility types: Partial<T> — sab properties optional. Pick<T,K> — specific properties select. Omit<T,K> — specific properties exclude. Existing types se naye types derive karne ke liye.

// 79. Type narrowing: typeof, instanceof, truthy checks, discriminated unions se TypeScript ko batana ki runtime mein variable ka specific type kya hai broader type se.

// 80. Enums vs union types: Enums — named constants, runtime object bante hain. Union types ('a' | 'b') — lightweight, no runtime overhead, generally modern TS mein preferred over enums.

// 81. any vs unknown: any type checking completely bypass karta hai (unsafe). unknown bhi kuch bhi ho sakta hai but usse pehle type check/narrow karna zaroori hota hai use karne se pehle — safer.

// 82. Type assertions: Jab developer ko compiler se zyada pata ho type ke baare mein — as Type ya <Type>value. Runtime check nahi karta, sirf compiler ko convince karta hai.

// 83. React components typing: Props interface define karna, React.FC<Props> (though children implicit issue ke wajah se plain function preferred), event handlers ko proper types (React.ChangeEvent<HTMLInputElement>).

// 84. Discriminated unions: Union types jinme ek common literal property hoti hai jo TypeScript ko exact type narrow karne deti hai — {type: 'success', data} | {type: 'error', message}.

// 85. Strict mode TS: strictNullChecks, noImplicitAny, etc enable karta hai — null/undefined ko explicitly handle karwata hai, implicit any allow nahi karta — bugs compile time pe catch hote hain.

// Security & Auth (86-92)

// 86. JWT flow: Login pe server token generate karta hai (header.payload.signature), client store karta hai (memory/httpOnly cookie), subsequent requests mein Authorization header mein bhejta hai, server signature verify karke authenticate karta hai.

// 87. XSS: Malicious script injection via user input jo directly DOM mein render ho jaaye. Prevention — input sanitize karna, dangerouslySetInnerHTML avoid ya sanitize (DOMPurify), CSP headers.

// 88. CSRF: Attacker authenticated user ke behalf unwanted request trigger karta hai. Prevention — CSRF tokens, SameSite cookies, checking origin/referer headers.

// 89. Access vs refresh token: Access token — short-lived, API requests authenticate karta hai. Refresh token — long-lived, naya access token generate karne ke liye use hota hai jab purana expire ho jaye, securely stored (httpOnly cookie).

// 90. Sensitive data frontend: Kabhi bhi secrets/API keys frontend code mein hardcode na karo, sensitive data ko httpOnly cookies mein rakho (not localStorage — XSS vulnerable), environment variables build time pe inject.

// 91. CORS: Browser security feature jo cross-origin requests restrict karta hai. Server Access-Control-Allow-Origin header se allowed origins specify karta hai. Preflight requests (OPTIONS) complex requests ke liye.

// 92. Secure API calls: HTTPS always, tokens httpOnly cookies mein, input validation both client aur server, rate limiting awareness, sensitive data avoid logging.

// System Design / Real-world (93-100)

// 93. Product listing page: Pagination ya infinite scroll (IntersectionObserver), skeleton loaders, filters/sort with URL state sync, image lazy loading, virtualization agar list bahut badi ho, debounced search.

// 94. Real-time notifications: WebSocket persistent connection ke liye (bidirectional), ya SSE agar sirf server-to-client updates chahiye. Reconnection logic with exponential backoff, notification state management (Redux/Context), UI badge/toast system.

// 95. Multi-tab sync: BroadcastChannel API ya storage event (localStorage change cross-tab detect hota hai) — state changes ek tab se doosre tabs mein propagate karne ke liye.

// 96. Offline-first app: Service workers (caching strategy), IndexedDB local data store ke liye, sync queue jab online aaye to pending changes push karna, optimistic UI updates.

// 97. File upload with progress: XMLHttpRequest ya fetch with ReadableStream, onprogress event se percentage track karna, chunked upload large files ke liye, UI progress bar state se driven.

// 98. Dashboard with independent widgets: Har widget apna data independently fetch kare (isolated loading/error states), parallel fetching, React Query/RTK Query for caching, skeleton loaders per widget, error boundaries per widget so ek fail hone se poora dashboard na toote.

// 99. Memory-heavy data table (10k+ rows): Virtualization (react-window/AG Grid), server-side pagination/sorting/filtering instead of client-side, avoid rendering all DOM nodes, memoized row components.

// 100. Slow legacy app optimization approach: Pehle profile karna (React DevTools, Lighthouse) to identify bottleneck, unnecessary re-renders fix karna, code splitting add karna, bundle size audit, images optimize karna, expensive computations memoize karna, measure again after each change — incremental, data-driven approach.
