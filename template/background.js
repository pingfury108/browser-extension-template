// 后台服务 - 处理右键菜单和消息传递
console.log('Background script loaded');

// 创建右键菜单
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: 'open-sidebar',
    title: '打开侧边栏',
    contexts: ['page']
  });
});

// 处理右键菜单点击
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === 'open-sidebar') {
    chrome.sidePanel.open({ windowId: tab.windowId });
  }
});

// 处理来自content script的消息
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log('Received message:', request);
  switch (request.action) {
    case 'openSidebar':
      chrome.sidePanel.open({ windowId: sender.tab.windowId });
      break;
    case 'getSelection':
      chrome.tabs.sendMessage(sender.tab.id, {
        action: 'getSelection'
      }, (response) => {
        sendResponse(response);
      });
      return true; // 保持消息通道开放
    default:
      console.log('Unknown action:', request.action);
  }
});

// 处理扩展图标点击
chrome.action.onClicked.addListener((tab) => {
  chrome.sidePanel.open({ windowId: tab.windowId });
});