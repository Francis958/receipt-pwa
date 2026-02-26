# 我的食谱 PWA

记录每日做菜、按菜名搜索配方的网页应用，可添加到 iPhone 主屏幕当 App 使用。

## 功能

- **首页**：今天做的菜、本周入口、快捷入口
- **搜索配方**：输入菜名搜索，点进查看食材与步骤
- **每日记录**：按日期记录当天做了哪些菜；可**从配方库选择**，也可**直接输入菜名**（没有配方也能记）
- **本周**：像 GitHub 一样记录「本周新学会的菜」、自动汇总「本周做过的菜」、查看本周每日记录
- **我的配方**：新增 / 编辑 / 删除配方，自建配方会出现在搜索里

数据保存在浏览器本地（localStorage），无需登录。

## 本地运行

```bash
# 安装依赖
npm install

# 开发模式（浏览器打开 http://localhost:5173）
npm run dev

# 打包（生成 dist/，用于部署）
npm run build

# 预览打包结果
npm run preview
```

## 在 iPhone 上使用（添加到主屏幕）

1. 把项目部署到 **HTTPS 网站**（见下方部署方式）。
2. 用 iPhone 的 **Safari** 打开你的网站地址。
3. 点击底部 **分享** → **添加到主屏幕**。
4. 主屏幕会出现「食谱」图标，点开即全屏运行，类似 App。

> 必须使用 **HTTPS** 和 **Safari** 添加，Chrome 等浏览器无法「添加到主屏幕」添加 PWA。

## 部署方式（选一种即可）

- **Vercel**：把项目推到 GitHub，在 [vercel.com](https://vercel.com) 导入仓库，自动用 `npm run build` 部署。
- **Netlify**：同上，在 Netlify 连接 GitHub，构建命令填 `npm run build`，发布目录填 `dist`。
- **自有服务器**：在服务器上执行 `npm run build`，把 `dist` 目录里的文件放到 Nginx/Apache 等静态站点根目录，并配置 HTTPS。

部署完成后用 Safari 打开该 HTTPS 地址，再按上面步骤「添加到主屏幕」即可。

- **一步步在 iPhone 上安装**：见 [部署到iPhone教程.md](./部署到iPhone教程.md)（从打包到 Vercel 再到主屏幕）。
- 更多方式（Netlify、Android 等）见 [部署到手机.md](./部署到手机.md)。

## 技术栈

- React 18 + TypeScript
- Vite + vite-plugin-pwa（PWA manifest + Service Worker）
- React Router
- 本地存储：localStorage
