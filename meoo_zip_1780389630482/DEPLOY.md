# 能源站AI运维系统 - 部署指南

## 📦 部署包内容

```
energy-station-deploy.zip
├── dist/
│   ├── index.html          # 入口文件
│   └── static/
│       ├── js/             # JavaScript 文件
│       └── media/          # 媒体资源
```

## 🚀 快速部署方案

### 方案一：Vercel（推荐，免费，最简单）

1. 访问 https://vercel.com
2. 用 GitHub/GitLab/Bitbucket 账号登录
3. 点击 "Add New Project"
4. 选择 "Upload" 或直接将 `dist` 文件夹拖拽上传
5. 等待部署完成（约 30 秒）
6. 获得链接：`https://your-project.vercel.app`
7. 复制链接，直接在微信中发送即可

### 方案二：Netlify

1. 访问 https://netlify.com
2. 登录后进入 Dashboard
3. 将 `dist` 文件夹拖拽到部署区域
4. 自动获得链接：`https://xxx.netlify.app`

### 方案三：腾讯云 COS

1. 登录腾讯云控制台 → 对象存储 COS
2. 创建存储桶：
   - 地域：选择离你近的（如北京/上海）
   - 访问权限：**公有读私有写**
   - 开启静态网站：默认首页 `index.html`，错误页 `index.html`
3. 上传 `dist` 文件夹内所有文件到存储桶根目录
4. 在「域名管理」中：
   - 使用默认域名：`https://xxx.cos.ap-beijing.myqcloud.com`
   - 或绑定自定义域名

### 方案四：阿里云 OSS

1. 登录阿里云控制台 → 对象存储 OSS
2. 创建 Bucket：
   - 地域：选择离你近的
   - 读写权限：**公共读**
   - 开启静态网站托管
3. 上传 `dist` 文件夹内所有文件
4. 获得访问链接

### 方案五：GitHub Pages

1. 创建 GitHub 仓库
2. 将 `dist` 内容推送到 `gh-pages` 分支
3. 在仓库 Settings → Pages 中启用
4. 获得链接：`https://username.github.io/repo-name`

## 📱 微信分享优化

项目已针对微信内置浏览器优化：
- ✅ 移动端响应式布局
- ✅ 底部安全区域适配
- ✅ 触摸反馈优化
- ✅ 深色主题支持

## 🔧 云服务配置

后端数据库已配置：
- Meoo Cloud 实例ID: 123170
- 数据库表：energy_stations, equipment, energy_data, alerts, ai_insights, maintenance_records
- 匿名访问权限已开启

## 📋 部署前检查清单

- [ ] 确认 `dist/index.html` 存在
- [ ] 确认 `dist/static/js/` 有 JS 文件
- [ ] 上传时保持目录结构
- [ ] 配置单页应用路由（404 指向 index.html）

## ❓ 常见问题

**Q: 部署后页面空白？**
A: 检查是否配置了单页应用路由，确保 404 错误指向 index.html

**Q: 微信打不开？**
A: 确保使用 HTTPS 链接，HTTP 可能被微信拦截

**Q: 资源加载失败？**
A: 检查 publicPath 配置，确保路径正确

## 📞 技术支持

如有问题，请检查：
1. 浏览器控制台错误信息
2. 网络请求是否成功
3. 云服务状态是否正常
