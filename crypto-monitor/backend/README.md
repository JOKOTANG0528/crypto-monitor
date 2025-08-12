# 币圈监控平台 - 后端

这是一个基于 FastAPI 构建的币圈监控平台后端服务，提供前端应用所需的所有 API 接口，包括用户认证、推特数据、钱包监控、贝莱德持仓以及通知管理等。

## ✨ **主要功能**

- **用户认证**：提供用户注册、登录、邮箱验证、密码重置等功能。
- **推特数据**：提供实时推特动态的抓取和管理接口。
- **钱包监控**：提供加密货币钱包地址的资产查询和监控接口。
- **贝莱德持仓**：提供贝莱德等机构的加密货币持仓数据接口。
- **通知管理**：提供系统通知的发送、查询和管理接口。
- **数据存储**：使用 SQLite 数据库存储用户数据和配置。

## 🛠️ **技术栈**

- **后端框架**：FastAPI
- **数据库**：SQLite (通过 SQLAlchemy ORM)
- **认证**：JWT (JSON Web Tokens)
- **异步任务**：Celery (可选，用于处理耗时任务)
- **依赖管理**：pip

## 🚀 **快速开始**

### **1. 克隆仓库**

```bash
git clone [你的后端仓库地址]
cd crypto-monitor-backend
```

### **2. 创建并激活虚拟环境**

建议使用虚拟环境来管理项目依赖：

```bash
python3 -m venv venv
source venv/bin/activate  # Linux/macOS
# 或 .\venv\Scripts\activate  # Windows
```

### **3. 安装依赖**

```bash
pip install -r requirements.txt
```

### **4. 运行数据库迁移 (如果需要)**

如果项目使用了 Alembic 进行数据库迁移，请运行：

```bash
alembic upgrade head
```

### **5. 运行后端服务**

使用 Uvicorn 启动 FastAPI 应用：

```bash
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

服务将在 `http://localhost:8000` 启动。

## ⚙️ **配置**

主要配置位于 `app/core/config.py`。您可以根据需要修改数据库连接、JWT 密钥等。

```python
# app/core/config.py
class Settings:
    PROJECT_NAME: str = "Crypto Monitor API"
    API_V1_STR: str = "/api/v1"
    DATABASE_URL: str = "sqlite:///./crypto_monitor.db"
    SECRET_KEY: str = "YOUR_SUPER_SECRET_KEY"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30

settings = Settings()
```

## 🤝 **贡献**

欢迎提交 Pull Request 或报告 Bug。

