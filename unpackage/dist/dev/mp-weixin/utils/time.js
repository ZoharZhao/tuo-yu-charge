"use strict";
function timeToMinutes(timeStr) {
  const parts = timeStr.split(":");
  return parseInt(parts[0]) * 60 + parseInt(parts[1]);
}
function minutesToTime(min) {
  const rounded = Math.round(min);
  if (rounded === 1440)
    return "24:00";
  const h = Math.floor(rounded / 60) % 24;
  const m = rounded % 60;
  return String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0");
}
function formatHours(hours) {
  if (hours < 1) {
    const m_1 = Math.round(hours * 60);
    return m_1 + " 分钟";
  }
  const h = Math.floor(hours);
  const m = Math.round((hours - h) * 60);
  if (m === 0)
    return h + " 小时";
  return h + " 小时 " + m + " 分钟";
}
function parseFlexibleTime(timeText) {
  if (!timeText)
    return null;
  const parts = timeText.split(":").map((p) => {
    return p.trim();
  });
  if (parts.length === 1) {
    const hour = parseInt(parts[0], 10);
    if (isNaN(hour))
      return null;
    return Math.min(Math.max(hour, 0), 24) * 60;
  }
  if (parts.length === 2) {
    const hour = parseInt(parts[0], 10);
    const minute = parseInt(parts[1], 10);
    if (isNaN(hour) || isNaN(minute))
      return null;
    if (hour === 24 && minute === 0)
      return 1440;
    return Math.min(Math.max(hour, 0), 23) * 60 + Math.min(Math.max(minute, 0), 59);
  }
  return null;
}
function parseTimeRange(periodText) {
  if (!periodText)
    return { start: 0, end: 1440 };
  const parts = periodText.split("-").map((p) => {
    return p.trim();
  });
  if (parts.length !== 2)
    return null;
  const start = parseFlexibleTime(parts[0]);
  const end = parseFlexibleTime(parts[1]);
  if (start === null || end === null)
    return null;
  return { start, end: end > start ? end : end + 1440 };
}
exports.formatHours = formatHours;
exports.minutesToTime = minutesToTime;
exports.parseTimeRange = parseTimeRange;
exports.timeToMinutes = timeToMinutes;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/time.js.map
