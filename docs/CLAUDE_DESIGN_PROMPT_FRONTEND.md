# PROMPT FOR CLAUDE DESIGN — Wijekoon Enterprises web admin: design every screen the redesign is still missing

> Paste this whole file to Claude Design. It is self-contained. It was written on 22 Nov 2026 from the shipped web admin (`Frontend/src`, React 19 + TypeScript + Vite + Mantine 9) and from the existing design boards (`Redesign/1.pdf` … `8.pdf`, the "Ledger · Forest" web redesign). Items tagged **[PROPOSAL]** are not built yet.

---

## 0. Your role and what to deliver

You are the **principal product designer** for a Sri Lankan trading back-office. The web admin already uses **Ledger · Forest**. The first design round (8 PDFs) designed login, forgot-password, dashboard, customers, suppliers, products, a read-only sales list, the cheques list, settings (profile, users, roles) and the system states. Since then the product gained **supplier purchase orders, bank accounts, business rules, a cheque lifecycle, payment due reminders, audit logs, a super-admin notification centre, sale create/edit with split payments** and more. **None of those have designs.** Several earlier boards are also out of date because the product owner changed the overlay rule (Section 1.4).

Deliver the missing designs **in the exact format of the existing boards**: every screen as **Desktop 1280 light + dark, Tablet 768 light + dark, Mobile 375 light + dark** (sliced if tall), same sample-data style, same annotation style. For states and dialogs that are identical across breakpoints, desktop light + dark plus one mobile frame is enough. Do not redo what is already designed (Section 2). Everything in Parts A–F already works in the product and only needs a design; Part G is [PROPOSAL].

Order: Part A (Orders) → B (Cheques) → C (Sales) → D (Settings: banks, business rules, audit logs, notifications, profile extras, users/roles updates) → E (auth + system + global chrome) → F (components) → G (proposals).

---

## 1. Context you must respect

### 1.1 Product and users

Staff of _Wijekoon Enterprises_ (hardware and paint trading) use the web admin on desktop, tablet and phone. They manage customers, suppliers, products, **sales** (to customers), **orders** (purchases from suppliers), **cheques** (post-dated customer cheques; our own cheques to suppliers) and the team. Currency LKR. Permission-gated (`module:action`, e.g. `order:read`): a user without access gets the in-shell **403** page; buttons the user cannot use are **hidden**, not disabled. A **super admin** exists and sees one extra Settings tab.

### 1.2 Responsive rules (existing, keep)

Breakpoints: mobile < 768 (48em), tablet 768–992, desktop ≥ 992 (content max width token `--ldg-content-max`). Sidebar: 240 desktop → **56 px icon rail with tooltips on tablet** → burger drawer (280) on mobile. Header 48 px. On mobile **tables become stacked cards** (primary column = title, badge column top-right, remaining columns = label/value list, wide View/Edit buttons + trash), the page's **primary action is pinned in a fixed bottom bar** (except pages with an inline action: customer detail, order detail, bank detail), **modal footers are sticky with equal-width buttons**, all controls ≥44 px below 992. List pages keep their state in the URL (`?q&sort&dir&page&size&filters`), have a Comfortable (52) / Dense (40) density toggle, a Search + Clear toolbar (filters apply on Search; clearing one filter applies at once), "Showing a–b of N", Rows 10/25/50 and pagination.

### 1.3 Ledger · Forest tokens (unchanged; use semantic names, never raw hex)

Accent forest `#0F5C4F` (dark `#34B79C`), warm stone neutrals (light surface `#F4F2EE`, raised `#FFFFFF`; dark `#151412`/`#1E1C19`), tones success/warning/danger/info/accent/neutral each with text/fill/subtle/border. IBM Plex Sans + Plex Mono (`.mono` for IDs, SKUs, cheque and account numbers; `.num` tabular numerals), Noto Sinhala/Tamil fallback. Type: display 30/600, H1 24/600, H2 20/600, H3 16/600, body 14, small 13, caption 12, eyebrow uppercase. Radius 8 cards / 6 controls. Money `LKR 12,500.00` (table `12,500.00` right aligned), date `08 Nov 2026`, date-time `08 Nov 2026, 14:05`, phone `077 123 4567`, empty `—`, relative time "5m ago". Dates in Colombo time.

### 1.4 Rules of the system (the product owner changed the overlay rule — it supersedes `8.pdf`)

1. **Status is never colour alone**: tone + icon + sentence-case text.
2. **Overlays: every form, detail view and confirmation is a centred modal.** Form modals are 520 / 600 / 680, detail dialogs 540, confirms 480. **Drawers exist ONLY for the Notifications bell panel and "My activity" (520 px, slide from the right, full width on phones).** The old boards drew customer/supplier/product/sale/user/role _detail drawers_ and product/cheque _form drawers_; these must be **re-drawn as modals** (Part F5). The role editor stays a full page.
3. Forms: required marker, helper text, inline error with icon, error summary banner "Fix 3 fields before saving", "Discard unsaved changes?" confirm when closing dirty, no close on Esc/outside while saving. Success/error **toasts** bottom-right (bottom, full width on phones), auto-close 5 s (errors 8 s), de-duplicated.
4. Every list has these states: loading skeleton, first-use empty (with the create button), filtered-empty (with "Clear search/filters"), error ("X couldn't be loaded" + "Try again"), no-access (403 page).

---

## 2. Already designed in `1.pdf`–`8.pdf` — DO NOT redo

Concept + design system (tokens, foundations, components 1–3) · Login (default, validation, failed, submitting) · Forgot password 3-step flow (request, verify, new password, success) · Dashboard · Customers list, **customer detail page**, edit customer modal · Suppliers list, edit supplier modal · Products list, product form · read-only Sales list · Cheques list + edit cheque · Orders "Not available yet" placeholder · Settings: Profile, Users list, Roles list, role editor page · Detail drawers (to be converted to modals) · Confirm dialogs · Toasts · Loading/empty/error states for Customers · 404 · 403 · route-crash page · mobile navigation drawer · developer handoff.

---

# PART A — ORDERS (supplier purchase orders): the whole module is missing

Routes: `/app/orders`, `/app/orders/new`, `/app/orders/:id` (full page), `/app/orders/:id/edit`. Permissions `order:read/create/update/delete`, `payment:create/update`, `supplier:read`, `bank:read`. The sidebar "Orders" item is a real item now (remove the "Not available yet" treatment and the disabled matrix row).

### A1. Orders list

- Header "Orders" — "Goods you buy from suppliers, what is paid and what is owed." **Create order** (+). Search "Search order no., supplier or invoice ref."; filters Payment status (Unpaid / Partially paid / Paid), Order status (Pending / Partly received / Received / Cancelled), Supplier, Order date range, **Overdue only** toggle.
- Columns: Order no. (mono, link to the order page) · Supplier · Date · Amount · Paid · Owed · Payment badge · Order badge · Created by (columns hide at tablet). Row actions View (opens detail page), Edit (not when cancelled), Delete. Mobile card version.
- Badges: payment Paid=success, Partially paid=info, Unpaid=warning, **Overdue = danger replaces the payment badge**; order status Received=success, Partly received=info, Pending=warning, Cancelled=neutral.
- Empty: "Add the goods you buy from suppliers. Payments and what you owe are tracked on each order."

### A2. Order detail page (`/orders/:id`, a page, not a pane)

Breadcrumb Trading › Orders › WD-PO-007; title with order-status badge and Overdue badge; inline actions: **Record payment** (primary), **Receive goods**, **Edit**, **Cancel order**, **Delete**. Cards: **Order** (invoice/ref, order date, expected delivery, payment due, created by/at, notes), **Supplier**, **Payment** (net total, paid, outstanding, payment status), **Items** (flush table: product + mono SKU·size, qty, price, discount, tax, **received r/q**, line total; totals Subtotal / Discount / Tax / Shipping / Other / Net total), **Payment history** (subtitle "Payments are reversed, never deleted.": rows with method, amount, date, reference, recorded by, status badge completed/returned/reversed, cheque badge, "Reason: …" when reversed; per-payment actions menu — _Mark cleared_, _Mark returned_ for cheque payments, _Reverse_ for cash only; empty "No payments yet" / "No payments yet: on credit until {date}"). Info alert "This order was cancelled" (with reason). Loading skeleton; error "This order couldn't be loaded" + Retry. Mobile layout.

### A3. Create / Edit order — 2-step page

Header "Create order" / "Edit order WD-PO-007", "Unsaved changes" badge, stepper **1 Order details → 2 Payment** (labels collapse on mobile), left column forms + sticky **Order summary** card on the right, footer Cancel / Next / Back / "Confirm order" / "Save changes". Leaving dirty → "Discard unsaved changes?" dialog. Error summary "One thing needs fixing" / "3 things need fixing".

- **Step 1** — card "Order": Supplier*, Order date, Supplier invoice/ref., Expected delivery, Notes. Card "Items": "Add item"; each item box "Item 1" (remove icon) with Product (that supplier's products only), Price, Qty (decimals), Discount %, Tax %, "Line total". Empty: "Select a supplier to see the items you can order from them." / "No items for this supplier — Go to products". Card "Order adjustments": Shipping, Other expenses, Tax, Discount.
- **Step 2 (new)** — card "Payment" (subtitle "Credit is whatever cash and cheques do not cover."): **Cash** typed, **Credit** disabled & computed, **Credit due date** (default order date + 30 days, helper), "Fully allocated" / over-allocated indicator, **"Add cheque"**; each cheque row has a segmented **Our cheque | Customer cheque**: _Our cheque_ — Amount, Cheque date, Bank account (our active accounts), 6-digit Cheque number; _Customer cheque_ — a select of transferable customer cheques (amount comes from the cheque, not typed; cheques already used in another row are excluded). Both show "Expected to clear about {date} (set in Settings → Business rules)".
- **Step 2 (edit)** — only Credit due date + Paid / Outstanding, with "Payments are recorded, returned and reversed from the order's page."
- **Locked state** (payments exist or goods received): warning alert "Items are locked" + disabled item/supplier fields.
- **Summary card**: items "Product × qty" with amounts (placeholder "Items you add appear here."), Subtotal, Shipping, Other, Tax, Discount, **Net total**, payment breakdown on step 2.

### A4. Order dialogs (modals)

**Record payment** (680): segmented **Cash | Credit | Our cheque | Customer cheque**; payable balance shown; Cash / Our cheque amount (defaults to payable; "More than the payable balance"), date, Reference, Notes; Credit = due date only, button "Save credit terms"; Customer cheque select; Our cheque bank account / number / date / payee (defaults to supplier's cheque name); footnote "A cheque counts as paid straight away. If the bank returns it, mark it returned and the amount comes off." **Receive goods**, **Update cheque** (two option cards: Cleared — "Normally this happens by itself at 23:59 on the clearing day." / Returned — "The bank sent it back: the amount comes off the order."; optional note), **Cancel order**, **Reverse payment** (reason), **Delete order** confirms.

---

# PART B — CHEQUES: lifecycle and actions (update + new)

Customer cheque statuses: **RECEIVED → DEPOSITED → CLEARED**, **TRANSFERRED** (given to a supplier by an order payment), **RETURNED** (allowed any time, even after clearing; can then be **deposited again**). **No Cancelled status.** Clearing happens automatically at a time set in Business rules (default 23:59 Sri Lanka time).

- **List** (update the existing board): columns Cheque no. (mono) · Customer · Sale · Bank/branch · Deposit date · **Clears by** · Amount · Status; add a **Status filter** [PROPOSAL]. Status badges: RECEIVED is date-driven (Deposit date passed danger / Due today warning / Upcoming info); Deposited info, Transferred info, **Cleared success, Returned danger**.
- **Header buttons**: **Add cheque** (primary) · **Deposit cheques** · **Create cheque** — the latter two are "coming soon" (info toast). Design three buttons incl. tablet wrap and the mobile bottom bar with several actions.
- **Cheque detail dialog** (540): status badge, **actions by status** — RECEIVED: Deposit; DEPOSITED: Mark cleared, Mark returned; CLEARED: Mark returned; RETURNED: Deposit again; TRANSFERRED: none, note "With a supplier. Clear, return or take it back from that order's payments." Details: Deposit date, Expected clearing, Bank, Branch, "Deposit limit: Overridden when saved" (when so), **History** list (status · date · by).
- **Status confirm dialog** for each action (Deposit shows "Expected to clear {date}"), optional note.
- **Add / edit cheque modal**: Customer, Related sale, Cheque number (6 digits), Bank + Branch (searchable selects), Amount, **Deposit date with a hard limit ("Up to 90 days ahead") and NO override checkbox** (the override lives only on sale cheque rows). Transferred cheques can't be edited/deleted (design the blocked message).
- A small **lifecycle legend** (allowed moves) for the dialog or a help popover.

---

# PART C — SALES: create/edit page and updated detail (the web boards show a read-only list)

- **Sales list** (update): remove the "Read-only here" banner; add **Create sale**, row Edit, Delete; Payment-method badge (Cash / Credit / Cheque / **Split**); filter Payment status; description "Record and review sales."
- **Sale detail dialog** (540, replaces the drawer): Payment method, **Payments** (per-method amounts when split), Status, Customer, **Payment due date**, **Notes**, **Related cheque(s)** (mono number + amount, links to Cheques), Items table, Shipping / Other / Discount / Tax / **Net total**.
- **Create / Edit sale — 2-step page** (same chrome as the order page): Step 1 "Sale details" cards — _Sale details_ (Customer*, Sale date, **Notes**, max 500), _Items_ ("Add item", product select "name · size (SKU)", Unit price, Quantity, Discount %, Tax %, line total, empty "No products yet — Go to products"), _Order adjustments_. Step 2 "Payment" card (subtitle "Credit is whatever cash and cheques do not cover."): **Cash** typed · **Credit** computed ("Calculated from the rest") · **Payment due date** (only when credit > 0; helper "Sale date + 30 days unless you change it") · allocation indicator · **Cheques**: "Add cheque" + rows "Cheque N": Amount, **Deposit date** (helper "Up to 90 days ahead" / "Limit overridden for this cheque"; checkbox **"Allow a later date (override)"** hidden when **Strict mode** is on), **Bank + Branch** searchable selects, **Cheque number** (6 digits, mono). Errors: "Select a bank", "Select a branch", "Must be 6 digits", "Same cheque entered twice", "Cash and cheques are LKR X over the net total". Edit-only warning "Cheque records differ from the sale". No-permission text "You don't have permission to add cheques." Sticky Order summary.

---

# PART D — SETTINGS (tabs: Profile · Users · Roles · Banks · Business rules · Audit logs · Notifications)

Header "Settings" — "Your profile and the settings you can manage." (or "Your profile and password." when only Profile). **Scrollable routed tabs** with 16-px icons (icons hidden below 768); each tab portals its primary button (Add user, New role, Add bank account, Send notification…) into the header action slot. Design the tab bar with 7 tabs on desktop/tablet/mobile.

### D1. Profile extras

The Profile tab exists; design its **modals**: Edit profile, **Avatar picker** (initials + illustrated avatars), **Change password**; plus **Change password required** page (below).

### D2. Users and Roles — updates

Users list/detail/form exist in the boards. Update: detail drawer → **detail dialog** with Active switch ("Inactive users can't sign in"), **Reset password (emailed)** action and confirm; own row can't be edited/deleted; Roles multi-select. **Roles**: new-role page (add mode), permission matrix modules now include **Orders, Banks, Payments, Business rules, Audit logs**; rule "Create/Edit/Delete include View automatically"; the form only offers permissions the signed-in user holds; "Unsaved changes".

### D3. Banks (new) — `/settings/banks`, `/settings/banks/:id`

- List: "Banks" — "The business bank accounts used for issued cheques." **Add bank account**. Search; filters Status, Account type (Current/Savings/Other). Columns Bank · Branch · Account name · **Account no. (mono, masked `****1234`)** · Type · Status; row View opens the **bank detail page**.
- **Bank detail page** (inline action, breadcrumb Settings › Banks › name): cards Details (Account name, full Account no., Bank "Name (code)", Branch "Name (code)", Type, Notes, Created, Active badge) and **Issued cheques** table (mono cheque no., supplier, order no., date, amount, status ISSUED=warning / CLEARED=success / RETURNED=danger; empty "No cheques issued from this account yet."). Edit / Delete (blocked with message if it issued cheques: "deactivate it instead").
- **Add/Edit modal** (600): **Bank + Branch searchable selects** (reference list of Sri Lankan banks "Name (code)"; branch disabled until a bank is picked; "No bank found"/"No branch found"), Account number (mono, 4–34 letters/digits/dashes, kept as text), Account name, Account type, Active switch, Notes.

### D4. Business rules (new) — `/settings/rules`

A form page (not a list), cards in a 3-column grid at desktop / 2 / 1; whole-day inputs; "Last changed {date time}"; **Reset to defaults** and **Save**; view-only users see disabled fields + "You can view these rules but not change them."

1. **Cheque clearing** — After depositing a customer cheque (2) · After transferring to a supplier (2) · For cheques we issue (2) · **Clearing time (Sri Lanka)** time select, default 23:59.
2. **Payment due dates** — Customer sales on credit (30) · Supplier orders (30) · **Due check time (Sri Lanka)**, default 06:00.
3. **Cheque deposit limit** — Latest cheque deposit date (90 days) · **Strict** switch ("When on, a later date can't be allowed: the override option disappears.").
   4/5. **Customer sale due reminders** and **Supplier order due reminders** — "Send reminders" switch · Remind before (days, default 5; "Also notifies on the due day and every day while overdue.") · **Notify these roles** multi-select (only roles that can view sales/orders) · footnote "The super admin is always notified of due and overdue payments, whether this is on or not."
   States: loading, error "Couldn't load business rules", saved toast "Business rules saved".

### D5. Audit logs (new)

List "Audit logs" — "What people did, newest first." Filters: User, Action, Module, Operation, Outcome, Date range. Columns When · User · Action badge · Module · Entity · Description · Status (Success/Failed). Detail dialog (540): description, badges incl. **warning "Integrity check failed — this entry does not match its signature"**, User, Module, Entity, Record, **"What changed" Before (danger) → After (success)**, "Created with" / "Deleted record", "Where from" (IP, request id, device, integrity). Mobile cards.

### D6. Notifications — super admin only (new)

Header "Notifications" — "Everything the system sent to people, and whether they opened it." **Send notification** at the right of the header, title block left. Search; filters Status ("Opened by everyone" / "Not opened by everyone"), Sent date range. Columns Sent at · To ("Name · email" / "12 people") · From (Administrator / System) · Title · Message · **Opened** ("Opened" / "Not opened" / "3 of 12 opened") · Last opened at. **Detail dialog** with message, From, and a **scrollable recipient list** (name, email, exact opened date-time or "—", Opened / Not opened badge). **Send notification modal** (600): Title* (120), Message* (2000), **Send to** segmented All users / Specific users / Specific roles, multi-selects, checkbox **"Also send me a copy"**, live hint ("Every active user, including you."), toast "Sent to 12 user(s)". A page-level 403 for non-super-admins.

---

# PART E — AUTH, SYSTEM AND GLOBAL CHROME (missing pieces)

- **Create super admin** (`/create-super-admin`): title "Create the Super Admin", fields Full name, Email ("The temporary password is sent here."), Mobile, **Setup token** (password-style, "Provided by your system administrator."), errors ("The setup token is incorrect."), danger alert "Setup failed", the **"System Already Initialized"** view.
- **Change password required** (`/change-password-required`): "Choose a new password" — Temporary password, New password, Confirm; alert "Couldn't change the password".
- **SystemGate pages**: "Can't reach the server" (code Offline, Try again), "System Setup Required" (code Setup, Check again).
- **Notifications bell drawer** (one of the two drawers): bell with red count ("99+"), drawer "Notifications": "N unread"/"All caught up", "Mark all read", rows with unread dot, bold title, 2-line message, relative time, **detail mode** ("Back to list", title, full date-time, message), "Load more", empty "No notifications — You're all caught up.", error with Retry. Show an automatic notice ("Payment overdue — Sale WD-S-014 · Rs. 50,000.00 unpaid · due 01 Dec 2026 (2 days overdue)") and a manual one from the super admin.
- **My activity drawer**: "My activity", rows "description" + "5m ago · 08 Nov 2026, 14:05", Load more, empty "No activity yet — Your actions appear here."
- **Account menu**: name + email, Profile, **My activity**, Log out. **Theme toggle** in header.
- Existing 404/403/crash boards need the new "Orders / Banks / Business rules / Notifications" 403 variants only if copy changes (section name in the title).

---

# PART F — COMPONENTS TO ADD / CHANGE

1. **Bank/branch searchable selects** (bank "Name (code)", branch disabled until bank), **Deposit date input** (hard limit helper; override checkbox variant; strict variant), **time select** (30-min steps), **multi-select role chips/select**, **6-digit mono input**, **money input** ("LKR " prefix), **percent input**, **PinInput** exists.
2. **Stepper** "Step N of 2" with labels, **sticky Order summary**, **allocation indicator**, **item box** ("Item N", remove, line total), **cheque row card**, **segmented Our cheque | Customer cheque**, **option card** (tappable outlined choice).
3. **Badges** added to the sheet: order payment (Paid/Partially paid/Unpaid/**Overdue**), order status, payment row (completed/returned/reversed), customer cheque lifecycle (Received date-driven, Deposited, Transferred, Cleared, Returned), issued cheque (Issued/Cleared/Returned), audit Success/Failed, notification Opened/Not opened/"3 of 12 opened", customer type (Individual accent + person, Hardware store warning + storefront), "Not available yet" retired for Orders.
4. **Detail dialog** (540, scrolling body max 65 dvh, footer Close + actions), **FormModal** sizes, **StatusSection** (STATUS eyebrow + row with Switch), **InlineAlert** (info/warning/danger/success + title + action), **SectionCard** (title/subtitle/action/flush), **DetailList** (grouped, stacked variant), **Payment history row** with actions menu, **recipient row**, **before/after diff row**, **timeline/activity row**.
5. **Conversion sheet**: show how each old drawer from `6.pdf` (customer, supplier, product, sale, user, role detail; product and cheque form) is re-drawn as a modal at desktop/tablet/mobile (mobile = full-height sheet with sticky footer).
6. **Settings tab bar**, **density toggle**, **Refresh** button (optional), **page header** with breadcrumb + title + badge + inline vs pinned actions.

---

# PART G — [PROPOSAL] flows behind buttons that are "coming soon"

1. **Add cheque — record a cheque received from someone**: customer, optional sale, bank + branch, 6-digit number, amount, deposit date (hard limit), becomes RECEIVED.
2. **Deposit cheques — deposit to the bank**: pick **our bank account** and deposit date, a checklist of RECEIVED / RETURNED cheques with running total, "Deposit n cheques", result list with each new "Clears by".
3. **Create cheque — our own cheque**: our bank account, payee/supplier, cheque date, 6-digit number, amount, optional order, notes, expected clearing date.

---

## 8. Sample data (match the existing boards)

Customers Nuwan Perera, Lanka Hardware Traders (Hardware store), Dilani Fernando; supplier Lanka Paints Ltd (cheque name "Lanka Paints (Pvt) Ltd"); sales `WD-S-001…`, orders `WD-PO-001…`; cheques 004217 / 004390 / 200001; bank 7056 Commercial Bank PLC / branch 045; our account `****4821`; users Chathura Prasanga (super admin), Ruwan Wijekoon (Admin); roles Sales staff / Accountant / Admin. **Today = 22 Nov 2026.**

## 9. Output format and acceptance checklist

- One board set per screen: Desktop 1280 light + dark, Tablet 768 light + dark, Mobile 375 light + dark, plus loading / empty / error / no-access states for Orders, Banks, Audit logs, Notifications (reuse the Customers pattern, show page-specific copy), plus form-with-errors frames ("Fix 3 fields before saving") for every new form.
- Annotate sizes, tokens, copy (use the quoted strings), Mantine component mapping per the existing handoff table (Stepper, Modal, Drawer only for the two exceptions, Table → cards on mobile, PinInput, Switch, MultiSelect, Pagination, Notifications), and any deviation from the existing boards with the reason.
- Confirm in your notes: only two drawers exist (Notifications, My activity); every status uses tone + icon + text; all controls ≥44 px below 992; dark mode checked; nothing truncated at 375; URL-state list behaviour unchanged.
- End with a **screen index** mapping each new board to its React file: Orders → `src/pages/orders/*`, Cheques → `src/pages/cheques/*`, Sales → `src/pages/sales/*`, Banks/Business rules/Audit logs/Notifications/Profile → `src/pages/settings/*`, auth → `src/pages/*Page.tsx` + `src/components/*Form.tsx`, shell → `src/components/AppShell.tsx`, `NotificationsBell.tsx`, `ActivityDrawer.tsx`, `SideDrawer.tsx`, and a **component delta list** (Part F).
