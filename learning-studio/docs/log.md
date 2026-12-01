# Learning Log

- [Week 1: Project files](#week-1-project-files)
- [Week 2: Semantic HTML & layout](#week-2-semantic-html--layout)

---

## Week 1: Project files

| File                | What it does                                                                                                                                                  |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `package.json`      | Project details such as name, visibility and version. Also lists the scripts, dependencies and dev dependencies, with acceptable versions.                   |
| `tsconfig.app.json` | Type-checking rules. Vite doesn't check types, so this file tells the TS compiler (`tsc`) how strict to be and which files to check.                         |
| `vite.config.ts`    | Settings for Vite, the tool that runs and builds the app. Right now it only has the React plugin.                                                            |
| `eslint.config.js`  | Linting rules. Many rules can be added or tweaked to match the code quality standards you want.                                                              |
| `index.html`        | The entry point to the app. Vite follows the `<script>` tag (its `src` is `/src/main.tsx`), and the app runs inside the `<div id="root">`.                     |

---

## Week 2: Semantic HTML & layout

### 1. Why use `<nav>` and `<main>` instead of `<div>`, and who benefits?

A `<div>` is a generic box with no specific purpose, while `<nav>` (major navigation blocks) and `<main>` (the page's unique content) have one.

Even though a `<div>` can be styled to look identical to a nav sidebar, the code is much clearer and more readable when the proper element is used.

### 2. When would you choose flexbox, and when grid?

|                  | Flexbox                                                                 | Grid                                                                      |
| ---------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| **Dimensions**   | One (a row _or_ a column)                                               | Two (rows _and_ columns together)                                         |
| **Works from**   | The content out                                                         | The layout in                                                             |
| **Who decides?** | The items' sizes mostly decide the layout; flex shares out leftover space | You define the structure first, then place items into it; the container decides |

**Use flexbox when:**

- Items sit in a single line or column
- Items should size to their content (e.g. a label next to an input)

**Use grid when:**

- The page has an overall layout: sidebar + main + header, the classic app shell
- Things must line up in both directions: card galleries, dashboards, forms where labels and inputs line up in columns
- Items need to span or overlap: one card covering 2 columns, or stacking items in the same cell

> **Rule of thumb:** _"If I add another item, should it line up with anything above or below it?"_
>
> - **No**, it just joins the line → **flexbox**
> - **Yes**, it has to fit the columns → **grid**

### 3. What does "mobile-first" mean in how you wrote the Tailwind classes?

Unprefixed utilities apply to **all** screen sizes. Prefixed ones (like `md:`) only apply **at that breakpoint and above**.
