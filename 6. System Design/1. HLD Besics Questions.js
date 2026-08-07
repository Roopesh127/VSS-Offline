
// # Frontend HLD — 20 Questions & Answers (Interview Ready)

// **Yaad rakhne wala framework har answer ke liye:** Approach bolo, phir reasoning do (kyun), phir trade-off mention karo. Sirf definition mat ratto, "maine ye isliye kiya" wala tone use karo.

// ---

// ### 1. Project scaffolding kaise banaoge kisi bhi naye project ki?

// **Answer:** Pehle tooling decide karta hoon (Vite/CRA/Next.js, project ki need dekh ke). Phir feature-based folder structure banata hoon, type-based nahi, matlab features/auth, features/products jaise groups, na ki sab components ek components folder mein daal dena. Uske baad base configs (ESLint, Prettier, .env, TypeScript path aliases) set karta hoon, phir UI shell (common layout) banata hoon, aur sabse last mein individual features develop karta hoon.

// **Trade-off:** Feature-based structure chote project ke liye thoda overkill lag sakta hai, lekin scale hone pe bahut maintain karna aasan ho jata hai.

// ---

// ### 2. UI Shell kya hota hai aur kyun zaroori hai?

// **Answer:** UI Shell wo static structure hai jo har page pe consistent rehta hai, jaise Navbar, Sidebar, Footer, jabki beech ka content route ke hisaab se badalta hai. Isse ek jagah likha hua layout code reuse hota hai, har page mein baar-baar navbar likhne ki zarurat nahi padti.

// **Trade-off:** Agar different pages ko bilkul alag layout chahiye (jaise landing page vs dashboard), to multiple shells banane padte hain, single shell sabke liye force nahi karte.

// ---

// ### 3. Smart aur Dumb components mein farak, aur modern React mein ye pattern kaise change hua?

// **Answer:** Smart components state, logic aur API calls handle karte hain, dumb components sirf props leke UI render karte hain. Hooks aane ke baad, logic ab custom hooks mein nikal jata hai, isliye components mostly presentational hi rehte hain, "logic in hooks, UI in components" approach zyada follow hoti hai ab.

// **Trade-off:** Bahut zyada custom hooks banane se bhi complexity badh sakti hai agar unnecessarily abstract kar diya jaye chhote logic ko bhi.

// ---

// ### 4. Router Hierarchy kya hoti hai?

// **Answer:** Routes ko nested parent-child structure mein organize karna, jaise Root Layout sabse bahar, uske andar Route Groups (Dashboard, Auth), unke andar actual page routes. Har level apna shared UI (layout) provide karta hai apne child routes ko, isse code duplication kam hoti hai aur access-control bhi layer-wise laga sakte hain.

// **Trade-off:** Bahut zyada deep nesting confusing ho jati hai, 2-3 levels se zyada nesting maintainability kam kar deti hai.

// ---

// ### 5. State management kaise decide karoge, Context API, Redux, ya Zustand?

// **Answer:** Pehle poochta hoon "state kitni baar change hoti hai aur kitni jagah use hoti hai". Chota app ya simple global state (theme, auth user) ho to Context API kaafi hai. Agar complex state hai jisme frequent updates hain aur bahut saare components consume karte hain (jaise e-commerce cart, filters), Redux ya Zustand better hai, kyunki Context API mein har update pe saare consumers re-render hote hain, chahe unhe wo specific value chahiye ho ya nahi.

// **Trade-off:** Redux boilerplate zyada hai, Zustand halka aur simple hai lekin ecosystem support Redux jitna nahi.

// ---

// ### 6. Folder structure, feature-based vs type-based, kaunsa better hai?

// **Answer:** Type-based (components, hooks, utils sab top-level) chote projects ke liye theek hai, jaldi samajh aata hai. Feature-based (features/auth, features/products, har feature apna components/hooks/api saath rakhta hai) bade projects ke liye better hai kyunki related code ek jagah rehta hai, team independently kaam kar sakti hai apne feature pe.

// **Trade-off:** Feature-based mein shared components (jaise Button) ka decision karna padta hai, wo kis feature mein jayega ya alag shared folder mein rahega.

// ---

// ### 7. Code splitting kya hai aur kyun zaroori hai?

// **Answer:** Poore app ka JavaScript ek hi bundle mein bhejne ki jagah, usse chhote chunks mein todna, taaki user sirf wahi code download kare jo current page ke liye chahiye. React mein React.lazy() aur Suspense se route-level splitting karte hain.

// ```jsx
// const Dashboard = React.lazy(() => import('./Dashboard'));
// ```

// **Trade-off:** Bahut zyada splitting karne se bahut saari chhoti-chhoti network requests ho jati hain, jo sometimes overhead bana deti hai, balance zaroori hai.

// ---

// ### 8. API layer ko architect kaise karoge, frontend side?

// **Answer:** Ek centralized API client/service layer banata hoon (jaise lib/apiClient.js axios instance ke saath), jisme base URL, headers, interceptors (auth token attach karna, error handling) set hote hain. Har feature apna api.ts file rakhta hai jisme us feature ke specific API calls hote hain, seedha component ke andar fetch nahi likhte.

// **Trade-off:** Ye ek extra abstraction layer hai, chote project mein overkill lag sakta hai, lekin scale hone pe consistency deta hai.

// ---

// ### 9. Error Boundary kya hota hai aur architecture mein kaha use karte ho?

// **Answer:** Error Boundary ek React component hai jo apne child components mein aane wale JS errors ko catch karta hai, taaki poora app crash na ho, sirf wo specific section fallback UI dikhaye. Usually app ke top level pe ek global Error Boundary, aur critical features (jaise payment) ke around apna specific Error Boundary lagate hain.

// ```jsx
// <ErrorBoundary fallback={<ErrorPage />}>
//   <App />
// </ErrorBoundary>
// ```

// **Trade-off:** Error Boundary sirf rendering errors catch karta hai, async errors (jaise fetch fail) ya event handler errors catch nahi karta, unke liye try/catch alag se chahiye.

// ---

// ### 10. Design System ya Component Library kaise architect karoge?

// **Answer:** Ek alag package/folder banata hoon jisme atomic components hote hain (Button, Input, Card) jo koi bhi business logic nahi rakhte, sirf props-driven hote hain. Design tokens (colors, spacing, typography) ek central config mein define karta hoon (jaise Tailwind config), taaki consistency rahe poore app mein.

// **Trade-off:** Design system banana aur maintain karna extra time leta hai, chote team ya project ke liye ROI kam ho sakta hai shuru mein.

// ---

// ### 11. Monorepo vs multiple separate repos, kab kya use karoge?

// **Answer:** Agar multiple related apps hain jo code share karte hain (jaise ek admin panel aur customer app, dono same UI components use karte hain), monorepo (Turborepo, Nx) better hai, shared code ek jagah, versioning aasan. Agar apps completely independent hain, alag teams alag pace pe kaam karti hain, separate repos better hain.

// **Trade-off:** Monorepo setup complex hota hai initially (build tooling, CI/CD configure karna), lekin long-term mein code duplication bachata hai.

// ---

// ### 12. Environment variables aur config kaise manage karoge multiple environments (dev, staging, prod) ke liye?

// **Answer:** Alag .env files rakhta hoon har environment ke liye (.env.development, .env.production), build tool (Vite, Webpack) automatically sahi file pick karta hai mode ke hisaab se. Sensitive keys kabhi frontend .env mein nahi rakhta (wo backend pe rehti hain), sirf public config (API base URL) yahan hoti hai.

// **Trade-off:** Frontend .env variables build time pe bundle ho jate hain, matlab wo publicly visible hote hain browser mein, isliye secrets kabhi yahan nahi daalte.

// ---

// ### 13. Authentication architecture kaise design karoge frontend mein?

// **Answer:** Login ke baad JWT token milta hai, usse httpOnly cookie (secure) ya localStorage (simple but XSS risk) mein store karta hoon. Ek Auth Context ya Provider banata hoon jo poore app mein user state available karata hai. Protected Routes wrapper banata hoon jo check karta hai user logged in hai ya nahi, warna login pe redirect karta hai. Token expire hone pe refresh token flow se naya token milta hai automatically.

// **Trade-off:** localStorage mein token rakhna XSS attacks ke liye vulnerable hai, httpOnly cookie zyada secure hai lekin CSRF protection alag se chahiye hota hai.

// ---

// ### 14. Caching strategy kaise design karoge frontend data ke liye?

// **Answer:** API data ke liye React Query ya SWR jaisi library use karta hoon jo automatically caching, revalidation, aur stale data handle karti hai. Static assets ke liye browser caching (Cache-Control headers) aur CDN use karta hoon. Kabhi kabhi localStorage ya IndexedDB mein bhi bada data cache karte hain, jaise offline support ke liye.

// **Trade-off:** Caching se stale data dikhne ka risk hota hai, isliye cache invalidation strategy (kab refresh karna hai) sochni padti hai.

// ---

// ### 15. Performance optimize karne ka high-level approach kya hoga bade app mein?

// **Answer:** Pehle measure karta hoon (React DevTools Profiler, Lighthouse), bina measure kiye optimize nahi karta. Common techniques: code splitting (route-level lazy loading), React.memo, useMemo, useCallback targeted jagah pe, images lazy load aur optimize, virtual scrolling bade lists ke liye, aur bundle size analyze karke unnecessary dependencies hatana.

// **Trade-off:** Premature optimization time waste karti hai, pehle bottleneck identify karo, phir fix karo, sab jagah memo lagana counter-productive hota hai.

// ---

// ### 16. Testing strategy kya hogi frontend app ke liye, architecture level?

// **Answer:** Testing pyramid follow karta hoon, sabse zyada unit tests (functions, hooks, Jest se), phir integration tests (components ka interaction, React Testing Library se), aur sabse kam E2E tests (poora user flow, Cypress ya Playwright se, kyunki ye slow aur expensive hote hain).

// **Trade-off:** Bahut zyada E2E tests CI pipeline slow kar dete hain, bahut kam tests confidence kam deti hai, balance zaroori hai.

// ---

// ### 17. CI/CD pipeline ka high-level flow kaise design karoge frontend deployment ke liye?

// **Answer:** Code push hote hi: Lint aur Type check, phir Unit tests run, phir Build, phir Preview deployment (staging URL, jaise Vercel preview), phir manual ya automated approval, phir Production deploy. Har step fail hone pe pipeline ruk jati hai, agli step nahi chalti.

// **Trade-off:** Bahut strict pipeline (bahut saare checks) deployment slow kar deti hai, isliye critical checks pehle rakhte hain taaki fast-fail ho sake.

// ---

// ### 18. Feature flags kya hote hain aur architecture mein kyun use karte hain?

// **Answer:** Feature flags ek on-off switch hote hain code mein, jisse naya feature deploy to ho jaye lekin users ko turant na dikhe, baad me config se enable kar sakte hain bina naya deployment kiye. Isse gradual rollout (sirf 10 percent users ko dikhana), A/B testing, aur quick rollback (bug mile to turant off kar do) possible hota hai.

// ```jsx
// if (featureFlags.newCheckout) {
//   return <NewCheckoutFlow />;
// }
// return <OldCheckoutFlow />;
// ```

// **Trade-off:** Bahut saare flags accumulate ho jaye to code messy ho jata hai, purane flags cleanup karna zaroori hota hai.

// ---

// ### 19. Accessibility (a11y) ko architecture level pe kaise handle karoge?

// **Answer:** Design system ya component library level pe hi accessibility build karta hoon, semantic HTML (button tag, not div with onClick), proper ARIA labels, keyboard navigation support, taaki har jagah use hone wale shared components already accessible hon, individual pages mein baar-baar sochna na pade. Automated tools (axe, Lighthouse) CI mein bhi laga sakte hain check karne ke liye.

// **Trade-off:** Accessibility retrofit karna (baad mein add karna) bahut zyada costly hota hai, shuru se hi design system mein bake karna better hai.

// ---

// ### 20. Internationalization (i18n) architecture kaise design karoge multi-language support ke liye?

// **Answer:** i18next ya react-intl jaisi library use karta hoon. Saara text hardcode nahi karte components mein, ek central translation file (en.json, hi.json) mein rakhte hain, aur t('key') function se access karte hain. Language switch pe context ya state update hota hai jo poore app ko re-render karke sahi language dikhata hai.

// ```jsx
// const { t } = useTranslation();
// return <h1>{t('welcome_message')}</h1>;
// ```

// **Trade-off:** Shuru se i18n structure follow na kiya ho to baad mein retrofit karna bahut time-consuming hota hai, jaisa accessibility ke saath hai, waisa hi yahan bhi hai.

// ---

// ## Interview mein bolne ka golden rule

// Har answer mein teen cheez zaroor daalo:
// 1. Main kya karunga (approach)
// 2. Kyun karunga (reasoning, ek line mein)
// 3. Iska trade-off ya limitation kya hai (ye sabse zyada impress karta hai, dikhata hai tu sirf ratta nahi maar raha, samajh ke bol raha hai)

// Agar interviewer follow-up poochein "aur agar X situation ho to?", ghabrana mat, bolo "us case mein main alternative consider karunga kyunki reason" — ye conversational, thoughtful answer banata hai jo strong impression deta hai.