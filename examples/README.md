# 使用示例

这里展示如何使用浏览器扩展模板快速创建项目。

## 基础示例

### 1. 创建简单工具扩展

```bash
# 使用CLI工具创建
node create-extension.js my-tool "我的工具扩展" "开发者姓名"

# 进入项目
cd my-tool
pnpm install
pnpm dev
```

### 2. 自定义侧边栏功能

修改 `sidebar/sidebar.jsx`：

```jsx
// 添加新的Tab
const TABS = [
  { id: 'home', name: '首页', icon: '🏠' },
  { id: 'tool', name: '工具', icon: '🔧' }, // 新增
  { id: 'settings', name: '设置', icon: '⚙️' }
];

// 创建工具组件
function ToolComponent() {
  const [result, setResult] = useState('');

  const processText = async () => {
    const response = await chrome.runtime.sendMessage({
      action: 'getSelection'
    });
    if (response.success && response.text) {
      // 处理选中文本
      const processed = response.text.toUpperCase();
      setResult(processed);
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">文本处理工具</h2>

      <button
        onClick={processText}
        className="btn btn-primary mb-4"
      >
        处理选中文本
      </button>

      {result && (
        <div className="alert alert-success">
          <span>处理结果: {result}</span>
        </div>
      )}
    </div>
  );
}

// 在App中添加渲染
{activeTab === 'tool' && <ToolComponent />}
```

### 3. 添加右键菜单功能

修改 `background.js`：

```javascript
// 创建自定义菜单
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: 'open-sidebar',
    title: '打开侧边栏',
    contexts: ['page']
  });

  chrome.contextMenus.create({
    id: 'process-text',
    title: '处理选中文本',
    contexts: ['selection']
  });
});

// 处理菜单点击
chrome.contextMenus.onClicked.addListener((info, tab) => {
  switch (info.menuItemId) {
    case 'open-sidebar':
      chrome.sidePanel.open({ windowId: tab.windowId });
      break;
    case 'process-text':
      // 处理选中文本
      chrome.tabs.sendMessage(tab.id, {
        action: 'processSelection',
        text: info.selectionText
      });
      break;
  }
});
```

### 4. 自定义样式

修改 `css/main.css`：

```css
/* 自定义组件样式 */
.custom-card {
  @apply card bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6;
}

.custom-button {
  @apply btn btn-wide;
  @apply hover:scale-105 transition-transform;
}

/* 动画效果 */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.fade-in {
  animation: fadeIn 0.3s ease-out;
}

/* 深色主题特定样式 */
[data-theme="dark"] .custom-card {
  @apply bg-gradient-to-r from-blue-600 to-purple-700;
}
```

## 高级示例

### 1. 多语言支持

```javascript
// sidebar/sidebar.jsx
import { useState, useEffect } from 'react';

function App() {
  const [language, setLanguage] = useState('zh-CN');
  const [t, setT] = useState({});

  useEffect(() => {
    // 加载语言文件
    import(`./locales/${language}.json`).then(module => {
      setT(module.default);
    });
  }, [language]);

  return (
    <div>
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
      >
        <option value="zh-CN">中文</option>
        <option value="en-US">English</option>
      </select>
      <h1>{t.title}</h1>
    </div>
  );
}
```

### 2. 数据持久化

```javascript
// 在任何组件中使用存储
const [settings, setSettings] = useState({});

useEffect(() => {
  // 加载设置
  chrome.storage.sync.get('userSettings', (result) => {
    if (result.userSettings) {
      setSettings(result.userSettings);
    }
  });
}, []);

const saveSettings = async (newSettings) => {
  await chrome.storage.sync.set({
    userSettings: newSettings
  });
};
```

### 3. API集成

```javascript
// 选项页面中集成API
const ApiSettings = () => {
  const [apiKey, setApiKey] = useState('');

  const testApi = async () => {
    try {
      const response = await fetch('https://api.example.com/test', {
        headers: {
          'Authorization': `Bearer ${apiKey}`
        }
      });

      if (response.ok) {
        alert('API配置成功！');
      }
    } catch (error) {
      alert('API配置失败：' + error.message);
    }
  };

  return (
    <div className="form-control">
      <label className="label">
        <span className="label-text">API密钥</span>
        <input
          type="password"
          value={apiKey}
          onChange={(e) => setApiKey(e.target.value)}
          className="input input-bordered"
        />
      </label>
      <button onClick={testApi} className="btn btn-primary mt-2">
        测试连接
      </button>
    </div>
  );
};
```

## 部署示例

### Chrome商店发布

1. **准备发布包**：
```bash
pnpm build
# 压缩 dist/chrome/ 目录为 zip 文件
```

2. **开发者控制台**：
- 访问 [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/developer/dashboard)
- 上传 zip 文件
- 填写商店信息
- 提交审核

### Firefox Add-ons发布

1. **签名扩展**：
```bash
npm install -g web-ext
web-ext sign --api-key=$AMO_API_KEY --api-secret=$AMO_API_SECRET
```

2. **开发者中心**：
- 访问 [Firefox Add-on Developer Hub](https://addons.mozilla.org/developers/)
- 上传签名后的文件
- 填写扩展信息
- 提交审核

## 最佳实践

1. **性能优化**：
   - 使用代码分割
   - 优化图片资源
   - 避免内存泄漏

2. **用户体验**：
   - 提供清晰的UI反馈
   - 支持键盘导航
   - 适配不同屏幕尺寸

3. **安全性**：
   - 验证用户输入
   - 使用HTTPS API
   - 最小权限原则

4. **可维护性**：
   - 模块化代码结构
   - 添加类型检查
   - 编写测试用例