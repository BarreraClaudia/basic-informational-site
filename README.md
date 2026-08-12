# Neon Alley — Basic Informational Site (Express version)

This is the `express` branch of the Neon Alley project — a rebuild
of the original hand-rolled `node:http` server using
[Express](https://expressjs.com/). It's kept as a **separate, unmerged
branch on purpose**, so the two approaches can be compared side by side:
[`main`](../../tree/main) for the vanilla Node implementation, this branch
for the Express one.

## Why this branch exists

The `main` branch solves routing, static file serving, MIME types, and
404/405 handling entirely by hand using `node:http` and `fs/promises`. This
branch solves the same problem using Express, to see how much boilerplate a
framework removes — and to understand what Express is actually doing
underneath its convenience methods, having already built the manual version
first.

## What's different from `main`

|                      | `main` (vanilla `node:http`)                               | `express` (this branch)                                                       |
| -------------------- | ---------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Dependencies         | None (built-in modules only)                               | `express`                                                                     |
| Static file serving  | Manual `fs.readFile` + a hand-built MIME-type lookup table | `express.static(PUBLIC_DIR)` — one line                                       |
| Routing              | Object lookup (`pageRoutes[req.url]`) inside one handler   | no need for routes with option `{ extensions: ['html'] }` in express.static() |
| 404 handling         | `error.code === 'ENOENT'` check inside a `try/catch`       | Catch-all `app.use()` middleware placed last                                  |
| Wrong HTTP method    | Manual `if (req.method !== 'GET')` check                   | Handled implicitly — Express only matches the methods you define routes for   |
| Lines of server code | ~60                                                        | ~20                                                                           |
