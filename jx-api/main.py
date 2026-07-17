"""
JX管理系统 - FastAPI 后端（部门框架版）
提供基本信息、健康检查、设置读取等基础 API
"""
import json
import os
import logging
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional

from email_sender import send_email, APP_NAME

# ===== 路径配置 =====
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.getenv("JX_DATA_DIR", os.path.join(BASE_DIR, "..", "JX-应用框架"))
SETTINGS_FILE = os.path.join(DATA_DIR, "settings.json")

app = FastAPI(title=APP_NAME, version="5.2.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

logger = logging.getLogger("jx_api")


# ===== 数据模型 =====

class EmailRequest(BaseModel):
    to_addr: str
    subject: Optional[str] = None
    body: str = ""
    attachment_paths: Optional[list[str]] = None


class SettingsUpdate(BaseModel):
    theme: Optional[str] = None


# ===== 工具函数 =====

def read_json(path: str) -> dict:
    if not os.path.exists(path):
        return {}
    try:
        with open(path, "r", encoding="utf-8") as f:
            return json.load(f)
    except (json.JSONDecodeError, IOError):
        return {}


def write_json(path: str, data: dict):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)


# ===== API Routes =====

@app.get("/api/health")
def health():
    return {"status": "ok", "app": APP_NAME, "version": "5.2.0"}


# ── 应用信息 ──

@app.get("/api/info")
def get_app_info():
    return {
        "name": APP_NAME,
        "version": "5.2.0",
        "developer": "IT-钟",
        "phone": "18072740843",
    }


# ── 设置 ──

@app.get("/api/settings")
def get_settings():
    return read_json(SETTINGS_FILE)


@app.put("/api/settings")
def update_settings(update: SettingsUpdate):
    settings = read_json(SETTINGS_FILE)
    if update.theme is not None:
        settings["theme"] = update.theme
    write_json(SETTINGS_FILE, settings)
    return {"status": "ok", "settings": settings}


# ── 邮箱 ──

@app.post("/api/email/send")
def email_send(req: EmailRequest):
    success, msg = send_email(
        to_addr=req.to_addr,
        subject=req.subject,
        body=req.body,
        attachment_paths=req.attachment_paths,
    )
    if success:
        return {"status": "ok", "message": msg}
    raise HTTPException(status_code=400, detail=msg)


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
