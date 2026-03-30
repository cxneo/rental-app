import { j as jsxRuntimeExports } from "./index-C7zEUb3A.js";
function DashboardPlaceholder({
  title = "仪表盘",
  description = "这是一个占位页面，后续将展示租赁系统的核心概览。",
  hints = ["使用左侧导航进入其他模块。"]
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-semibold text-slate-950", children: title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm leading-6 text-slate-600", children: description })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl bg-slate-50 p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-slate-800", children: "导航提示" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600", children: hints.map((hint) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: hint }, hint)) })
    ] })
  ] });
}
export {
  DashboardPlaceholder,
  DashboardPlaceholder as default
};
