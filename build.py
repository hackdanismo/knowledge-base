from pathlib import Path
from urllib.parse import quote
from jinja2 import Environment, FileSystemLoader
from jinja2 import select_autoescape
from markupsafe import Markup
import markdown
import frontmatter
import re

ROOT = Path(__file__).resolve().parent
CONTENT = ROOT / "content"
TEMPLATES = ROOT / "templates"
OUTPUT = ROOT / "dist"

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

# Stage 2: Generate all HTML pages
for document in documents:

    template = env.get_template(
        f"{document['template']}.html"
    )

    page = template.render(
        **document,
        pages=pages,
        documents=documents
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
