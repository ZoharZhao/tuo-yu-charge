"use strict";
const common_vendor = require("../common/vendor.js");
let TimeSlot$1 = class TimeSlot extends common_vendor.UTS.UTSType {
  static get$UTSMetadata$() {
    return {
      kind: 2,
      get fields() {
        return {
          start: { type: Number, optional: false },
          end: { type: Number, optional: false },
          price: { type: Number, optional: false },
          period: { type: String, optional: true }
        };
      },
      name: "TimeSlot"
    };
  }
  constructor(options, metadata = TimeSlot.get$UTSMetadata$(), isJSONParse = false) {
    super();
    this.__props__ = common_vendor.UTS.UTSType.initProps(options, metadata, isJSONParse);
    this.start = this.__props__.start;
    this.end = this.__props__.end;
    this.price = this.__props__.price;
    this.period = this.__props__.period;
    delete this.__props__;
  }
};
let Station$1 = class Station extends common_vendor.UTS.UTSType {
  static get$UTSMetadata$() {
    return {
      kind: 2,
      get fields() {
        return {
          id: { type: String, optional: false },
          label: { type: String, optional: false },
          fixedPrice: { type: Number, optional: true },
          timeSlots: { type: common_vendor.UTS.UTSType.withGenerics(Array, [TimeSlot$1]), optional: true },
          supportFast: { type: Boolean, optional: true },
          supportSlow: { type: Boolean, optional: true },
          power: { type: Number, optional: true },
          powerFast: { type: Number, optional: true },
          powerSlow: { type: Number, optional: true },
          parkingRule: { type: "Unknown", optional: true },
          parkingDesc: { type: String, optional: true },
          parkingFreeMinutes: { type: Number, optional: true },
          parkingRatePerHour: { type: Number, optional: true },
          parkingMaxPerDay: { type: Number, optional: true }
        };
      },
      name: "Station"
    };
  }
  constructor(options, metadata = Station.get$UTSMetadata$(), isJSONParse = false) {
    super();
    this.__props__ = common_vendor.UTS.UTSType.initProps(options, metadata, isJSONParse);
    this.id = this.__props__.id;
    this.label = this.__props__.label;
    this.fixedPrice = this.__props__.fixedPrice;
    this.timeSlots = this.__props__.timeSlots;
    this.supportFast = this.__props__.supportFast;
    this.supportSlow = this.__props__.supportSlow;
    this.power = this.__props__.power;
    this.powerFast = this.__props__.powerFast;
    this.powerSlow = this.__props__.powerSlow;
    this.parkingRule = this.__props__.parkingRule;
    this.parkingDesc = this.__props__.parkingDesc;
    this.parkingFreeMinutes = this.__props__.parkingFreeMinutes;
    this.parkingRatePerHour = this.__props__.parkingRatePerHour;
    this.parkingMaxPerDay = this.__props__.parkingMaxPerDay;
    delete this.__props__;
  }
};
let CalcData$1 = class CalcData extends common_vendor.UTS.UTSType {
  static get$UTSMetadata$() {
    return {
      kind: 2,
      get fields() {
        return {
          currentSOC: { type: Number, optional: false },
          targetSOC: { type: Number, optional: false },
          startTime: { type: String, optional: false },
          isFast: { type: Boolean, optional: false },
          batteryCapacityKwh: { type: Number, optional: false }
        };
      },
      name: "CalcData"
    };
  }
  constructor(options, metadata = CalcData.get$UTSMetadata$(), isJSONParse = false) {
    super();
    this.__props__ = common_vendor.UTS.UTSType.initProps(options, metadata, isJSONParse);
    this.currentSOC = this.__props__.currentSOC;
    this.targetSOC = this.__props__.targetSOC;
    this.startTime = this.__props__.startTime;
    this.isFast = this.__props__.isFast;
    this.batteryCapacityKwh = this.__props__.batteryCapacityKwh;
    delete this.__props__;
  }
};
let StationCalcResult$1 = class StationCalcResult extends common_vendor.UTS.UTSType {
  static get$UTSMetadata$() {
    return {
      kind: 2,
      get fields() {
        return {
          error: { type: String, optional: true },
          energy: { type: Number, optional: false },
          durationMin: { type: Number, optional: false },
          electricFee: { type: Number, optional: false },
          parkingFee: { type: Number, optional: false },
          total: { type: Number, optional: false },
          endTime: { type: String, optional: false },
          unsupported: { type: Boolean, optional: false },
          powerUsed: { type: Number, optional: true }
        };
      },
      name: "StationCalcResult"
    };
  }
  constructor(options, metadata = StationCalcResult.get$UTSMetadata$(), isJSONParse = false) {
    super();
    this.__props__ = common_vendor.UTS.UTSType.initProps(options, metadata, isJSONParse);
    this.error = this.__props__.error;
    this.energy = this.__props__.energy;
    this.durationMin = this.__props__.durationMin;
    this.electricFee = this.__props__.electricFee;
    this.parkingFee = this.__props__.parkingFee;
    this.total = this.__props__.total;
    this.endTime = this.__props__.endTime;
    this.unsupported = this.__props__.unsupported;
    this.powerUsed = this.__props__.powerUsed;
    delete this.__props__;
  }
};
class TimeSlot2 extends common_vendor.UTS.UTSType {
  static get$UTSMetadata$() {
    return {
      kind: 2,
      get fields() {
        return {
          start: { type: Number, optional: false },
          end: { type: Number, optional: false },
          price: { type: Number, optional: false },
          period: { type: String, optional: true }
        };
      },
      name: "TimeSlot"
    };
  }
  constructor(options, metadata = TimeSlot2.get$UTSMetadata$(), isJSONParse = false) {
    super();
    this.__props__ = common_vendor.UTS.UTSType.initProps(options, metadata, isJSONParse);
    this.start = this.__props__.start;
    this.end = this.__props__.end;
    this.price = this.__props__.price;
    this.period = this.__props__.period;
    delete this.__props__;
  }
}
class Station2 extends common_vendor.UTS.UTSType {
  static get$UTSMetadata$() {
    return {
      kind: 2,
      get fields() {
        return {
          id: { type: String, optional: false },
          label: { type: String, optional: false },
          fixedPrice: { type: Number, optional: true },
          timeSlots: { type: common_vendor.UTS.UTSType.withGenerics(Array, [TimeSlot2]), optional: true },
          supportFast: { type: Boolean, optional: true },
          supportSlow: { type: Boolean, optional: true },
          power: { type: Number, optional: true },
          powerFast: { type: Number, optional: true },
          powerSlow: { type: Number, optional: true },
          parkingRule: { type: "Unknown", optional: true },
          parkingDesc: { type: String, optional: true },
          parkingFreeMinutes: { type: Number, optional: true },
          parkingRatePerHour: { type: Number, optional: true },
          parkingMaxPerDay: { type: Number, optional: true }
        };
      },
      name: "Station"
    };
  }
  constructor(options, metadata = Station2.get$UTSMetadata$(), isJSONParse = false) {
    super();
    this.__props__ = common_vendor.UTS.UTSType.initProps(options, metadata, isJSONParse);
    this.id = this.__props__.id;
    this.label = this.__props__.label;
    this.fixedPrice = this.__props__.fixedPrice;
    this.timeSlots = this.__props__.timeSlots;
    this.supportFast = this.__props__.supportFast;
    this.supportSlow = this.__props__.supportSlow;
    this.power = this.__props__.power;
    this.powerFast = this.__props__.powerFast;
    this.powerSlow = this.__props__.powerSlow;
    this.parkingRule = this.__props__.parkingRule;
    this.parkingDesc = this.__props__.parkingDesc;
    this.parkingFreeMinutes = this.__props__.parkingFreeMinutes;
    this.parkingRatePerHour = this.__props__.parkingRatePerHour;
    this.parkingMaxPerDay = this.__props__.parkingMaxPerDay;
    delete this.__props__;
  }
}
class CalcData2 extends common_vendor.UTS.UTSType {
  static get$UTSMetadata$() {
    return {
      kind: 2,
      get fields() {
        return {
          currentSOC: { type: Number, optional: false },
          targetSOC: { type: Number, optional: false },
          startTime: { type: String, optional: false },
          isFast: { type: Boolean, optional: false },
          batteryCapacityKwh: { type: Number, optional: false }
        };
      },
      name: "CalcData"
    };
  }
  constructor(options, metadata = CalcData2.get$UTSMetadata$(), isJSONParse = false) {
    super();
    this.__props__ = common_vendor.UTS.UTSType.initProps(options, metadata, isJSONParse);
    this.currentSOC = this.__props__.currentSOC;
    this.targetSOC = this.__props__.targetSOC;
    this.startTime = this.__props__.startTime;
    this.isFast = this.__props__.isFast;
    this.batteryCapacityKwh = this.__props__.batteryCapacityKwh;
    delete this.__props__;
  }
}
class StationCalcResult2 extends common_vendor.UTS.UTSType {
  static get$UTSMetadata$() {
    return {
      kind: 2,
      get fields() {
        return {
          error: { type: String, optional: true },
          energy: { type: Number, optional: false },
          durationMin: { type: Number, optional: false },
          electricFee: { type: Number, optional: false },
          parkingFee: { type: Number, optional: false },
          total: { type: Number, optional: false },
          endTime: { type: String, optional: false },
          unsupported: { type: Boolean, optional: false },
          powerUsed: { type: Number, optional: true }
        };
      },
      name: "StationCalcResult"
    };
  }
  constructor(options, metadata = StationCalcResult2.get$UTSMetadata$(), isJSONParse = false) {
    super();
    this.__props__ = common_vendor.UTS.UTSType.initProps(options, metadata, isJSONParse);
    this.error = this.__props__.error;
    this.energy = this.__props__.energy;
    this.durationMin = this.__props__.durationMin;
    this.electricFee = this.__props__.electricFee;
    this.parkingFee = this.__props__.parkingFee;
    this.total = this.__props__.total;
    this.endTime = this.__props__.endTime;
    this.unsupported = this.__props__.unsupported;
    this.powerUsed = this.__props__.powerUsed;
    delete this.__props__;
  }
}
exports.CalcData = CalcData$1;
exports.Station = Station$1;
exports.StationCalcResult = StationCalcResult$1;
exports.TimeSlot = TimeSlot2;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/models.js.map
