from __future__ import annotations

from datetime import datetime, timezone
from pathlib import Path
import json
import re

from flask import Flask, jsonify, render_template, request


BASE_DIR = Path(__file__).resolve().parent
CONTENT_FILE = BASE_DIR / "data" / "content.json"
SUBSCRIBERS_FILE = BASE_DIR / "data" / "subscribers.json"
EMAIL_RE = re.compile(r"^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$")

app = Flask(__name__, template_folder=str(BASE_DIR))


def read_json(path: Path, default):
    if not path.exists():
        write_json(path, default)
        return default

    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except json.JSONDecodeError:
        return default


def write_json(path: Path, payload) -> None:
    path.write_text(json.dumps(payload, indent=2), encoding="utf-8")


def ensure_storage() -> None:
    CONTENT_FILE.parent.mkdir(parents=True, exist_ok=True)
    SUBSCRIBERS_FILE.parent.mkdir(parents=True, exist_ok=True)

    if not CONTENT_FILE.exists():
        write_json(CONTENT_FILE, {})

    if not SUBSCRIBERS_FILE.exists():
        write_json(SUBSCRIBERS_FILE, [])


def get_subscribers() -> list[dict]:
    data = read_json(SUBSCRIBERS_FILE, [])
    return data if isinstance(data, list) else []


def get_content() -> dict:
    data = read_json(CONTENT_FILE, {})
    return data if isinstance(data, dict) else {}


ensure_storage()


@app.get("/")
def home():
    return render_template("netflix page.html")


@app.get("/api/content")
def content():
    payload = get_content()
    payload["member_count"] = len(get_subscribers())
    return jsonify(payload)


@app.post("/api/signup")
def signup():
    payload = request.get_json(silent=True) or {}
    email = str(payload.get("email", "")).strip().lower()
    plan = str(payload.get("plan", "Standard")).strip()

    if not EMAIL_RE.fullmatch(email):
        return jsonify({
            "status": "error",
            "message": "Please enter a valid email address."
        }), 400

    subscribers = get_subscribers()

    if any(item.get("email", "").lower() == email for item in subscribers):
        return jsonify({
            "status": "exists",
            "message": "This email is already registered. Try another one or pick a different plan.",
            "total_subscribers": len(subscribers)
        })

    subscribers.append({
        "email": email,
        "plan": plan,
        "subscribed_at": datetime.now(timezone.utc).isoformat()
    })
    write_json(SUBSCRIBERS_FILE, subscribers)

    return jsonify({
        "status": "success",
        "message": f"Membership created for {email} on the {plan} plan.",
        "total_subscribers": len(subscribers)
    }), 201


if __name__ == "__main__":
    app.run(debug=True)
