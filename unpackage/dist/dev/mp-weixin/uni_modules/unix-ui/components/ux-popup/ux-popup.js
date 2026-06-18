"use strict";
const common_vendor = require("../../../../common/vendor.js");
const _sfc_main = common_vendor.defineComponent({
  props: {
    bgColor: { type: String, default: "rgba(0, 0, 0, 0.5)" },
    position: { type: String, default: "center" },
    width: { type: String, default: "580rpx" },
    canCloseByShade: { type: Boolean, default: true },
    zIndex: { type: Number, default: 999 },
    top: { type: Number, default: 0 },
    isSwitchPage: { type: Boolean, default: false }
  },
  data() {
    return {
      show: false,
      contentShow: false,
      uxuiPopup: null
    };
  },
  methods: {
    open: function() {
      this.show = true;
      setTimeout(() => {
        this.contentShow = true;
      }, 50);
      this.$emit("open");
    },
    closebysd: function() {
      if (this.canCloseByShade) {
        this.close();
      }
    },
    close: function() {
      this.show = false;
      setTimeout(() => {
        this.contentShow = false;
      }, 50);
      this.$emit("close");
    },
    stopfun: function() {
      return null;
    }
  },
  emits: ["close", "open"]
});
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  "raw js";
  return {
    a: $props.width,
    b: common_vendor.n($props.position == "center" ? "ux-popup-content-center" : ""),
    c: common_vendor.n($data.contentShow && $props.position == "center" ? "ux-popup-content-center-show" : ""),
    d: common_vendor.n($props.position == "top" ? "ux-popup-content-top" : ""),
    e: common_vendor.n($data.contentShow && $props.position == "top" ? "ux-popup-content-top-show" : ""),
    f: common_vendor.n($props.position == "bottom" ? "ux-popup-content-bottom" : ""),
    g: common_vendor.n($data.contentShow && $props.position == "bottom" ? "ux-popup-content-bottom-show" : ""),
    h: common_vendor.n($props.position == "left" || $props.position == "right" ? "ux-flex" : ""),
    i: common_vendor.n($props.position == "left" || $props.position == "right" ? "ux-column" : ""),
    j: common_vendor.n($props.position == "left" || $props.position == "right" ? "ux-flex1" : ""),
    k: common_vendor.n($props.position == "left" ? "ux-popup-content-left" : ""),
    l: common_vendor.n($data.contentShow && $props.position == "left" ? "ux-popup-content-left-show" : ""),
    m: common_vendor.n($props.position == "right" ? "ux-popup-content-right" : ""),
    n: common_vendor.n($data.contentShow && $props.position == "right" ? "ux-popup-content-right-show" : ""),
    o: common_vendor.o((...args) => $options.stopfun && $options.stopfun(...args), "c4"),
    p: common_vendor.n($props.position == "center" ? "ux-justify-content-center" : ""),
    q: common_vendor.n($props.position == "center" ? "ux-align-items-center" : ""),
    r: common_vendor.n($props.position == "bottom" ? "ux-justify-content-end" : ""),
    s: common_vendor.n($props.position == "left" ? "ux-align-items-start" : ""),
    t: common_vendor.n($props.position == "right" ? "ux-align-items-end" : ""),
    v: common_vendor.n($data.show ? "ux-popup-show" : ""),
    w: common_vendor.o((...args) => $options.closebysd && $options.closebysd(...args), "38"),
    x: $props.bgColor,
    y: $props.zIndex,
    z: $props.top + "px",
    A: common_vendor.sei(common_vendor.gei(_ctx, ""), "view"),
    B: `${_ctx.u_s_b_h}px`,
    C: common_vendor.pvhc(_ctx.$scope.data.virtualHostClass)
  };
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-8d0e2418"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../../../.sourcemap/mp-weixin/uni_modules/unix-ui/components/ux-popup/ux-popup.js.map
