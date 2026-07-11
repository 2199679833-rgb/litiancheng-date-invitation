(function exposeCore(root, factory) {
  const api = factory();

  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }

  if (root) {
    root.DateInvitationCore = api;
  }
})(typeof window !== 'undefined' ? window : globalThis, () => {
  function formatDate(dateValue) {
    const [, month, day] = dateValue.split('-').map(Number);
    return `${month}月${day}日`;
  }

  function formatDateTime(dateValue, timeValue) {
    return `${formatDate(dateValue)} ${timeValue}`;
  }

  function buildShareText({ date, time, food }) {
    return `约会安排确认啦！\n日期：${formatDate(date)}\n时间：${time}\n餐食：${food}\n到时候见 ❤`;
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  return { formatDate, formatDateTime, buildShareText, clamp };
});
