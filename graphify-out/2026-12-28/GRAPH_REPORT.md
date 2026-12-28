# Graph Report - Frontend (2026-12-28)

## Corpus Check

- 172 files · ~108,211 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: (none) 7, .conf 2, .ico 2)

## Summary

- 1037 nodes · 3650 edges · 47 communities (36 shown, 11 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 26 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness

- Built from commit: `e329af80`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)

- package.json
- @mantine/core
- dependencies
- compilerOptions
- scripts
- compilerOptions
- react
- DashboardPage.tsx
- index.html entry document
- app
- icons.svg (Icon Sprite Sheet)
- .prettierrc.json
- client-log.util.ts
- lint-staged
- AddEditOrderPage.tsx
- customerSlice.ts
- CLAUDE_DESIGN_PROMPT_FRONTEND.md
- BusinessRulesPage.tsx
- AuditLogsPage.tsx
- AddEditUserModal.tsx
- EmptyState
- vite-env.d.ts
- tsconfig.json
- CreateSuperAdminPage.tsx
- config.ts
- deploy.sh
- bootstrap.sh
- Type-aware ESLint config recommendation
- getErrorMessage
- AddEditProductModal.tsx
- useAppDispatch
- AppShell.tsx
- authSlice.ts
- LoginForm.tsx
- toNotify.tsx
- axiosInterceptor.ts
- toNotify
- ProfilePage.tsx
- SKILL.md
- Build pattern, gotchas, and verification playbook
- Research checklist + standard scoping questions
- @tabler/icons-react

## God Nodes (most connected - your core abstractions)

1. `@mantine/core` - 94 edges
2. `getErrorMessage()` - 92 edges
3. `react` - 87 edges
4. `useAppDispatch` - 79 edges
5. `toNotify()` - 69 edges
6. `@tabler/icons-react` - 58 edges
7. `useCan()` - 53 edges
8. `formatLkr()` - 42 edges
9. `useAppSelector` - 41 edges
10. `react-router-dom` - 41 edges

## Surprising Connections (you probably didn't know these)

- `/new-slice slash command` --semantically_similar_to--> `Presentational form components convention` [INFERRED] [semantically similar]
  .claude/commands/new-slice.md → CLAUDE.md
- `Two-tier API layer (axiosInstance vs raw axios)` --references--> `axiosInstance` [EXTRACTED]
  CLAUDE.md → src/interceptors/axiosInterceptor.ts
- `/new-slice slash command` --references--> `authSlice` [EXTRACTED]
  .claude/commands/new-slice.md → src/store/authSlice/authSlice.ts
- `One-auth-loader-on-parent-route pattern` --conceptually_related_to--> `redirectIfAuthenticated()` [EXTRACTED]
  CLAUDE.md → src/utils/authChecker.ts
- `/new-slice slash command` --references--> `getErrorMessage()` [EXTRACTED]
  .claude/commands/new-slice.md → src/utils/getErrorMessage.ts

## Import Cycles

- 3-file cycle: `src/interceptors/axiosInterceptor.ts -> src/store/store.ts -> src/store/supplierSlice/supplierSlice.ts -> src/interceptors/axiosInterceptor.ts`
- 3-file cycle: `src/interceptors/axiosInterceptor.ts -> src/store/store.ts -> src/store/bankSlice/bankSlice.ts -> src/interceptors/axiosInterceptor.ts`
- 3-file cycle: `src/interceptors/axiosInterceptor.ts -> src/store/store.ts -> src/store/chequeSlice/chequeSlice.ts -> src/interceptors/axiosInterceptor.ts`
- 3-file cycle: `src/interceptors/axiosInterceptor.ts -> src/store/store.ts -> src/store/customerSlice/customerSlice.ts -> src/interceptors/axiosInterceptor.ts`
- 3-file cycle: `src/interceptors/axiosInterceptor.ts -> src/store/store.ts -> src/store/orderSlice/orderSlice.ts -> src/interceptors/axiosInterceptor.ts`
- 3-file cycle: `src/interceptors/axiosInterceptor.ts -> src/store/store.ts -> src/store/saleSlice/saleSlice.ts -> src/interceptors/axiosInterceptor.ts`
- 3-file cycle: `src/interceptors/axiosInterceptor.ts -> src/store/store.ts -> src/store/permissionSlice/permissionSlice.ts -> src/interceptors/axiosInterceptor.ts`
- 3-file cycle: `src/interceptors/axiosInterceptor.ts -> src/store/store.ts -> src/store/productSlice/productSlice.ts -> src/interceptors/axiosInterceptor.ts`
- 3-file cycle: `src/interceptors/axiosInterceptor.ts -> src/store/store.ts -> src/store/roleSlice/roleSlice.ts -> src/interceptors/axiosInterceptor.ts`
- 3-file cycle: `src/interceptors/axiosInterceptor.ts -> src/store/store.ts -> src/store/userSlice/userSlice.ts -> src/interceptors/axiosInterceptor.ts`

## Hyperedges (group relationships)

- **All icon symbols defined within the icons.svg sprite sheet** — public_icons_svg, public_icons_svg_bluesky_icon, public_icons_svg_discord_icon, public_icons_svg_documentation_icon, public_icons_svg_github_icon, public_icons_svg_social_icon, public_icons_svg_x_icon [EXTRACTED 1.00]
- **Purple-stroke outline UI action icons (documentation, social/share)** — public_icons_svg_documentation_icon, public_icons_svg_social_icon [INFERRED 0.75]
- **Auth session bootstrap / loader flow** — claude_authloaderchecker, src_utils_authchecker_authloaderchecker, src_utils_authchecker_redirectifauthenticated, claude_access_token_memory_only, src_store_authslice_authslice_tokenrefresh [INFERRED 0.80]
- **API error handling and token-refresh retry flow** — src_interceptors_axiosinterceptor_axiosinstance, src_store_authslice_authslice_tokenrefresh, src_store_authslice_authslice_logout, src_utils_geterrormessage_geterrormessage [INFERRED 0.85]
- **Solid-fill brand/social platform logo icons (bluesky, discord, github, x)** — public_icons_svg_bluesky_icon, public_icons_svg_discord_icon, public_icons_svg_github_icon, public_icons_svg_x_icon [INFERRED 0.85]
- **Feature-scaffolding slash command workflow** — claude_commands_new_component_command, claude_commands_new_hook_command, claude_commands_new_page_command, claude_commands_new_route_command, claude_commands_new_slice_command [INFERRED 0.85]

## Communities (47 total, 11 thin omitted)

### Community 0 - "package.json"

Cohesion: 0.07
Nodes (45): devDependencies, eslint@^10.8.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, eslint-plugin-react-hooks@^7.1.1, eslint-plugin-react-refresh@^0.5.3, globals@^17.7.0, husky@^9.1.7 (+37 more)

### Community 1 - "@mantine/core"

Cohesion: 0.07
Nodes (40): /new-page slash command, /new-route slash command, @mantine/core, react-router-dom, App(), Loader(), LoaderProps, Props (+32 more)

### Community 2 - "dependencies"

Cohesion: 0.07
Nodes (34): dependencies, axios@^1.19.0, clsx@^2.1.1, dayjs@^1.11.23, @fontsource/ibm-plex-mono@^5.3.0, @fontsource/ibm-plex-sans@^5.3.0, @fontsource/noto-sans-sinhala@^5.3.0, @fontsource/noto-sans-tamil@^5.3.0 (+26 more)

### Community 3 - "compilerOptions"

Cohesion: 0.10
Nodes (20): compilerOptions, allowArbitraryExtensions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection (+12 more)

### Community 4 - "scripts"

Cohesion: 0.25
Nodes (8): scripts, build, dev, format, format:check, lint, prepare, preview

### Community 5 - "compilerOptions"

Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 6 - "react"

Cohesion: 0.05
Nodes (68): @mantine/hooks, react, ConfirmDialog(), Props, Column, DataTable(), Props, filterKeys() (+60 more)

### Community 7 - "DashboardPage.tsx"

Cohesion: 0.08
Nodes (63): ChartCard(), Props, Scope(), CHEQUE_STATUS, fillOf(), Kind, KIND_BASE, PAY_METHOD (+55 more)

### Community 8 - "index.html entry document"

Cohesion: 0.33
Nodes (5): app service (docker-compose.prod.yml), wijekoon-frontend:latest image, index.html entry document, Ubuntu Google Font, main.tsx entry (defaultColorScheme="auto")

### Community 9 - "app"

Cohesion: 0.20
Nodes (9): build, container_name, image, ports, restart, context, dockerfile, services (+1 more)

### Community 10 - "icons.svg (Icon Sprite Sheet)"

Cohesion: 0.43
Nodes (7): icons.svg (Icon Sprite Sheet), Bluesky Icon (social brand mark), Discord Icon (social brand mark), Documentation Icon (open-book/doc outline glyph), GitHub Icon (social brand mark), Social/Share Icon (person + share glyph), X (Twitter) Icon (social brand mark)

### Community 11 - ".prettierrc.json"

Cohesion: 0.33
Nodes (5): printWidth, semi, singleQuote, tabWidth, trailingComma

### Community 13 - "client-log.util.ts"

Cohesion: 0.16
Nodes (10): figlet@^1.11.4, vite@^8.2.0, @vitejs/plugin-react@^6.0.4, figlet, vite, @vitejs/plugin-react, __dirname, logClientUp() (+2 more)

### Community 14 - "lint-staged"

Cohesion: 0.67
Nodes (3): lint-staged, *.{css,json,md}, *.{ts,tsx}

### Community 15 - "AddEditOrderPage.tsx"

Cohesion: 0.07
Nodes (54): Footer(), FormModal(), Props, InlineAlert(), Props, TONES, CustCheque, ExOur (+46 more)

### Community 16 - "customerSlice.ts"

Cohesion: 0.09
Nodes (32): leaflet@^1.9.4, react-leaflet@^5.0.0, leaflet, react-leaflet, LocationMap(), LocationMapProps, Clicks(), DEFAULT_CENTER (+24 more)

### Community 17 - "CLAUDE_DESIGN_PROMPT_FRONTEND.md"

Cohesion: 0.07
Nodes (27): 0. Your role and what to deliver, 1.1 Product and users, 1.2 Responsive rules (existing, keep), 1.3 Ledger · Forest tokens (unchanged; use semantic names, never raw hex), 1.4 Rules of the system (the product owner changed the overlay rule — it supersedes `8.pdf`), 1. Context you must respect, 2. Already designed in `1.pdf`–`8.pdf` — DO NOT redo, 8. Sample data (match the existing boards) (+19 more)

### Community 18 - "BusinessRulesPage.tsx"

Cohesion: 0.11
Nodes (20): BusinessRules, DEFAULT_RULES, listeners, refreshBusinessRules(), BusinessRulesPage(), DEFAULT_REMINDER, DEFAULT_REMINDERS, DEFAULT_SCHEDULE (+12 more)

### Community 19 - "AuditLogsPage.tsx"

Cohesion: 0.16
Nodes (19): LoadParams, AuditDetailDialog(), Change, Detail, fieldLabel(), Inner(), Props, Section() (+11 more)

### Community 20 - "AddEditUserModal.tsx"

Cohesion: 0.17
Nodes (17): @mantine/form, useErrorSummary(), BankForm(), Props, Values, AddEditUserForm(), AddEditUserModal(), FormProps (+9 more)

### Community 22 - "EmptyState"

Cohesion: 0.21
Nodes (14): ActivityDrawer(), Entry, Paged, Panel(), Props, EmptyState(), Props, Notice (+6 more)

### Community 25 - "CreateSuperAdminPage.tsx"

Cohesion: 0.22
Nodes (16): useSystemStatus(), CreateSuperAdminPage(), touch, Values, AddEditSupplierForm(), AddEditSupplierModal(), FormProps, Props (+8 more)

### Community 30 - "getErrorMessage"

Cohesion: 0.20
Nodes (17): Group, nextDay(), NotificationDetail(), NotificationsAdminPage(), Opened(), Recipient, Recipients(), SentNotification (+9 more)

### Community 31 - "AddEditProductModal.tsx"

Cohesion: 0.16
Nodes (16): AddEditProductForm(), AddEditProductModal(), FormProps, ProductFormValues, Props, createProduct, initialState, PagedProductsParams (+8 more)

### Community 32 - "useAppDispatch"

Cohesion: 0.06
Nodes (108): BankBranchSelect(), Props, CustomerLabel(), DepositDateInput(), Props, DetailDialog(), Props, DetailList() (+100 more)

### Community 33 - "AppShell.tsx"

Cohesion: 0.18
Nodes (11): Folder conventions table, AppShell(), NAV_SECTIONS, NavItem, daysLeft(), Props, TestModeBanner(), ThemeToggle() (+3 more)

### Community 34 - "authSlice.ts"

Cohesion: 0.21
Nodes (14): OtpFormValues, VerifyOtpPage(), AuthPermission, AuthRole, authSlice, AuthState, AuthUser, initialState (+6 more)

### Community 35 - "LoginForm.tsx"

Cohesion: 0.29
Nodes (7): /new-component slash command, LoginForm(), LoginFormProps, LoginFormValues, touch, LoginPage(), login

### Community 36 - "toNotify.tsx"

Cohesion: 0.36
Nodes (6): icon(), NOTIFY_VISUALS, NotifyType, NotifyVisual, tone(), active

### Community 47 - "axiosInterceptor.ts"

Cohesion: 0.08
Nodes (28): /new-slice slash command, @reduxjs/toolkit@^2.12.0, axios, @reduxjs/toolkit, axiosInstance, RetryableRequestConfig, initialState, Permission (+20 more)

### Community 48 - "toNotify"

Cohesion: 0.12
Nodes (37): /new-hook slash command, ListPage(), Field(), ActiveBadge(), Props, StatusSection(), toNotify(), useActiveToggle() (+29 more)

### Community 52 - "ProfilePage.tsx"

Cohesion: 0.20
Nodes (19): ChangePasswordRequiredPage(), touch, Values, AVATAR_SEEDS, AvatarPickerModal(), avatarUrl(), ChangePasswordModal(), EditProfileModal() (+11 more)

### Community 53 - "SKILL.md"

Cohesion: 0.25
Nodes (7): Phase 1: Research the target app first, Phase 2: Surface scope decisions before building, Phase 3: Design the plan, Phase 4: Build phase by phase, Phase 5: Verify for real, not just "it compiles", Phase 6: Deploy, if asked, Reference files

### Community 54 - "Build pattern, gotchas, and verification playbook"

Cohesion: 0.33
Nodes (5): Backend admin-module skeleton, Build pattern, gotchas, and verification playbook, Frontend skeleton, Gotchas, Verification playbook

### Community 55 - "Research checklist + standard scoping questions"

Cohesion: 0.33
Nodes (5): Finding and evaluating sibling reference templates, Research checklist + standard scoping questions, Standard scoping questions to ask (via AskUserQuestion), What to read in the backend, What to read in the frontend/mobile app

### Community 65 - "@tabler/icons-react"

Cohesion: 0.14
Nodes (23): @tabler/icons-react, AuthFormShell(), Props, AuthSteps(), Props, STEPS, AuthSubmitButton(), Props (+15 more)

## Knowledge Gaps

- **6 isolated node(s):** `Type-aware ESLint config recommendation`, `React + TypeScript + Vite template doc`, `/new-hook slash command`, `AuthLayout (tried and removed)`, `wijekoon-frontend:latest image` (+1 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 374 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions

_Questions this graph is uniquely positioned to answer:_

- **Why does `@mantine/core` connect `@mantine/core` to `package.json`, `dependencies`, `react`, `DashboardPage.tsx`, `AddEditOrderPage.tsx`, `customerSlice.ts`, `BusinessRulesPage.tsx`, `AuditLogsPage.tsx`, `AddEditUserModal.tsx`, `EmptyState`, `CreateSuperAdminPage.tsx`, `getErrorMessage`, `AddEditProductModal.tsx`, `useAppDispatch`, `AppShell.tsx`, `LoginForm.tsx`, `toNotify`, `ProfilePage.tsx`, `@tabler/icons-react`?**
  _High betweenness centrality (0.119) - this node is a cross-community bridge._
- **What connects `Type-aware ESLint config recommendation`, `React + TypeScript + Vite template doc`, `/new-hook slash command` to the rest of the system?**
  _6 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06567992599444958 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `package.json`, `@mantine/core`, `dependencies`, `DashboardPage.tsx`, `AddEditOrderPage.tsx`, `customerSlice.ts`, `BusinessRulesPage.tsx`, `AuditLogsPage.tsx`, `AddEditUserModal.tsx`, `EmptyState`, `CreateSuperAdminPage.tsx`, `getErrorMessage`, `AddEditProductModal.tsx`, `useAppDispatch`, `authSlice.ts`, `LoginForm.tsx`, `toNotify.tsx`, `toNotify`, `ProfilePage.tsx`, `@tabler/icons-react`?**
  _High betweenness centrality (0.107) - this node is a cross-community bridge._
- **Should `@mantine/core` be split into smaller, more focused modules?**
  _Cohesion score 0.06713286713286713 - nodes in this community are weakly interconnected._
- **Why does `getErrorMessage()` connect `getErrorMessage` to `@mantine/core`, `react`, `DashboardPage.tsx`, `AddEditOrderPage.tsx`, `customerSlice.ts`, `BusinessRulesPage.tsx`, `AuditLogsPage.tsx`, `AddEditUserModal.tsx`, `EmptyState`, `CreateSuperAdminPage.tsx`, `AddEditProductModal.tsx`, `useAppDispatch`, `AppShell.tsx`, `authSlice.ts`, `LoginForm.tsx`, `axiosInterceptor.ts`, `toNotify`, `ProfilePage.tsx`, `@tabler/icons-react`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.06906906906906907 - nodes in this community are weakly interconnected._
