"""
JX管理系统 - 邮箱发送模块
QQ 邮箱发送功能
"""
import smtplib
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from email.mime.base import MIMEBase
from email import encoders
import os

# ===== QQ 邮箱配置 =====
SMTP_HOST = "smtp.qq.com"
SMTP_PORT = 587
SMTP_USER = "2787326121@qq.com"
SMTP_PASS = "nfjrsfsqiorkdega"
DEFAULT_FROM = "2787326121@qq.com"
DEFAULT_TO = "2787326121@qq.com"

APP_NAME = "JX管理系统"


def send_email(
    to_addr: str,
    subject: str = None,
    body: str = "",
    attachment_paths: list = None,
) -> tuple[bool, str]:
    """发送邮件

    Args:
        to_addr: 收件人邮箱
        subject: 邮件主题
        body: 邮件正文
        attachment_paths: 附件路径列表

    Returns:
        (success: bool, message: str)
    """
    try:
        msg = MIMEMultipart()
        msg["From"] = SMTP_USER
        msg["To"] = to_addr
        msg["Subject"] = subject or f"[{APP_NAME}] 用户反馈"
        msg.attach(MIMEText(body, "plain", "utf-8"))

        for fp in (attachment_paths or []):
            if not os.path.exists(fp):
                continue
            with open(fp, "rb") as f:
                part = MIMEBase("application", "octet-stream")
                part.set_payload(f.read())
            encoders.encode_base64(part)
            part.add_header(
                "Content-Disposition",
                f"attachment; filename={os.path.basename(fp)}",
            )
            msg.attach(part)

        server = smtplib.SMTP(SMTP_HOST, SMTP_PORT)
        server.starttls()
        server.login(SMTP_USER, SMTP_PASS)
        server.sendmail(SMTP_USER, to_addr, msg.as_string())
        server.quit()
        return True, "邮件发送成功"
    except Exception as e:
        return False, f"邮件发送失败: {e}"
