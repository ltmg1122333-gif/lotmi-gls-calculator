// 点工具栏图标即打开右侧侧边栏；Alt+G 走 _execute_action 同样触发
chrome.runtime.onInstalled.addListener(() => {
  chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true });
});
chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true }).catch(() => {});

// 每个标签页都启用侧边栏，选品页面切来切去不用重新开
chrome.tabs.onUpdated.addListener((tabId, info) => {
  if (info.status !== 'complete') return;
  chrome.sidePanel
    .setOptions({ tabId, path: 'panel.html', enabled: true })
    .catch(() => {});
});
