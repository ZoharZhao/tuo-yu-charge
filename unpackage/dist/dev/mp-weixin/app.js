"use strict";
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const common_vendor = require("./common/vendor.js");
const uni_modules_unixUi_fonts_loadFont = require("./uni_modules/unix-ui/fonts/loadFont.js");
if (!Math) {
  "./pages/index/index.js";
}
const _sfc_main = common_vendor.defineComponent({
  onLaunch() {
    uni_modules_unixUi_fonts_loadFont.LoadFontForWX();
  }
});
function createApp() {
  const app = common_vendor.createSSRApp(_sfc_main);
  return {
    app
  };
}
createApp().app.mount("#app");
exports.createApp = createApp;
//# sourceMappingURL=../.sourcemap/mp-weixin/app.js.map
