import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';

// Tab 配置
const TABS = [
  { id: 'home', name: '首页', icon: '🏠' },
  { id: 'features', name: '功能', icon: '⚙️' },
  { id: 'settings', name: '设置', icon: '⚙️' }
];

// 示例组件
function HomeComponent() {
  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">欢迎使用 {{PROJECT_NAME}}</h2>
      <p className="mb-4">{{PROJECT_DESCRIPTION}}</p>
      <div className="card bg-base-200 p-4">
        <h3 className="font-semibold mb-2">快速开始</h3>
        <p>在页面上选中文本，然后使用右键菜单打开侧边栏。</p>
      </div>
    </div>
  );
}

function FeaturesComponent() {
  const [selectedText, setSelectedText] = useState('');

  const getSelection = async () => {
    const response = await chrome.runtime.sendMessage({ action: 'getSelection' });
    if (response.success) {
      setSelectedText(response.text);
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">功能演示</h2>

      <button
        onClick={getSelection}
        className="btn btn-primary mb-4"
      >
        获取选中文本
      </button>

      {selectedText && (
        <div className="card bg-base-200 p-4">
          <h3 className="font-semibold mb-2">选中的文本：</h3>
          <p className="bg-white p-2 rounded border">{selectedText}</p>
        </div>
      )}
    </div>
  );
}

function SettingsComponent() {
  const [settings, setSettings] = useState({
    enabled: true,
    theme: 'light'
  });

  const saveSettings = async () => {
    await chrome.storage.sync.set(settings);
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">设置</h2>

      <div className="form-control">
        <label className="label cursor-pointer">
          <span className="label-text">启用扩展</span>
          <input
            type="checkbox"
            checked={settings.enabled}
            onChange={(e) => setSettings({...settings, enabled: e.target.checked})}
            className="checkbox"
          />
        </label>
      </div>

      <div className="form-control mt-4">
        <label className="label">
          <span className="label-text">主题</span>
          <select
            value={settings.theme}
            onChange={(e) => setSettings({...settings, theme: e.target.value})}
            className="select select-bordered"
          >
            <option value="light">浅色</option>
            <option value="dark">深色</option>
          </select>
        </label>
      </div>

      <button onClick={saveSettings} className="btn btn-primary mt-4">
        保存设置
      </button>
    </div>
  );
}

function App() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="sidebar-container h-full flex flex-col">
      {/* Tab 导航 */}
      <div className="sidebar-tabs">
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`tab ${activeTab === tab.id ? 'tab-active' : ''}`}
          >
            <span className="mr-1">{tab.icon}</span>
            {tab.name}
          </button>
        ))}
      </div>

      {/* 内容区域 */}
      <div className="sidebar-content flex-1">
        {activeTab === 'home' && <HomeComponent />}
        {activeTab === 'features' && <FeaturesComponent />}
        {activeTab === 'settings' && <SettingsComponent />}
      </div>
    </div>
  );
}

// 渲染应用
const container = document.getElementById('root');
const root = createRoot(container);
root.render(<App />);