"use strict";
const common_vendor = require("../common/vendor.js");
const utils_models = require("./models.js");
const STATION_A = new utils_models.Station({
  timeSlots: null,
  powerFast: null,
  powerSlow: null,
  parkingFreeMinutes: null,
  parkingRatePerHour: null,
  parkingMaxPerDay: null,
  id: "A",
  label: "楼下慢充",
  fixedPrice: 1.4,
  power: 14,
  supportFast: false,
  supportSlow: true,
  parkingRule: "free",
  parkingDesc: "免停车费"
});
const STATION_B = new utils_models.Station({
  fixedPrice: null,
  power: null,
  id: "B",
  label: "200m 快/慢",
  powerFast: 120,
  powerSlow: 7,
  supportFast: true,
  supportSlow: true,
  parkingRule: "tiered",
  parkingFreeMinutes: 30,
  parkingRatePerHour: 3,
  parkingMaxPerDay: 9,
  parkingDesc: "前30min免费 · 3元/h · 12h封顶9元",
  timeSlots: [
    new utils_models.TimeSlot({ start: 0, end: 480, price: 0.6887, period: "00:00-08:00" }),
    new utils_models.TimeSlot({ start: 480, end: 600, price: 1.0087, period: "08:00-10:00" }),
    new utils_models.TimeSlot({ start: 600, end: 660, price: 1.3941, period: "10:00-11:00" }),
    new utils_models.TimeSlot({ start: 660, end: 720, price: 1.3941, period: "11:00-12:00" }),
    new utils_models.TimeSlot({ start: 720, end: 840, price: 1.0087, period: "12:00-14:00" }),
    new utils_models.TimeSlot({ start: 840, end: 900, price: 1.3941, period: "14:00-15:00" }),
    new utils_models.TimeSlot({ start: 900, end: 1020, price: 1.3941, period: "15:00-17:00" }),
    new utils_models.TimeSlot({ start: 1020, end: 1140, price: 1.3941, period: "17:00-19:00" }),
    new utils_models.TimeSlot({ start: 1140, end: 1440, price: 1.0087, period: "19:00-24:00" })
  ]
});
const STATION_C = new utils_models.Station({
  timeSlots: null,
  powerFast: null,
  powerSlow: null,
  id: "C",
  label: "楼下快充",
  fixedPrice: 1.28,
  power: 120,
  supportFast: true,
  supportSlow: false,
  parkingRule: "freeHour",
  parkingDesc: "1小时免费 · 超时3元/h",
  parkingFreeMinutes: 60,
  parkingRatePerHour: 3,
  parkingMaxPerDay: 999
});
function createDefaultStations() {
  return [STATION_A, STATION_B, STATION_C].map((s) => {
    return common_vendor.UTS.JSON.parse(common_vendor.UTS.JSON.stringify(s));
  });
}
exports.createDefaultStations = createDefaultStations;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/defaultStations.js.map
