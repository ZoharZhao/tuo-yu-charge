"use strict";
const common_vendor = require("../common/vendor.js");
const utils_time = require("../utils/time.js");
const TIME_HOUR_OPTIONS = (() => {
  const list = [];
  for (let h_1 = 0; h_1 <= 24; h_1 += 1) {
    list.push(String(h_1).padStart(2, "0"));
  }
  return list;
})();
const TIME_MINUTE_OPTIONS = (() => {
  const list = [];
  for (let m = 0; m < 60; m += 1) {
    list.push(String(m).padStart(2, "0"));
  }
  return list;
})();
const _sfc_main = common_vendor.defineComponent({
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    station: {
      type: Object,
      default: null
    }
  },
  emits: ["close", "save"],
  data() {
    return {
      modalRef: null,
      stationId: "",
      stationLabel: "",
      supportFast: false,
      supportSlow: false,
      powerFast: "",
      powerSlow: "",
      parkingFreeMinutes: "",
      parkingRatePerHour: "",
      parkingMaxPerDay: "",
      // 这里直接使用新结构初始化，避免 UTS 继续把 slots 推断成旧的 { period, price } 类型。
      slots: [new common_vendor.UTSJSONObject({ startTime: "00:00", endTime: "24:00", price: "" })],
      timePickerVisible: false,
      timePickerSlotIndex: -1,
      timePickerField: "start",
      timePickerHour: "00",
      timePickerMinute: "00",
      errors: new common_vendor.UTSJSONObject({
        stationLabel: "",
        slotList: "",
        support: "",
        power: ""
      })
    };
  },
  computed: {
    title() {
      return this.station ? "编辑充电站" : "新增充电站";
    },
    timeHourOptions() {
      return TIME_HOUR_OPTIONS;
    },
    timeMinuteOptions() {
      return TIME_MINUTE_OPTIONS;
    },
    timePickerValue() {
      const hourIndex = TIME_HOUR_OPTIONS.indexOf(String(this.timePickerHour || "00"));
      const minuteIndex = TIME_MINUTE_OPTIONS.indexOf(String(this.timePickerMinute || "00"));
      return [hourIndex >= 0 ? hourIndex : 0, minuteIndex >= 0 ? minuteIndex : 0];
    },
    timePickerTitle() {
      return this.timePickerField === "start" ? "选择开始时间" : "选择结束时间";
    }
  },
  watch: {
    visible: {
      immediate: true,
      handler(val = null) {
        if (!val) {
          this.$nextTick(() => {
            this.closeModal();
          });
          return null;
        }
        this.fillFromStation();
        this.$nextTick(() => {
          this.openModal();
        });
      }
    },
    station: {
      deep: true,
      handler() {
        if (!this.visible)
          return null;
        this.fillFromStation();
      }
    }
  },
  mounted() {
    this.modalRef = this.$refs["modalRef"];
    if (this.visible) {
      this.$nextTick(() => {
        this.openModal();
      });
    }
  },
  methods: {
    createEmptySlot() {
      return new common_vendor.UTSJSONObject({
        startTime: "00:00",
        endTime: "24:00",
        price: ""
      });
    },
    splitPeriodText(periodText = null) {
      const raw = String(periodText || "").trim();
      if (!raw)
        return new common_vendor.UTSJSONObject({ startTime: "00:00", endTime: "24:00" });
      const parts = raw.split("-").map((item) => {
        return String(item || "").trim();
      });
      if (parts.length !== 2)
        return new common_vendor.UTSJSONObject({ startTime: "00:00", endTime: "24:00" });
      return new common_vendor.UTSJSONObject({
        startTime: parts[0] || "00:00",
        endTime: parts[1] || "24:00"
      });
    },
    buildPeriodText(startTime = null, endTime = null) {
      const start = String(startTime || "00:00");
      const end = String(endTime || "24:00");
      return start + "-" + end;
    },
    parsePickerTime(timeText = null) {
      const raw = String(timeText || "00:00");
      if (raw === "24:00")
        return new common_vendor.UTSJSONObject({ hour: "24", minute: "00" });
      const parts = raw.split(":");
      return new common_vendor.UTSJSONObject({
        hour: String(parts[0] || "00").padStart(2, "0"),
        minute: String(parts[1] || "00").padStart(2, "0")
      });
    },
    normalizePickerTime(hourText = null, minuteText = null) {
      const hour = String(hourText || "00").padStart(2, "0");
      const minute = hour === "24" ? "00" : String(minuteText || "00").padStart(2, "0");
      return hour + ":" + minute;
    },
    openTimePicker(idx = null, type = null) {
      const row = this.slots[idx];
      if (!row)
        return null;
      const currentTime = type === "start" ? row.startTime : row.endTime;
      const parsed = this.parsePickerTime(currentTime);
      this.timePickerSlotIndex = idx;
      this.timePickerField = type;
      this.timePickerHour = parsed.hour;
      this.timePickerMinute = parsed.minute;
      this.timePickerVisible = true;
    },
    closeTimePicker() {
      this.timePickerVisible = false;
      this.timePickerSlotIndex = -1;
    },
    onTimePickerViewChange(e = null) {
      const values = e && e.detail && Array.isArray(e.detail.value) ? e.detail.value : [0, 0];
      const hour = TIME_HOUR_OPTIONS[Number(values[0] || 0)] || "00";
      let minute = TIME_MINUTE_OPTIONS[Number(values[1] || 0)] || "00";
      if (hour === "24")
        minute = "00";
      this.timePickerHour = hour;
      this.timePickerMinute = minute;
    },
    confirmTimePicker() {
      const idx = Number(this.timePickerSlotIndex);
      const row = this.slots[idx];
      if (!row) {
        this.closeTimePicker();
        return null;
      }
      const pickedTime = this.normalizePickerTime(this.timePickerHour, this.timePickerMinute);
      if (this.timePickerField === "start") {
        row.startTime = pickedTime;
      } else {
        row.endTime = pickedTime;
      }
      this.closeTimePicker();
    },
    openModal() {
      const ref = this.modalRef;
      if (!ref)
        return null;
      if (typeof ref.open === "function")
        return ref.open();
      if (ref.$callMethod)
        return ref.$callMethod("open");
    },
    closeModal() {
      const ref = this.modalRef;
      if (!ref)
        return null;
      if (typeof ref.close === "function")
        return ref.close();
      if (ref.$callMethod)
        return ref.$callMethod("close");
    },
    emitClose() {
      this.$emit("close");
    },
    clearErrors() {
      this.errors.stationLabel = "";
      this.errors.slotList = "";
      this.errors.support = "";
      this.errors.power = "";
    },
    fillFromStation() {
      this.clearErrors();
      const s = this.station;
      this.stationId = s && s.id ? String(s.id) : "";
      this.stationLabel = s && s.label ? String(s.label) : "";
      this.supportFast = Boolean(s && s.supportFast);
      this.supportSlow = Boolean(s && s.supportSlow);
      this.powerFast = s && s.powerFast ? String(s.powerFast) : "";
      this.powerSlow = s && s.powerSlow ? String(s.powerSlow) : "";
      this.parkingFreeMinutes = s && s.parkingFreeMinutes ? String(s.parkingFreeMinutes) : "";
      this.parkingRatePerHour = s && s.parkingRatePerHour ? String(s.parkingRatePerHour) : "";
      this.parkingMaxPerDay = s && s.parkingMaxPerDay ? String(s.parkingMaxPerDay) : "";
      if (s && s.timeSlots && Array.isArray(s.timeSlots) && s.timeSlots.length > 0) {
        this.slots = s.timeSlots.map((t = null) => {
          var _a;
          const slotTime = this.splitPeriodText(t.period || "");
          return new common_vendor.UTSJSONObject({
            startTime: slotTime.startTime,
            endTime: slotTime.endTime,
            price: String((_a = t.price) !== null && _a !== void 0 ? _a : "")
          });
        });
      } else if (s && s.fixedPrice !== void 0 && s.fixedPrice !== null) {
        this.slots = [new common_vendor.UTSJSONObject({ startTime: "00:00", endTime: "24:00", price: String(s.fixedPrice) })];
      } else {
        this.slots = [this.createEmptySlot()];
      }
      if (!this.slots.length)
        this.slots = [this.createEmptySlot()];
    },
    addSlot() {
      this.slots.push(this.createEmptySlot());
    },
    removeSlot(idx = null) {
      if (this.slots.length <= 1)
        return null;
      this.slots.splice(idx, 1);
      if (!this.slots.length)
        this.slots = [this.createEmptySlot()];
    },
    toggleFast() {
      this.supportFast = !this.supportFast;
    },
    toggleSlow() {
      this.supportSlow = !this.supportSlow;
    },
    validate() {
      var e_1, _a;
      this.clearErrors();
      const label = (this.stationLabel || "").trim();
      if (!label) {
        this.errors.stationLabel = "请填写站点名称。";
        return false;
      }
      if (!this.slots.length) {
        this.errors.slotList = "至少填写一个电价时段。";
        return false;
      }
      let validSlots = true;
      try {
        for (var _b = common_vendor.__values(this.slots), _c = _b.next(); !_c.done; _c = _b.next()) {
          var row = _c.value;
          const periodText = this.buildPeriodText(row.startTime, row.endTime);
          const priceValue = parseFloat(String(row.price || ""));
          const range = utils_time.parseTimeRange(periodText);
          if (!range || Number.isNaN(priceValue)) {
            validSlots = false;
          }
        }
      } catch (e_1_1) {
        e_1 = { error: e_1_1 };
      } finally {
        try {
          if (_c && !_c.done && (_a = _b.return))
            _a.call(_b);
        } finally {
          if (e_1)
            throw e_1.error;
        }
      }
      if (!validSlots) {
        this.errors.slotList = "请检查电价时段和价格填写是否完整。";
        return false;
      }
      if (!this.supportFast && !this.supportSlow) {
        this.errors.support = "请至少勾选快充或慢充。";
        return false;
      }
      const powerFastValue = parseFloat(String(this.powerFast || ""));
      const powerSlowValue = parseFloat(String(this.powerSlow || ""));
      if (this.supportFast && (Number.isNaN(powerFastValue) || powerFastValue <= 0)) {
        this.errors.power = "快充功率必须填写且大于 0。";
        return false;
      }
      if (this.supportSlow && (Number.isNaN(powerSlowValue) || powerSlowValue <= 0)) {
        this.errors.power = "慢充功率必须填写且大于 0。";
        return false;
      }
      return true;
    },
    buildStation() {
      var e_2, _a;
      const label = String(this.stationLabel || "").trim() || "未命名站点";
      const supportFast = Boolean(this.supportFast);
      const supportSlow = Boolean(this.supportSlow);
      const powerFastValue = parseFloat(String(this.powerFast || ""));
      const powerSlowValue = parseFloat(String(this.powerSlow || ""));
      const parkingFreeMinutes = parseInt(String(this.parkingFreeMinutes || ""), 10) || 0;
      const parkingRatePerHour = parseFloat(String(this.parkingRatePerHour || "")) || 0;
      const parkingMaxPerDay = parseFloat(String(this.parkingMaxPerDay || "")) || 0;
      const timeSlots = [];
      try {
        for (var _b = common_vendor.__values(this.slots), _c = _b.next(); !_c.done; _c = _b.next()) {
          var row = _c.value;
          const periodText = this.buildPeriodText(row.startTime, row.endTime);
          const priceValue = parseFloat(String(row.price || ""));
          const range = utils_time.parseTimeRange(periodText);
          if (!range || Number.isNaN(priceValue))
            continue;
          timeSlots.push(new common_vendor.UTSJSONObject({ start: range.start, end: range.end, price: priceValue, period: periodText }));
        }
      } catch (e_2_1) {
        e_2 = { error: e_2_1 };
      } finally {
        try {
          if (_c && !_c.done && (_a = _b.return))
            _a.call(_b);
        } finally {
          if (e_2)
            throw e_2.error;
        }
      }
      const station = new common_vendor.UTSJSONObject({
        id: this.stationId || "S" + Date.now(),
        label,
        supportFast,
        supportSlow,
        powerFast: supportFast ? powerFastValue || 120 : void 0,
        powerSlow: supportSlow ? powerSlowValue || 7 : void 0,
        parkingRule: "tiered",
        parkingFreeMinutes,
        parkingRatePerHour,
        parkingMaxPerDay,
        parkingDesc: ""
      });
      if (timeSlots.length === 1 && timeSlots[0].start === 0 && timeSlots[0].end === 1440) {
        station.fixedPrice = timeSlots[0].price;
      } else if (timeSlots.length > 0) {
        station.timeSlots = timeSlots;
      }
      return station;
    },
    save() {
      if (!this.validate())
        return null;
      const station = this.buildStation();
      this.$emit("save", station);
    },
    normalizeTimeToken(token = null) {
      const raw = String(token || "").trim().replace("：", ":");
      if (!raw)
        return null;
      const cleaned = raw.replace(/[^0-9:]/g, "");
      if (!cleaned)
        return null;
      if (cleaned.includes(":")) {
        const parts = cleaned.split(":");
        const h_2 = parseInt(parts[0] || "", 10);
        const m = parseInt(parts[1] || "0", 10);
        if (Number.isNaN(h_2) || Number.isNaN(m))
          return null;
        const hh = String(Math.min(Math.max(h_2, 0), 24)).padStart(2, "0");
        const mm = String(Math.min(Math.max(m, 0), 59)).padStart(2, "0");
        if (hh === "24" && mm !== "00")
          return "23:59";
        return hh + ":" + mm;
      }
      const digits = cleaned.replace(/[^0-9]/g, "");
      if (digits.length <= 2) {
        const h_3 = parseInt(digits, 10);
        if (Number.isNaN(h_3))
          return null;
        return String(Math.min(Math.max(h_3, 0), 24)).padStart(2, "0") + ":00";
      }
      if (digits.length === 3 || digits.length === 4) {
        const h_4 = parseInt(digits.slice(0, -2), 10);
        const m = parseInt(digits.slice(-2), 10);
        if (Number.isNaN(h_4) || Number.isNaN(m))
          return null;
        const hh = String(Math.min(Math.max(h_4, 0), 24)).padStart(2, "0");
        const mm = String(Math.min(Math.max(m, 0), 59)).padStart(2, "0");
        if (hh === "24" && mm !== "00")
          return "23:59";
        return hh + ":" + mm;
      }
      return null;
    },
    parseSlotsFromOcrText(text = null) {
      var e_3, _a, e_4, _b;
      const lines = String(text || "").split(/\r?\n/).map((l) => {
        return l.trim();
      }).filter(Boolean);
      const slots = [];
      const rangeRe = /(\d{1,2}[:：]?\d{0,2})\s*[-~—至]\s*(\d{1,2}[:：]?\d{0,2})/;
      const priceRe = /(\d+(?:\.\d+)?)/;
      try {
        for (var lines_1 = common_vendor.__values(lines), lines_1_1 = lines_1.next(); !lines_1_1.done; lines_1_1 = lines_1.next()) {
          var line = lines_1_1.value;
          const match = line.match(rangeRe);
          if (!match)
            continue;
          const start = this.normalizeTimeToken(match[1]);
          const end = this.normalizeTimeToken(match[2]);
          if (!start || !end)
            continue;
          const rest = line.replace(match[0], " ");
          const pm = rest.match(priceRe);
          if (!pm)
            continue;
          const price = pm[1];
          if (Number.isNaN(parseFloat(price)))
            continue;
          slots.push(new common_vendor.UTSJSONObject({ startTime: start, endTime: end, price }));
        }
      } catch (e_3_1) {
        e_3 = { error: e_3_1 };
      } finally {
        try {
          if (lines_1_1 && !lines_1_1.done && (_a = lines_1.return))
            _a.call(lines_1);
        } finally {
          if (e_3)
            throw e_3.error;
        }
      }
      if (!slots.length)
        return [];
      const unique = [];
      const seen = /* @__PURE__ */ new Set();
      try {
        for (var slots_1 = common_vendor.__values(slots), slots_1_1 = slots_1.next(); !slots_1_1.done; slots_1_1 = slots_1.next()) {
          var s = slots_1_1.value;
          const k = this.buildPeriodText(s.startTime, s.endTime) + "|" + s.price;
          if (seen.has(k))
            continue;
          seen.add(k);
          unique.push(s);
        }
      } catch (e_4_1) {
        e_4 = { error: e_4_1 };
      } finally {
        try {
          if (slots_1_1 && !slots_1_1.done && (_b = slots_1.return))
            _b.call(slots_1);
        } finally {
          if (e_4)
            throw e_4.error;
        }
      }
      return unique;
    },
    loadScriptOnce(url = null) {
      return new Promise((resolve, reject) => {
      });
    },
    ocrPickImage() {
      return common_vendor.__awaiter(this, void 0, void 0, function* () {
      });
    }
  }
});
if (!Array) {
  const _easycom_ux_modal2 = common_vendor.resolveComponent("ux-modal");
  _easycom_ux_modal2();
}
const _easycom_ux_modal = () => "../uni_modules/unix-ui/components/ux-modal/ux-modal.js";
if (!Math) {
  _easycom_ux_modal();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  "raw js";
  return common_vendor.e({
    a: $data.stationLabel,
    b: common_vendor.o(($event) => $data.stationLabel = $event.detail.value, "67"),
    c: $data.errors.stationLabel
  }, $data.errors.stationLabel ? {
    d: common_vendor.t($data.errors.stationLabel)
  } : {}, {
    e: common_vendor.f($data.slots, (slot, idx, i0) => {
      return {
        a: common_vendor.t(slot.startTime || "开始"),
        b: common_vendor.o(($event) => $options.openTimePicker(idx, "start"), idx),
        c: common_vendor.t(slot.endTime || "结束"),
        d: common_vendor.o(($event) => $options.openTimePicker(idx, "end"), idx),
        e: slot.price,
        f: common_vendor.o(($event) => slot.price = $event.detail.value, idx),
        g: common_vendor.o(($event) => $options.removeSlot(idx), idx),
        h: idx
      };
    }),
    f: $data.slots.length <= 1,
    g: common_vendor.o((...args) => $options.addSlot && $options.addSlot(...args), "90"),
    h: $data.errors.slotList
  }, $data.errors.slotList ? {
    i: common_vendor.t($data.errors.slotList)
  } : {}, {
    j: $data.parkingFreeMinutes,
    k: common_vendor.o(($event) => $data.parkingFreeMinutes = $event.detail.value, "cf"),
    l: $data.parkingRatePerHour,
    m: common_vendor.o(($event) => $data.parkingRatePerHour = $event.detail.value, "95"),
    n: $data.parkingMaxPerDay,
    o: common_vendor.o(($event) => $data.parkingMaxPerDay = $event.detail.value, "67"),
    p: $data.supportFast,
    q: common_vendor.o((...args) => $options.toggleFast && $options.toggleFast(...args), "dd"),
    r: $data.supportSlow,
    s: common_vendor.o((...args) => $options.toggleSlow && $options.toggleSlow(...args), "25"),
    t: $data.errors.support
  }, $data.errors.support ? {
    v: common_vendor.t($data.errors.support)
  } : {}, {
    w: $data.powerFast,
    x: common_vendor.o(($event) => $data.powerFast = $event.detail.value, "03"),
    y: $data.powerSlow,
    z: common_vendor.o(($event) => $data.powerSlow = $event.detail.value, "77"),
    A: $data.errors.power
  }, $data.errors.power ? {
    B: common_vendor.t($data.errors.power)
  } : {}, {
    C: common_vendor.o((...args) => $options.emitClose && $options.emitClose(...args), "ed"),
    D: common_vendor.o((...args) => $options.save && $options.save(...args), "f7"),
    E: common_vendor.sr("modalRef", "6238d992-0"),
    F: common_vendor.o($options.emitClose, "df"),
    G: common_vendor.p({
      width: "95vw",
      title: $options.title,
      customClass: ["ux-bg-white", "ux-border-radius-large"],
      class: "r"
    }),
    H: $data.timePickerVisible
  }, $data.timePickerVisible ? {
    I: common_vendor.o((...args) => $options.closeTimePicker && $options.closeTimePicker(...args), "7e"),
    J: common_vendor.t($options.timePickerTitle),
    K: common_vendor.o((...args) => $options.confirmTimePicker && $options.confirmTimePicker(...args), "2c"),
    L: common_vendor.f($options.timeHourOptions, (item, idx, i0) => {
      return {
        a: common_vendor.t(item),
        b: "hour-" + idx
      };
    }),
    M: common_vendor.f($options.timeMinuteOptions, (item, idx, i0) => {
      return {
        a: common_vendor.t(item),
        b: "minute-" + idx
      };
    }),
    N: $options.timePickerValue,
    O: common_vendor.o((...args) => $options.onTimePickerViewChange && $options.onTimePickerViewChange(...args), "f4"),
    P: common_vendor.o(() => {
    }, "ca"),
    Q: common_vendor.o((...args) => $options.closeTimePicker && $options.closeTimePicker(...args), "34")
  } : {}, {
    R: common_vendor.sei(common_vendor.gei(_ctx, ""), "view"),
    S: `${_ctx.u_s_b_h}px`,
    T: common_vendor.pvhc(_ctx.$scope.data.virtualHostClass)
  });
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createComponent(Component);
//# sourceMappingURL=../../.sourcemap/mp-weixin/components/StationEditor.js.map
