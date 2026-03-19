// Rubick 插件预加载脚本
// 为渲染进程提供全局 API

// 通知功能
window.showNotification = function (options) {
  if (typeof options === 'string') {
    options = { title: '通知', body: options };
  }
  if (window.rubick && window.rubick.showNotification) {
    window.rubick.showNotification(options);
  } else {
    console.log('[Notification]', options.title, '-', options.body);
  }
};

// 剪贴板功能
window.copyToClipboard = function (text) {
  if (window.rubick && window.rubick.clipboard) {
    window.rubick.clipboard.writeText(text);
  } else {
    navigator.clipboard.writeText(text);
  }
};

// 日志功能
window.log = function (...args) {
  console.log('[Rubick Plugin]', ...args);
};
