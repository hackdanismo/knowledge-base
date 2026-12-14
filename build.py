from pathlib import Path
from urllib.parse import quote
from jinja2 import Environment, FileSystemLoader
from jinja2 import select_autoescape
from markupsafe import Markup
import markdown
import frontmatter
import re
import subprocess

ROOT = Path(__file__).resolve().parent
CONTENT = ROOT / "content"
TEMPLATES = ROOT / "templates"
OUTPUT = ROOT / "dist"
STYLES = ROOT / "src" / "styles"

# Resolve CSS imports and minify them into a single stylesheet.
esbuild = ROOT / "node_modules" / ".bin" / "esbuild"
if not esbuild.is_file():
    raise SystemExit("CSS build dependency missing. Run npm ci first.")

subprocess.run([
    str(esbuild),
    str(STYLES / "main.css"),
    "--bundle",
    "--minify",
    "--legal-comments=external",
    f"--outfile={OUTPUT / 'styles' / 'main.css'}",
], check=True)

subprocess.run([
    str(esbuild),
    str(ROOT / "src" / "scripts" / "code-blocks.js"),
    "--bundle",
    "--minify",
    f"--outfile={OUTPUT / 'scripts' / 'code-blocks.js'}",
], check=True)

subprocess.run([
    str(esbuild),
    str(ROOT / "src" / "scripts" / "nav.js"),
    "--bundle",
    "--minify",
    f"--outfile={OUTPUT / 'scripts' / 'nav.js'}",
], check=True)

subprocess.run([
    str(esbuild),
    str(ROOT / "src" / "scripts" / "sidebar.js"),
    "--bundle",
    "--minify",
    f"--outfile={OUTPUT / 'scripts' / 'sidebar.js'}",
], check=True)

# Remove separate stylesheets left by the previous copy-based build.
for name in ("reset.css", "structure.css", "grid.css"):
    (OUTPUT / "styles" / name).unlink(missing_ok=True)

# Initialise Jinja2
env = Environment(
    loader=FileSystemLoader(TEMPLATES),
    autoescape=select_autoescape(["html", "xml"])
)

# Create a central document index
documents = []

# Stage 1: Discover and index all Markdown documents
for file in sorted(CONTENT.rglob("*.md")):

    post = frontmatter.load(file)

    relative = file.relative_to(CONTENT)
    output_path = relative.with_suffix(".html")

    template_name = post.get("template", "layout")

    if not isinstance(template_name, str) or not re.fullmatch(
        r"[a-zA-Z0-9_-]+", template_name
    ):
        raise ValueError(f"Invalid template: {template_name}")

    document = {
        "title": post.get(
            "title", file.stem.replace("-", " ").title()
        ),
        "description": post.get("description", ""),
        "author": post.get("author", ""),
        "order": post.get("order", 999),
        "tags": post.get("tags", []),
        "featured": post.get("featured", False),
        "template": template_name,
        "url": quote(output_path.as_posix()),
        "output_path": output_path,
        "is_homepage": relative.as_posix() == "index.md",
        "content": Markup(markdown.markdown(
            post.content,
            extensions=["fenced_code", "tables", "toc"]
        ))
    }

    documents.append(document)

# Sort documents by order, then title
documents.sort(
    key=lambda doc: (doc["order"], doc["title"])
)

# Exclude the homepage from the article list
pages = [
    doc for doc in documents
    if not doc["is_homepage"]
]

# Group pages by top-level directory for mega menu sections
nav_groups_map = {}
for doc in pages:
    parts = doc["output_path"].parts
    section_key = parts[0] if len(parts) > 1 else "general"
    if section_key not in nav_groups_map:
        section_title = (
            "General"
            if section_key == "general"
            else section_key.replace("-", " ").upper()
            if len(section_key) <= 4
            else section_key.replace("-", " ").title()
        )
        nav_groups_map[section_key] = {
            "key": section_key,
            "title": section_title,
            "pages": [],
        }
    nav_groups_map[section_key]["pages"].append(doc)

nav_groups = list(nav_groups_map.values())

# Stage 2: Generate all HTML pages
for document in documents:

    template = env.get_template(
        f"{document['template']}.html"
    )

    root_prefix = "../" * (len(document["output_path"].parts) - 1)

    page = template.render(
        **document,
        pages=pages,
        nav_groups=nav_groups,
        documents=documents,
        root_prefix=root_prefix,
        current_url=document["url"],
        stylesheet_url=root_prefix + "styles/main.css",
        code_script_url=root_prefix + "scripts/code-blocks.js",
        nav_script_url=root_prefix + "scripts/nav.js",
        sidebar_script_url=root_prefix + "scripts/sidebar.js",
    )

    destination = OUTPUT / document["output_path"]

    destination.parent.mkdir(
        parents=True, exist_ok=True
    )

    destination.write_text(
        page, encoding="utf-8"
    )

    print(f"Generated: {destination}")

print(f"Build complete. {len(documents)} pages generated.")
