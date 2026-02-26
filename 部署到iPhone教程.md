# 把「我的食谱」部署到 iPhone 教程

按下面步骤做，大约 **10 分钟** 就能在 iPhone 主屏幕用上食谱 App，**完全免费**，不需要 Apple 开发者账号。

- **没装 Git？** 直接看下面的 **方式 B（不用 Git）**，用 Netlify 拖拽 `dist` 就能部署。
- **已装 Git、有 GitHub？** 按 **方式 A** 做，以后更新用 `git push` 即可。

---

## 第一步：在电脑上准备好代码并打包

1. 打开 **命令提示符** 或 **PowerShell**，进入项目文件夹：
   ```bash
   cd c:\Users\Franc\OneDrive\Desktop\cursor_food_receipt
   ```

2. 安装依赖（如果还没装过）：
   ```bash
   npm install
   ```

3. 打包成可部署的网站：
   ```bash
   npm run build
   ```
   成功后会在项目里多出一个 **`dist`** 文件夹，里面就是网站文件。

---

## 方式 A：用 GitHub + Vercel（适合已装 Git、以后想用 git push 更新）

### 第二步 A：把项目放到 GitHub

1. **先安装 Git**（若还没装）：打开 [git-scm.com/download/win](https://git-scm.com/download/win)，下载并安装，安装时一路下一步即可。装好后**关掉并重新打开** PowerShell，再执行下面的命令。

2. 打开 [github.com](https://github.com)，登录或注册账号。

3. 点击右上角 **「+」→「New repository」**：
   - Repository name 填：`recipe-pwa`（或任意英文名）
   - 选 **Public**
   - 不要勾选 "Add a README"
   - 点 **Create repository**

4. 在**本机项目文件夹**里打开 PowerShell，依次执行（把 `你的用户名` 换成你的 GitHub 用户名）：
   ```bash
   git init
   git add .
   git commit -m "食谱 PWA"
   git branch -M main
   git remote add origin https://github.com/你的用户名/recipe-pwa.git
   git push -u origin main
   ```
   如果提示要登录 GitHub，按提示用浏览器或 Token 完成验证。

### 第三步 A：用 Vercel 部署

1. 打开 [vercel.com](https://vercel.com)，点 **「Sign Up」**，选择 **「Continue with GitHub」**，授权 Vercel 访问你的 GitHub。

2. 登录后点 **「Add New…」→「Project」**。

3. 在列表里找到 **recipe-pwa**（或你起的仓库名），点 **「Import」**。

4. **不要改** 下面的设置，直接用默认的即可：
   - **Framework Preset**：Vite（一般会自动识别）
   - **Build Command**：`npm run build`
   - **Output Directory**：`dist`
   - **Root Directory**：留空

5. 点 **「Deploy」**，等 1～2 分钟。

6. 部署成功后，会看到 **「Congratulations」** 和一行链接，例如：
   ```text
   https://recipe-pwa-xxxx.vercel.app
   ```
   **复制这个链接**，跳到下面的 **第四步**。

---

## 方式 B：不用 Git，用 Netlify 拖拽部署（适合没装 Git）

1. 打开 [app.netlify.com](https://app.netlify.com)，用邮箱或 GitHub 注册/登录（免费）。

2. 点击 **「Add new site」** → **「Deploy manually」**（或「Import an existing project」里选「Deploy manually」）。

3. 在「Drag and drop your site output folder here」区域，把本机项目里的 **`dist`** 文件夹**整个拖进去**（路径类似：`c:\Users\Franc\OneDrive\Desktop\cursor_food_receipt\dist`）。

4. 等几秒上传和部署完成，页面上会显示一个随机链接，例如：
   ```text
   https://xxxx-xxx-xxx.netlify.app
   ```
   **复制这个链接**，跳到下面的 **第四步**。

以后要更新网站：在本机重新执行 `npm run build`，再打开 Netlify 该站点 → **「Deploys」** → 把新的 **`dist`** 文件夹拖进去覆盖即可。

---

## 第四步：在 iPhone 上「安装」成 App

1. 用 **iPhone** 打开 **Safari**（一定要用 Safari，不要用 Chrome 或其他浏览器）。

2. 在地址栏粘贴刚才复制的链接（Vercel 或 Netlify 的都可以），打开网站。

3. 确认页面能正常打开（首页、搜索、记录等都能点）。

4. 点 Safari 底部的 **「分享」按钮**（方框带向上箭头的图标）。

5. 在分享菜单里向下滑，找到并点 **「添加到主屏幕」**。

6. 上方会显示网站名称，可以改成 **「食谱」** 或你喜欢的名字，然后点右上角 **「添加」**。

7. 回到主屏幕，就能看到 **「食谱」** 图标，点开即可像 App 一样全屏使用。

---

## 之后每次更新网站

- **方式 A（Vercel）**：在本机改完代码后执行 `npm run build`，再执行 `git add .`、`git commit -m "更新"`、`git push`，Vercel 会自动重新部署，同一链接会变成新版本。
- **方式 B（Netlify 拖拽）**：在本机执行 `npm run build` 后，打开 Netlify 该站点 → Deploys → 把新的 **`dist`** 文件夹再拖进去即可。

iPhone 上已经「添加到主屏幕」的图标**不用删**，直接点开就是更新后的内容（若没变可关掉再开一次，或过几分钟再试）。

---

## 常见问题

**Q：iPhone 上打开链接是空白或 404？**  
- 确认第三步里 Vercel 部署是成功的（有绿色勾）。  
- 确认在 iPhone 上打开的是 **HTTPS** 开头的链接，且用的是 **Safari**。

**Q：没有 GitHub 账号 / 没装 Git，能部署吗？**  
- 可以，用教程里的 **方式 B（Netlify 拖拽）**，不需要 GitHub 和 Git，只要把 **`dist`** 文件夹拖到 Netlify 即可。每次更新时重新 `npm run build` 后再拖一次 `dist`。

**Q：数据会丢吗？**  
- 数据存在你手机浏览器的本地存储里，只要不删掉「主屏幕上的食谱图标」对应的应用数据（或 Safari 网站数据），就不会丢。换新 iPhone 后需要重新「添加到主屏幕」，数据不会自动同步，除非以后加云端同步功能。

**Q：可以发给别人用吗？**  
- 可以。把 **Vercel 或 Netlify 的链接** 发给对方，对方用 iPhone Safari 打开后，同样按第四步「添加到主屏幕」即可，无需上架 App Store。

---

按上面步骤做完，你的食谱就已经「部署到 iPhone」了：主屏幕点图标就能用，体验和普通 App 类似。
