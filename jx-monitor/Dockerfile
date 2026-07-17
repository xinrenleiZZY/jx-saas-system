# JX管理系统 - 监控服务（待开发）
FROM python:3.12-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

RUN echo 'print("JX监控服务 - 待开发")' > main.py

CMD ["python", "main.py"]
