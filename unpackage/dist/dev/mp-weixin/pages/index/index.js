"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_calc = require("../../utils/calc.js");
const utils_time = require("../../utils/time.js");
const utils_storage = require("../../utils/storage.js");
const common_assets = require("../../common/assets.js");
const StationEditor = () => "../../components/StationEditor.js";
const _sfc_main = common_vendor.defineComponent({
  components: {
    StationEditor
  },
  data() {
    return {
      restored: false,
      calc: utils_storage.loadCalcData(),
      stationList: utils_storage.loadStationList(),
      results: new common_vendor.UTSJSONObject({}),
      bestStationId: "",
      editorVisible: false,
      editorStation: null
    };
  },
  onLoad() {
    const raw = common_vendor.index.getStorageSync(utils_storage.CALC_STORAGE_KEY);
    this.restored = Boolean(raw);
    this.updateAll();
  },
  methods: {
    formatHours: utils_time.formatHours,
    onPickTime(e = null) {
      this.calc.startTime = e.detail.value;
      this.onAnyInput();
    },
    toggleMode() {
      this.calc.isFast = !this.calc.isFast;
      this.onAnyInput();
    },
    onAnyInput() {
      this.updateAll();
    },
    normalizeCalc() {
      const clamp = (n = null, min = null, max = null) => {
        return Math.min(Math.max(n, min), max);
      };
      const current = clamp(Number(this.calc.currentSOC) || 0, 0, 100);
      const target = clamp(Number(this.calc.targetSOC) || 0, 0, 100);
      const cap = Number(this.calc.batteryCapacityKwh) || 0;
      this.calc.currentSOC = current;
      this.calc.targetSOC = target;
      this.calc.batteryCapacityKwh = cap > 0 ? cap : 41;
      if (!this.calc.startTime)
        this.calc.startTime = "00:00";
    },
    updateAll() {
      var e_1, _a;
      this.normalizeCalc();
      const map = {};
      const records = [];
      try {
        for (var _b = common_vendor.__values(this.stationList), _c = _b.next(); !_c.done; _c = _b.next()) {
          var station = _c.value;
          const r = utils_calc.calcStation(station, Number(this.calc.currentSOC), Number(this.calc.targetSOC), String(this.calc.startTime), Boolean(this.calc.isFast), Number(this.calc.batteryCapacityKwh));
          map[station.id] = r;
          records.push(new common_vendor.UTSJSONObject({ stationId: station.id, result: r }));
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
      this.results = map;
      this.bestStationId = utils_calc.pickBestStationId(records) || "";
      utils_storage.saveCalcData(this.calc);
      utils_storage.saveStationList(this.stationList);
    },
    resultOf(station = null) {
      return this.results[station.id] || new common_vendor.UTSJSONObject({
        error: null,
        energy: 0,
        durationMin: 0,
        electricFee: 0,
        parkingFee: 0,
        total: 0,
        endTime: this.calc.startTime || "00:00",
        unsupported: false
      });
    },
    isDisabled(station = null) {
      const r = this.resultOf(station);
      return Boolean(r.unsupported || r.error);
    },
    formatStationPowerTag(station = null) {
      const fast = station.supportFast ? `${station.powerFast || 120}kW` : null;
      const slow = station.supportSlow ? `${station.powerSlow || 7}kW` : null;
      if (fast && slow)
        return `快${fast} / 慢${slow}`;
      if (fast)
        return `快${fast}`;
      if (slow)
        return `慢${slow}`;
      return "无充电支持";
    },
    stationClass(station = null) {
      if (station.id === "A")
        return "station-a";
      if (station.id === "B")
        return "station-b";
      if (station.id === "C")
        return "station-c";
      return "station-generic";
    },
    powerLabel(station = null) {
      const r = this.resultOf(station);
      if (r.powerUsed)
        return r.powerUsed.toFixed(0) + "kW";
      return "—";
    },
    priceDetail(station = null) {
      if (station.fixedPrice !== void 0 && station.fixedPrice !== null)
        return `固定 ${Number(station.fixedPrice).toFixed(2)} 元/度`;
      if (station.timeSlots)
        return "分时电价 (自动分段)";
      return "—";
    },
    parkingDesc(station = null) {
      if (station.parkingRule === "tiered") {
        const freeMin = station.parkingFreeMinutes || 0;
        const rate = station.parkingRatePerHour || 0;
        const cap = station.parkingMaxPerDay !== void 0 ? station.parkingMaxPerDay : 0;
        let desc = `前${freeMin}min免费 · ${Number(rate).toFixed(2)}元/h`;
        if (cap > 0 && cap < 999)
          desc += ` · 封顶${Number(cap).toFixed(0)}元`;
        return desc;
      }
      if (station.parkingRule === "freeHour") {
        const freeMin = station.parkingFreeMinutes || 60;
        const rate = station.parkingRatePerHour || 0;
        return `${freeMin}min免费 · 超时${Number(rate).toFixed(2)}元/h`;
      }
      if (station.parkingRule === "free")
        return "免停车费";
      return station.parkingDesc || "";
    },
    openAdd() {
      this.editorStation = null;
      this.editorVisible = true;
    },
    openEdit(station = null) {
      this.editorStation = common_vendor.UTS.JSON.parse(common_vendor.UTS.JSON.stringify(station));
      this.editorVisible = true;
    },
    closeEditor() {
      this.editorVisible = false;
      this.editorStation = null;
    },
    onSaveStation(station = null) {
      const idx = this.stationList.findIndex((s) => {
        return s.id === station.id;
      });
      if (idx >= 0) {
        this.stationList.splice(idx, 1, station);
      } else {
        this.stationList.push(station);
      }
      this.closeEditor();
      this.updateAll();
    },
    onDelete(stationId = null) {
      common_vendor.index.showModal(new common_vendor.UTSJSONObject({
        title: "确认删除",
        content: "确认删除该充电站？",
        success: (res) => {
          if (!res.confirm)
            return null;
          this.stationList = this.stationList.filter((s) => {
            return s.id !== stationId;
          });
          this.updateAll();
        }
      }));
    }
  }
});
if (!Array) {
  const _component_StationEditor = common_vendor.resolveComponent("StationEditor");
  _component_StationEditor();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  "raw js";
  return common_vendor.e({
    a: common_assets._imports_0,
    b: common_vendor.o([($event) => $data.calc.batteryCapacityKwh = $event.detail.value, (...args) => $options.onAnyInput && $options.onAnyInput(...args)], "8e"),
    c: $data.calc.batteryCapacityKwh,
    d: common_vendor.o([($event) => $data.calc.currentSOC = $event.detail.value, (...args) => $options.onAnyInput && $options.onAnyInput(...args)], "42"),
    e: $data.calc.currentSOC,
    f: common_vendor.o([($event) => $data.calc.targetSOC = $event.detail.value, (...args) => $options.onAnyInput && $options.onAnyInput(...args)], "03"),
    g: $data.calc.targetSOC,
    h: common_vendor.t($data.calc.startTime),
    i: $data.calc.startTime,
    j: common_vendor.o((...args) => $options.onPickTime && $options.onPickTime(...args), "8d"),
    k: $data.calc.isFast ? 1 : "",
    l: common_vendor.o((...args) => $options.toggleMode && $options.toggleMode(...args), "e2"),
    m: common_vendor.t($data.calc.isFast ? "快充" : "慢充"),
    n: common_vendor.o((...args) => $options.updateAll && $options.updateAll(...args), "08"),
    o: $data.restored
  }, $data.restored ? {} : {}, {
    p: common_vendor.o((...args) => $options.openAdd && $options.openAdd(...args), "cd"),
    q: !$data.stationList.length
  }, !$data.stationList.length ? {} : {}, {
    r: common_vendor.f($data.stationList, (station, k0, i0) => {
      return common_vendor.e({
        a: common_vendor.t(station.label || "未命名"),
        b: common_vendor.n($options.stationClass(station)),
        c: common_vendor.o(($event) => $options.openEdit(station), station.id),
        d: common_vendor.o(($event) => $options.onDelete(station.id), station.id),
        e: common_vendor.t($options.formatStationPowerTag(station)),
        f: $data.bestStationId === station.id
      }, $data.bestStationId === station.id ? {} : {}, {
        g: $options.resultOf(station).unsupported || $options.resultOf(station).error
      }, $options.resultOf(station).unsupported || $options.resultOf(station).error ? {
        h: common_vendor.t($options.resultOf(station).error || ($data.calc.isFast ? "不支持快充" : "不支持慢充")),
        i: common_vendor.t(($options.resultOf(station).energy || 0).toFixed(1))
      } : {
        j: common_vendor.t($data.calc.isFast ? "快充" : "慢充"),
        k: common_vendor.t($options.powerLabel(station)),
        l: common_vendor.t($options.priceDetail(station)),
        m: common_vendor.t($options.resultOf(station).total.toFixed(2)),
        n: common_vendor.t($options.resultOf(station).electricFee.toFixed(2)),
        o: common_vendor.t($options.resultOf(station).parkingFee.toFixed(2)),
        p: common_vendor.t($options.resultOf(station).energy.toFixed(2)),
        q: common_vendor.t($options.formatHours($options.resultOf(station).durationMin / 60)),
        r: common_vendor.t($options.resultOf(station).endTime),
        s: common_vendor.t($options.parkingDesc(station)),
        t: common_vendor.t($options.resultOf(station).total.toFixed(2)),
        v: common_vendor.n($options.stationClass(station))
      }, {
        w: station.id,
        x: $options.isDisabled(station) ? 1 : ""
      });
    }),
    s: `${_ctx.u_s_b_h}px`,
    t: common_vendor.o($options.closeEditor, "45"),
    v: common_vendor.o($options.onSaveStation, "a6"),
    w: `${_ctx.u_s_b_h}px`,
    x: common_vendor.p({
      visible: $data.editorVisible,
      station: $data.editorStation,
      style: common_vendor.normalizeStyle({
        "--status-bar-height": `${_ctx.u_s_b_h}px`
      })
    })
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/index.js.map
