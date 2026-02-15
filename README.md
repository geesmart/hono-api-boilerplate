# Hono API Boilerplate

A production-ready API boilerplate based on [Hono](https://hono.dev/), featuring TypeScript, PostgreSQL, Redis, JWT authentication and enterprise-grade best practices.

## ✨ 特性

- 🚀 **Hono** - 轻量级、高性能的 Web 框架
- 🔷 **TypeScript** - 完整的类型支持
- 🗄️ **PostgreSQL** - 使用 Drizzle ORM 进行数据库操作
- 🔐 **JWT 认证** - 基于 Jose 的 JWT 认证系统
- 📝 **Zod 验证** - 请求参数验证
- 📊 **Pino 日志** - 高性能日志系统
- 🔴 **Redis** - 可选的缓存支持
- 🎯 **模块化架构** - 清晰的代码组织结构

## 📁 项目结构

```
hono-api-boilerplate/
├── src/
│   ├── config/                 # 配置文件
│   │   ├── adapter.ts          # 服务适配器配置
│   │   └── error-code.ts       # 错误码定义
│   ├── core/                   # 核心模块
│   │   ├── db/
│   │   │   └── schema.ts       # 数据库 Schema 定义
│   │   ├── helper/
│   │   │   ├── error.helper.ts # 错误处理助手
│   │   │   └── zod.helper.ts   # Zod 验证助手
│   │   ├── lib/
│   │   │   └── biz.exception.ts # 业务异常类
│   │   ├── middleware/
│   │   │   ├── auth.middleware.ts    # JWT 认证中间件
│   │   │   ├── load-config.ts        # 配置加载中间件
│   │   │   └── response.middleware.ts # 响应格式化中间件
│   │   ├── plugins/
│   │   │   ├── pino.ts         # Pino 日志插件
│   │   │   ├── postgres.ts     # PostgreSQL 插件
│   │   │   └── redis.ts        # Redis 插件
│   │   └── utils/
│   │       ├── jwt.util.ts     # JWT 工具函数
│   │       └── password.util.ts # 密码加密工具
│   ├── modules/                # 业务模块
│   │   └── user/
│   │       ├── user.controller.ts # 用户控制器
│   │       ├── user.schema.ts     # 用户 Schema
│   │       └── user.service.ts    # 用户服务
│   ├── types/
│   │   └── hono.d.ts           # Hono 类型扩展
│   ├── app.ts                  # 应用入口
│   ├── index.ts                # 服务器启动
│   └── routes.ts               # 路由配置
├── db/
│   └── pgsql/                  # 数据库迁移文件
├── drizzle.config.ts           # Drizzle 配置
├── package.json
├── tsconfig.json
├── vite.config.ts
└── .env.example                # 环境变量示例
```

## 🚀 快速开始

### 1. 克隆项目

```bash
git clone <your-repo-url>
cd hono-api-boilerplate
```

### 2. 安装依赖

```bash
pnpm install
```

### 3. 配置环境变量

```bash
cp .env.example .env
```

编辑 `.env` 文件，配置你的数据库连接信息：

```env
DATABASE_URL=postgresql://user:password@localhost:5432/hono_api
JWT_SECRET=your-super-secret-key
```

### 4. 初始化数据库

```bash
# 生成迁移文件
pnpm db:generate

# 推送 Schema 到数据库
pnpm db:push
```

### 5. 启动开发服务器

```bash
pnpm dev
```

服务器将在 `http://localhost:3000` 启动。

## 📝 API 文档

### 用户模块

| 方法 | 路径 | 描述 | 认证 |
|------|------|------|------|
| POST | `/api/users/register` | 用户注册 | ❌ |
| POST | `/api/users/login` | 用户登录 | ❌ |
| GET | `/api/users/profile` | 获取用户信息 | ✅ |
| GET | `/api/users/health` | 健康检查 | ❌ |

### 请求示例

#### 用户注册

```bash
curl -X POST http://localhost:3000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "nickname": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

#### 用户登录

```bash
curl -X POST http://localhost:3000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

#### 获取用户信息

```bash
curl -X GET http://localhost:3000/api/users/profile \
  -H "Authorization: Bearer <your-token>"
```

### 响应格式

#### 成功响应

```json
{
  "status": 1,
  "data": {
    "id": 1,
    "email": "john@example.com",
    "nickname": "John Doe"
  }
}
```

#### 错误响应

```json
{
  "status": 0,
  "info": "Error message"
}
```

## 🔧 开发命令

| 命令 | 描述 |
|------|------|
| `pnpm dev` | 启动开发服务器（热重载） |
| `pnpm build` | 构建生产版本 |
| `pnpm start` | 启动生产服务器 |
| `pnpm db:generate` | 生成数据库迁移 |
| `pnpm db:push` | 推送 Schema 到数据库 |
| `pnpm db:studio` | 打开 Drizzle Studio |
| `pnpm format` | 格式化代码 |
| `pnpm typecheck` | 类型检查 |

## 🏗️ 架构设计

### 中间件链

```
Request → Context Storage → Load Config → CORS → Logger → Response Middleware → Routes → Error Handler
```

### 模块化设计

每个业务模块包含三个核心文件：

- **Controller** - 处理 HTTP 请求，调用 Service
- **Service** - 业务逻辑处理
- **Schema** - Zod 验证规则

### 错误处理

使用 `BizException` 类统一处理业务异常：

```typescript
import { BizException } from '~/core/lib/biz.exception.js'
import { ErrorCode } from '~/config/error-code.js'

throw new BizException(ErrorCode.USER_NOT_FOUND)
```

### 添加新模块

1. 在 `src/modules/` 下创建模块目录
2. 创建 `xxx.controller.ts`、`xxx.service.ts`、`xxx.schema.ts`
3. 在 `src/routes.ts` 中注册路由

```typescript
import newController from '~/modules/new/new.controller.js'

export const routes = new Hono()
  .route('/users', userController)
  .route('/new', newController)
```

## 🔐 认证系统

### JWT 配置

在 `.env` 文件中配置：

```env
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=7d
```

### 使用认证中间件

```typescript
import { authMiddleware } from '~/core/middleware/auth.middleware.js'

app.get('/protected', authMiddleware, async (c) => {
  const userId = c.get('userId')
  const user = c.get('user')
  // ...
})
```

## 📊 日志系统

使用 Pino 进行日志记录：

```typescript
const logger = c.get('pino')

logger.info('User logged in', { userId })
logger.error('Database error', { error: err.message })
```

## 🗄️ 数据库操作

使用 Drizzle ORM：

```typescript
import { eq } from 'drizzle-orm'
import { users } from '~/core/db/schema.js'

// 查询
const user = await db.select().from(users).where(eq(users.id, 1))

// 插入
const [newUser] = await db.insert(users).values({ ... }).returning()

// 更新
await db.update(users).set({ nickname: 'New Name' }).where(eq(users.id, 1))

// 删除
await db.delete(users).where(eq(users.id, 1))
```

## 🚀 部署

### 构建

```bash
pnpm build
```

### 启动生产服务器

```bash
NODE_ENV=production pnpm start
```

### Docker 部署（可选）

```dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package.json pnpm-lock.yaml ./
RUN npm install -g pnpm && pnpm install --frozen-lockfile

COPY . .
RUN pnpm build

EXPOSE 3000

CMD ["node", "dist/index.js"]
```

## 📄 License

MIT

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！
