# knowledge-base

Create the `.gitignore`:

```
.venv/
__pycache__/
```

## Create the virtual environment

From the project root, create the virtual environment:

```bash
$ python3 -m venv .venv
```

Activate the virtual environment. The terminal prompt should now start with `(.venv)`. This will generate a `.venv` directory/folder in the project root.

```bash
$ source .venv/bin/activate
```

Install all dependencies from the project's requirements file:

```bash
$ .venv/bin/python -m pip install -r requirements.txt
```

## Build and run

Install Node.js and the CSS build dependency before the first build:

```bash
$ npm ci
```

```bash
$ .venv/bin/python build.py
```

This uses the project's virtual environment even when it is not activated.
If `python3 build.py` reports `ModuleNotFoundError: No module named 'jinja2'`,
use the command above, or activate `.venv` with `source .venv/bin/activate` first.

## Stylesheets

`src/styles/main.css` is the shared stylesheet entry point. It uses CSS
`@import` statements to load `reset.css`, `structure.css`, and `grid.css` in
that order. Add further imports there as needed.

The Python build runs esbuild to resolve the imports and minify all imported
CSS into `dist/styles/main.css`. Only that stylesheet is published; the three
source stylesheets stay in `src/styles/`. Both HTML templates link to
`main.css`, using a relative path that also works for nested pages.
Existing template-specific styles remain in the templates.

## Start the local web server

```bash
$ python3 -m http.server 8000 --directory dist
```

Example page: [http://localhost:8000/getting-started/](http://localhost:8000/getting-started/)

## Deactivate

```bash
$ deactivate
```
