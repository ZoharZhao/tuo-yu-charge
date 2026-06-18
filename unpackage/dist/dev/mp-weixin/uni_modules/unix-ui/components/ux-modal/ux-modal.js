"use strict";
const common_vendor = require("../../../../common/vendor.js");
const _sfc_main = common_vendor.defineComponent({
  name: "ux-modal",
  props: {
    width: { type: String, default: "580rpx" },
    isCloseBtn: { type: Boolean, default: true },
    closeBtnStyle: { type: String, default: "font-size:28rpx;" },
    title: { type: String, default: "" },
    titleStyle: { type: String, default: "line-height:100rpx; font-size:28rpx; font-weight:700;" },
    canCloseByShade: { type: Boolean, default: true },
    zIndex: { type: Number, default: 99 },
    customClass: {
      type: Array,
      default: function() {
        return ["ux-bg-white"];
      }
    }
  },
  data() {
    return {
      popupRef: null
    };
  },
  mounted: function() {
    this.popupRef = this.$refs["popupRef"];
  },
  methods: {
    open: function() {
      var _a;
      (_a = this.popupRef) === null || _a === void 0 ? null : _a.$callMethod("open");
      this.$emit("open");
    },
    close: function() {
      var _a;
      (_a = this.popupRef) === null || _a === void 0 ? null : _a.$callMethod("close");
      this.$emit("close");
    },
    stopfun: function() {
      return null;
    },
    eClose: function() {
      this.$emit("close");
    }
  },
  emits: ["open", "close"]
});
if (!Array) {
  const _easycom_ux_popup2 = common_vendor.resolveComponent("ux-popup");
  _easycom_ux_popup2();
}
const _easycom_ux_popup = () => "../ux-popup/ux-popup.js";
if (!Math) {
  _easycom_ux_popup();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  "raw js";
  return common_vendor.e({
    a: $props.title != ""
  }, $props.title != "" ? {
    b: common_vendor.t($props.title),
    c: common_vendor.s($props.titleStyle)
  } : {}, {
    d: $props.isCloseBtn
  }, $props.isCloseBtn ? {
    e: common_vendor.t(""),
    f: common_vendor.s("width:76rpx; height:76rpx; line-height:76rpx; text-align:center;" + $props.closeBtnStyle),
    g: common_vendor.o((...args) => $options.close && $options.close(...args), "2a")
  } : {}, {
    h: $props.width,
    i: common_vendor.n($props.customClass),
    j: common_vendor.o((...args) => $options.stopfun && $options.stopfun(...args), "f8"),
    k: common_vendor.sr("popupRef", "2dc4e392-0"),
    l: common_vendor.gei(_ctx, ""),
    m: common_vendor.o($options.eClose, "08"),
    n: `${_ctx.u_s_b_h}px`,
    o: common_vendor.p({
      width: $props.width,
      canCloseByShade: $props.canCloseByShade,
      zIndex: $props.zIndex,
      id: common_vendor.gei(_ctx, ""),
      class: "r",
      style: common_vendor.normalizeStyle({
        "--status-bar-height": `${_ctx.u_s_b_h}px`
      })
    }),
    p: common_vendor.pvhc(_ctx.$scope.data.virtualHostClass)
  });
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../../../.sourcemap/mp-weixin/uni_modules/unix-ui/components/ux-modal/ux-modal.js.map
