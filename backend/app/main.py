from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse, JSONResponse
import os
from pathlib import Path
import markdown

app = FastAPI(title="GIS Learning Platform - Backend")

CONTENT_DIR = Path(__file__).resolve().parents[1] / "content"  # /app/content

@app.get("/health")
async def health():
    return {"status": "ok"}

@app.get("/lessons")
async def list_lessons():
    lessons_dir = CONTENT_DIR / "lessons"
    if not lessons_dir.exists():
        return []
    items = []
    for f in sorted(lessons_dir.glob("*.md")):
        items.append({
            "slug": f.stem,
            "title": f.stem.replace("-", " ").title(),
            "path": f"/lessons/{f.name}"
        })
    return items

@app.get("/lessons/{slug}")
async def get_lesson(slug: str):
    lesson_file = CONTENT_DIR / "lessons" / f"{slug}.md"
    if not lesson_file.exists():
        raise HTTPException(status_code=404, detail="Lesson not found")
    text = lesson_file.read_text(encoding="utf-8")
    # Optionally return raw markdown and HTML
    html = markdown.markdown(text, extensions=["fenced_code", "tables"])
    return JSONResponse({"slug": slug, "markdown": text, "html": html})
