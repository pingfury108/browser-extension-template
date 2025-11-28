# 🚀 快速使用指南

## 基础使用

### 1. 创建新项目

```bash
# 使用CLI工具创建
node create-extension.js my-extension "我的浏览器扩展" "开发者姓名"

# 进入项目
cd my-extension

# 安装依赖
pnpm install

# 启动开发
pnpm dev
```

### 2. 加载扩展到浏览器

**Chrome:**
1. 打开 `chrome://extensions/`
2. 启用"开发者模式"
3. 点击"加载已解压的扩展程序"
4. 选择项目中的 `dist/chrome/` 目录

**Firefox:**
1. 打开 `about:debugging`
2. 点击"此Firefox"
3. 点击"临时载入附加组件"
4. 选择项目中的 `dist/firefox/` 目录

## 项目结构

```
my-extension/                    # 您创建的项目
├── manifest.json              # 扩展清单（已替换模板变量）
├── background.js              # 后台服务
├── content.js                 # 内容脚本
├── sidebar/                  # 侧边栏应用
│   ├── index.html            # 入口页面
│   └── sidebar.jsx           # React主组件
├── options/                  # 选项页面
│   ├── index.html
│   └── options.jsx            # 选项页面组件
├── css/main.css               # Tailwind CSS
└── public/icon.png           # 扩展图标
```

## 快速开发

### 1. 修改侧边栏功能

在 `sidebar/sidebar.jsx` 中添加新的Tab：

```jsx
const TABS = [
  { id: 'home', name: '首页', icon: '🏠' },
  { id: 'my-feature', name: '新功能', icon: '⭐' }, // 添加新Tab
];

function MyFeatureComponent() {
  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">我的新功能</h2>
      <p>使用DaisyUI组件快速构建界面</p>
      <button className="btn btn-primary">开始使用</button>
    </div>
  );
}

// 在App组件中添加渲染
{activeTab === 'my-feature' && <MyFeatureComponent />}
```

### 2. 添加内容脚本功能

在 `content.js` 中添加页面交互：

```javascript
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'myAction') {
    // 处理自定义功能
    const result = doSomethingWithPage();
    sendResponse({ success: true, result });
  }
});

// 监听页面事件
document.addEventListener('click', (e) => {
  // 处理点击事件
});
```

### 3. 自定义样式

直接在组件中使用Tailwind CSS类：

```jsx
<div className="card bg-base-100 shadow-lg p-6">
  <h3 className="text-lg font-bold text-primary mb-2">标题</h3>
  <p className="text-base-content">内容文本</p>
  <div className="alert alert-info mt-4">
    <span>提示信息</span>
  </div>
</div>
```

### 4. 设置管理

在 `options/options.jsx` 中添加设置：

```jsx
function Options() {
  const [settings, setSettings] = useState({
    myFeature: true,
    theme: 'light'
  });

  const saveSettings = async () => {
    await chrome.storage.sync.set({ userSettings: settings });
  };

  return (
    <div className="options-container">
      <div className="form-control">
        <label className="label cursor-pointer">
          <span className="label-text">启用新功能</span>
          <input
            type="checkbox"
            checked={settings.myFeature}
            onChange={(e) => setSettings({...settings, myFeature: e.target.checked})}
            className="checkbox"
          />
        </label>
      </div>
      <button onClick={saveSettings} className="btn btn-primary">
        保存设置
      </button>
    </div>
  );
}
```

## 常用DaisyUI组件

### 按钮
```jsx
<button className="btn btn-primary">主要按钮</button>
<button className="btn btn-secondary">次要按钮</button>
<button className="btn btn-ghost">透明按钮</button>
<button className="btn btn-outline">边框按钮</button>
```

### 表单
```jsx
<div className="form-control">
  <label className="label">
    <span className="label-text">输入框</span>
    <input type="text" className="input input-bordered" />
  </label>
</div>
```

### 卡片
```jsx
<div className="card bg-base-100 shadow-xl">
  <div className="card-body">
    <h2 className="card-title">卡片标题</h2>
    <p className="text-base-content">卡片内容</p>
    <div className="card-actions justify-end">
      <button className="btn btn-primary">操作</button>
    </div>
  </div>
</div>
```

### 警告框
```jsx
<div className="alert alert-info">
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
  </svg>
  <span>信息提示</span>
</div>

<div className="alert alert-warning">
  <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 w-6 h-6" fill="none" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 2.502-3.215L12 6l-3.14 3.223c-1.54 0-2.502 1.667-2.502 3.215L12 18l3.14-3.223c1.54 0 2.502-1.667 2.502-3.215z"></path>
  </svg>
  <span>警告信息</span>
</div>

<div className="alert alert-error">
  <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 w-6 h-6" fill="none" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
  </svg>
  <span>错误信息</span>
</div>
```

## 开发命令

```bash
# 开发模式（自动重载）
pnpm dev

# 构建生产版本
pnpm build

# 启动扩展
pnpm start

# 查看帮助
pnpm --help
```

## 部署

### Chrome Web Store
1. 运行 `pnpm build`
2. 打包 `dist/chrome/` 目录
3. 上传到 [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/developer/dashboard)

### Firefox Add-ons
1. 运行 `pnpm build`
2. 打包 `dist/firefox/` 目录
3. 上传到 [Firefox Add-on Developer Hub](https://addons.mozilla.org/developers/)

## 故障排除

### 常见问题

1. **扩展无法加载**
   - 检查manifest.json语法
   - 确认文件路径正确
   - 查看浏览器控制台错误

2. **React组件不渲染**
   - 确认JSX语法正确
   - 检查imports路径
   - 查看React开发者工具

3. **CSS样式不生效**
   - 确认Tailwind类名正确
   - 检查CSS文件路径
   - 查看元素检查器

### 调试方法

```javascript
// 在代码中添加调试信息
console.log('Debug point 1');

// 在background.js中调试
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log('Received message:', request);
  // 处理消息
});

// 在content.js中调试
console.log('Content script loaded');
```

## 更多资源

- [DaisyUI文档](https://daisyui.com/)
- [Tailwind CSS文档](https://tailwindcss.com/docs)
- [Chrome扩展开发](https://developer.chrome.com/docs/extensions)
- [Firefox扩展开发](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions)