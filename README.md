# 🚀 Browser Extension Template

[![Use this template](https://img.shields.io/badge/Use%20this%20template-blue)](https://github.com/yourusername/browser-extension-template/generate)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

一个现代化的浏览器扩展项目模板，包含 React、Tailwind CSS 和完整的开发工具链，让您在5分钟内开始构建浏览器扩展！

## ✨ 特性

- ⚛️ **React 19** - 现代化的UI组件开发
- 🎨 **Tailwind CSS + DaisyUI** - 快速样式开发
- 📱 **侧边栏面板** - 内置Tab系统
- ⚙️ **选项页面** - 用户设置管理
- 🌐 **内容脚本** - 页面交互功能
- 🔧 **Extension.js** - 现代化构建工具
- 🔄 **自动重载** - 开发时实时预览
- 🌍 **跨浏览器** - Chrome 和 Firefox 支持

## 🚀 快速开始

### 方式一：使用GitHub模板（推荐）

1. 点击页面顶部的 **"Use this template"** 按钮
2. 输入新项目名称
3. 克隆新创建的项目：
   ```bash
   git clone https://github.com/yourusername/your-extension.git
   cd your-extension
   ```

4. 安装依赖并启动：
   ```bash
   pnpm install
   pnpm dev
   ```

### 方式二：直接克隆

```bash
git clone https://github.com/yourusername/browser-extension-template.git my-extension
cd my-extension
pnpm install
pnpm dev
```

## 📁 项目结构

```
my-extension/
├── manifest.json          # 扩展清单
├── package.json           # 项目配置
├── background.js           # 后台服务
├── content.js              # 内容脚本
├── sidebar/               # 侧边栏应用
│   ├── index.html          # 入口页面
│   ├── sidebar.jsx         # 主组件
│   └── components/         # 功能组件
├── options/               # 选项页面
│   ├── index.html
│   └── options.jsx
├── css/                   # 样式文件
│   └── main.css            # 主样式文件
├── public/                # 模板静态资源
│   └── icon.svg            # 模板图标源文件
└── icon.svg                # 扩展图标（构建后生成在根目录）
```

## 🎯 开发指南

### 添加新功能Tab

在 `sidebar/sidebar.jsx` 中：

```jsx
const TABS = [
  { id: 'home', name: '首页', icon: '🏠' },
  { id: 'my-feature', name: '新功能', icon: '✨' }, // 添加
];

function MyFeatureComponent() {
  return (
    <div className="p-4">
      <h2 className="text-xl font-bold">我的新功能</h2>
      <p>在这里实现您的功能逻辑。</p>
    </div>
  );
}

// 在渲染中添加
{activeTab === 'my-feature' && <MyFeatureComponent />}
```

### 添加内容脚本功能

在 `content.js` 中：

```javascript
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'myCustomAction') {
    // 处理功能逻辑
    sendResponse({ success: true, data: 'done' });
  }
});
```

### 添加右键菜单

在 `background.js` 中：

```javascript
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: 'my-feature',
    title: '我的功能',
    contexts: ['selection']
  });
});
```

### 修改扩展配置

编辑 `manifest.json` 修改：
- 扩展名称和描述
- 权限设置
- 匹配规则
- 图标路径

## 📦 部署

### Chrome
1. 打开 `chrome://extensions/`
2. 启用"开发者模式"
3. 点击"加载已解压的扩展程序"
4. 选择 `dist/chrome/` 目录

### Firefox
1. 打开 `about:debugging`
2. 点击"此Firefox"
3. 点击"临时载入附加组件"
4. 选择 `dist/firefox/` 目录

## 🔧 开发命令

```bash
# 开发模式（自动重载）
pnpm dev

# 构建生产版本
pnpm build

# 启动扩展
pnpm start
```

## 🛠️ 技术栈

- **构建工具**: Extension.js 2.0
- **前端框架**: React 19 + React DOM
- **样式库**: Tailwind CSS 3.4 + DaisyUI 4.12
- **CSS处理**: PostCSS + Autoprefixer
- **包管理**: pnpm

## 🎨 组件库

基于 DaisyUI，提供以下组件：
- Buttons (按钮)
- Cards (卡片)
- Forms (表单)
- Modals (模态框)
- Tabs (标签页)
- Dropdowns (下拉菜单)
- 等等...

## 🌍 主题支持

内置浅色和深色主题：
- 自动检测系统主题偏好
- 用户可在设置中手动切换
- 所有组件都适配两种主题

## 📱 响应式设计

- 侧边栏适配不同屏幕尺寸
- 移动设备友好的布局
- 灵活的组件大小调整

## 🔒 权限系统

最小权限原则：
- `contextMenus`: 右键菜单
- `sidePanel`: 侧边栏访问
- `storage`: 本地数据存储

根据需要添加其他权限：
- `activeTab`: 活动标签页访问
- `tabs`: 标签页管理
- `clipboardWrite`: 剪贴板写入
- `notifications`: 系统通知

## 📈 性能优化

- 代码分割和懒加载
- 图片优化和压缩
- 内存泄漏防护
- CSS优化和压缩

## 🧪 测试

```bash
# 运行类型检查
pnpm type-check

# 运行代码格式检查
pnpm lint

# 运行单元测试
pnpm test

# 运行端到端测试
pnpm test:e2e
```

## 📄 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件

## 🤝 贡献

欢迎提交 Pull Request！详见 [贡献指南](CONTRIBUTING.md)

### 贡献方式

- 🐛 报告Bug
- 💡 提出新功能建议
- 📝 改进文档
- 🔧 提交代码
- ⭐ 给项目一个Star

## 📞 联系

- 🐛 **Issues**: [报告问题](https://github.com/yourusername/browser-extension-template/issues)
- 💬 **Discussions**: [功能讨论](https://github.com/yourusername/browser-extension-template/discussions)
- 📧 **Email**: your.email@example.com

## 🔗 相关资源

- [Chrome扩展开发指南](https://developer.chrome.com/docs/extensions)
- [Firefox扩展开发指南](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions)
- [Tailwind CSS文档](https://tailwindcss.com/docs)
- [DaisyUI文档](https://daisyui.com/)
- [React文档](https://react.dev/)

## ⭐ 致谢

感谢所有为这个项目做出贡献的开发者！

---

如果这个模板对您有帮助，请给个Star！⭐