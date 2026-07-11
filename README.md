# 互动约会邀请网页

这是一个无需后端、无需数据库的独立静态网页。电脑和手机都可以使用，选择完成后可通过系统分享或复制约会安排。

## 直接使用

解压后双击 `index.html` 即可打开，不需要安装任何软件或依赖。

完整流程：

1. 接受邀请。
2. 选择日期和时间。
3. 选择餐食。
4. 在最终页点击“分享给邀请人”。

手机浏览器会优先打开系统分享菜单。不支持系统分享时，网页会自动复制约会摘要；若浏览器同时限制剪贴板，会显示可手动复制的文本。

## 项目结构

```text
litiancheng-date-invitation/
├── index.html
├── styles.css
├── app-core.js
├── app.js
├── package.json
├── tests/
│   └── app-core.test.js
└── assets/
    └── dog-avatar.png
```

## 修改内容

- 邀请文案、餐食选项和默认时间：修改 `app.js`。
- 颜色、字号、尺寸和手机样式：修改 `styles.css`。
- 狗狗头像：替换 `assets/dog-avatar.png`，保持文件名不变。

## 可选测试

安装了 Node.js 时，可以在项目目录执行：

```bash
npm test
```

测试不是打开网页的前置条件。

## 发布为公开链接

可将整个文件夹上传到 GitHub Pages、Netlify、Cloudflare Pages 或其他静态托管服务。以 GitHub Pages 为例：

1. 新建公开仓库并上传项目文件。
2. 打开仓库的 `Settings` → `Pages`。
3. 选择从 `main` 分支的根目录发布。
4. 保存并等待页面生成公开链接。

页面只在当前浏览器内存中保存选择，不连接数据库，也不收集个人信息。
