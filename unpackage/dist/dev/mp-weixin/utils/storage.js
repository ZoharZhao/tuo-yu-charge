"use strict";
const common_vendor = require("../common/vendor.js");
const utils_models = require("./models.js");
const utils_defaultStations = require("./defaultStations.js");
const STATION_STORAGE_KEY = "chargingStationList";
const CALC_STORAGE_KEY = "chargingCalcData";
function safeParseJson(raw = null) {
  if (!raw)
    return null;
  try {
    return common_vendor.UTS.JSON.parse(raw);
  } catch (e) {
    return null;
  }
}
function nowHHMM() {
  const d = /* @__PURE__ */ new Date();
  const h = String(d.getHours()).padStart(2, "0");
  const m = String(d.getMinutes()).padStart(2, "0");
  return h + ":" + m;
}
function loadStationList() {
  try {
    const raw = common_vendor.index.getStorageSync(STATION_STORAGE_KEY);
    const data = safeParseJson(raw);
    if (Array.isArray(data) && data.length > 0) {
      return data;
    }
  } catch (e) {
  }
  return utils_defaultStations.createDefaultStations();
}
function saveStationList(list) {
  try {
    common_vendor.index.setStorageSync(STATION_STORAGE_KEY, common_vendor.UTS.JSON.stringify(list));
  } catch (e) {
  }
}
function loadCalcData() {
  var _a, _b, _c, _d, _e;
  const fallback = new utils_models.CalcData({
    currentSOC: 12,
    targetSOC: 80,
    startTime: nowHHMM(),
    isFast: true,
    batteryCapacityKwh: 41
  });
  try {
    const raw = common_vendor.index.getStorageSync(CALC_STORAGE_KEY);
    const data = safeParseJson(raw);
    if (!data || typeof data !== "object")
      return fallback;
    return new utils_models.CalcData({
      currentSOC: Number((_a = data.currentSOC) !== null && _a !== void 0 ? _a : fallback.currentSOC),
      targetSOC: Number((_b = data.targetSOC) !== null && _b !== void 0 ? _b : fallback.targetSOC),
      startTime: String((_c = data.startTime) !== null && _c !== void 0 ? _c : fallback.startTime),
      isFast: Boolean((_d = data.isFast) !== null && _d !== void 0 ? _d : fallback.isFast),
      batteryCapacityKwh: Number((_e = data.batteryCapacityKwh) !== null && _e !== void 0 ? _e : fallback.batteryCapacityKwh)
    });
  } catch (e) {
    return fallback;
  }
}
function saveCalcData(data) {
  try {
    common_vendor.index.setStorageSync(CALC_STORAGE_KEY, common_vendor.UTS.JSON.stringify(data));
  } catch (e) {
  }
}
exports.CALC_STORAGE_KEY = CALC_STORAGE_KEY;
exports.loadCalcData = loadCalcData;
exports.loadStationList = loadStationList;
exports.saveCalcData = saveCalcData;
exports.saveStationList = saveStationList;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/storage.js.map
