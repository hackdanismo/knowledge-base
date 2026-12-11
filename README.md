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

Install the dependencies:

```bash
$ python3 -m pip install markdown
$ python3 -m pip install python-frontmatter
```

Save your dependencies so the environment can be recreated later:

```bash
$ pip freeze > requirements.txt
```

## Build and run

```bash
$ python3 build.py
```

## Start the local web server

```bash
$ python3 -m http.server 8000 --directory dist
```

Example page: [http://localhost:8000/getting-started/](http://localhost:8000/getting-started/)

## Deactivate

```bash
$ deactivate
```