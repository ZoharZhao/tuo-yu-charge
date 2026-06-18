"use strict";
const common_vendor = require("../common/vendor.js");
const utils_models = require("./models.js");
const utils_time = require("./time.js");
function calcBJTimePrice(startMin, durationMin, timeSlots) {
  var e_1, _a, e_2, _b, e_3, _c;
  if (durationMin <= 0)
    return 0;
  let total = 0;
  let remaining = durationMin;
  let currentMin = startMin;
  let safety = 0;
  while (remaining > 0 && safety < 200) {
    safety++;
    const dayMin = currentMin % 1440;
    let found = false;
    try {
      for (var timeSlots_1 = common_vendor.__values(timeSlots), timeSlots_1_1 = timeSlots_1.next(); !timeSlots_1_1.done; timeSlots_1_1 = timeSlots_1.next()) {
        var slot = timeSlots_1_1.value;
        if (dayMin >= slot.start && dayMin < slot.end) {
          const avail = slot.end - dayMin;
          const take = Math.min(remaining, avail);
          total += take / 60 * slot.price;
          remaining -= take;
          currentMin += take;
          found = true;
          break;
        }
      }
    } catch (e_1_1) {
      e_1 = { error: e_1_1 };
    } finally {
      try {
        if (timeSlots_1_1 && !timeSlots_1_1.done && (_a = timeSlots_1.return))
          _a.call(timeSlots_1);
      } finally {
        if (e_1)
          throw e_1.error;
      }
    }
    if (!found) {
      let nextStart = 1440;
      try {
        for (var timeSlots_2 = common_vendor.__values(timeSlots), timeSlots_2_1 = timeSlots_2.next(); !timeSlots_2_1.done; timeSlots_2_1 = timeSlots_2.next()) {
          var slot = timeSlots_2_1.value;
          if (slot.start > dayMin && slot.start < nextStart) {
            nextStart = slot.start;
          }
        }
      } catch (e_2_1) {
        e_2 = { error: e_2_1 };
      } finally {
        try {
          if (timeSlots_2_1 && !timeSlots_2_1.done && (_b = timeSlots_2.return))
            _b.call(timeSlots_2);
        } finally {
          if (e_2)
            throw e_2.error;
        }
      }
      if (nextStart === 1440) {
        const take = 1440 - dayMin;
        total += take / 60 * timeSlots[0].price;
        remaining -= take;
        currentMin += take;
      } else {
        const take = nextStart - dayMin;
        let price = timeSlots[0].price;
        try {
          for (var timeSlots_3 = common_vendor.__values(timeSlots), timeSlots_3_1 = timeSlots_3.next(); !timeSlots_3_1.done; timeSlots_3_1 = timeSlots_3.next()) {
            var slot = timeSlots_3_1.value;
            if (dayMin >= slot.start && dayMin < slot.end) {
              price = slot.price;
              break;
            }
          }
        } catch (e_3_1) {
          e_3 = { error: e_3_1 };
        } finally {
          try {
            if (timeSlots_3_1 && !timeSlots_3_1.done && (_c = timeSlots_3.return))
              _c.call(timeSlots_3);
          } finally {
            if (e_3)
              throw e_3.error;
          }
        }
        total += take / 60 * price;
        remaining -= take;
        currentMin += take;
      }
    }
  }
  return total;
}
function calcParkingFee(station, durationMin) {
  if (station.parkingRule === "free")
    return 0;
  if (station.parkingRule === "freeHour") {
    const freeMin = station.parkingFreeMinutes || 60;
    if (durationMin <= freeMin)
      return 0;
    const extraMin = durationMin - freeMin;
    const hours = Math.ceil(extraMin / 60);
    return hours * (station.parkingRatePerHour || 3);
  }
  if (station.parkingRule === "tiered") {
    const freeMin = station.parkingFreeMinutes || 0;
    if (durationMin <= freeMin)
      return 0;
    const extraMin = durationMin - freeMin;
    const hours = Math.ceil(extraMin / 60);
    let fee = hours * (station.parkingRatePerHour || 3);
    const maxFee = station.parkingMaxPerDay || 9;
    if (fee > maxFee)
      fee = maxFee;
    return fee;
  }
  return 0;
}
function calcStation(station, currentSOC, targetSOC, startTimeStr, isFast, batteryCapacityKwh) {
  const socDelta = targetSOC - currentSOC;
  if (socDelta <= 0) {
    return new utils_models.StationCalcResult({
      powerUsed: null,
      error: "目标电量需大于当前电量",
      energy: 0,
      durationMin: 0,
      electricFee: 0,
      parkingFee: 0,
      total: 0,
      endTime: startTimeStr,
      unsupported: false
    });
  }
  const energy = batteryCapacityKwh * (socDelta / 100);
  let power = 0;
  let support = false;
  if (isFast) {
    support = station.supportFast || false;
    power = station.powerFast || station.power || 0;
  } else {
    support = station.supportSlow || false;
    power = station.powerSlow || station.power || 0;
  }
  if (!support || power <= 0) {
    return new utils_models.StationCalcResult({
      powerUsed: null,
      error: isFast ? "不支持快充" : "不支持慢充",
      energy,
      durationMin: 0,
      electricFee: 0,
      parkingFee: 0,
      total: 0,
      endTime: startTimeStr,
      unsupported: true
    });
  }
  const durationMin = energy / power * 60;
  let electricFee = 0;
  if (station.fixedPrice !== void 0 && station.fixedPrice !== null) {
    electricFee = energy * Number(station.fixedPrice);
  } else if (station.timeSlots) {
    const startMin_1 = utils_time.timeToMinutes(startTimeStr);
    electricFee = calcBJTimePrice(startMin_1, durationMin, station.timeSlots);
  }
  const parkingFee = calcParkingFee(station, durationMin);
  const startMin = utils_time.timeToMinutes(startTimeStr);
  const endMin = startMin + durationMin;
  const endTimeStr = utils_time.minutesToTime(endMin);
  return new utils_models.StationCalcResult({
    error: null,
    energy,
    durationMin,
    electricFee,
    parkingFee,
    total: electricFee + parkingFee,
    endTime: endTimeStr,
    unsupported: false,
    powerUsed: power
  });
}
function pickBestStationId(records) {
  const valid = records.filter((r) => {
    return !r.result.unsupported && !r.result.error;
  });
  if (valid.length === 0)
    return null;
  valid.sort((a, b) => {
    return a.result.total - b.result.total;
  });
  return valid[0].stationId;
}
exports.calcStation = calcStation;
exports.pickBestStationId = pickBestStationId;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/calc.js.map
