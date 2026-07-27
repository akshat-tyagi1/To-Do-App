/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/css-loader/dist/cjs.js!./src/styles.css"
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/styles.css ***!
  \**************************************************************/
(module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/noSourceMaps.js */ \"./node_modules/css-loader/dist/runtime/noSourceMaps.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/api.js */ \"./node_modules/css-loader/dist/runtime/api.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);\n// Imports\n\n\nvar ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));\n// Module\n___CSS_LOADER_EXPORT___.push([module.id, `:root {\n  --color-bg: #fafaf9;\n  --color-bg-sidebar: #f1f0ee;\n  --color-surface: #ffffff;\n  --color-border: #e5e3e0;\n  --color-text-primary: #1f1e1d;\n  --color-text-secondary: #6b6864;\n  --color-text-placeholder: #a8a5a0;\n  --color-accent: #2a9d8f;\n  --color-accent-hover: #21807a;\n  --color-priority-low: #8ab17d;\n  --color-priority-medium: #e9c46a;\n  --color-priority-high: #e76f51;\n  --shadow-surface: 0 4px 12px rgba(0, 0, 0, 0.08);\n}\n\n* {\n  box-sizing: border-box;\n  margin: 0;\n  padding: 0;\n}\n\nbody {\n  font-family:\n    \"Inter\",\n    system-ui,\n    -apple-system,\n    sans-serif;\n  background-color: var(--color-bg);\n  color: var(--color-text-primary);\n  display: grid;\n  grid-template-columns: 240px 1fr;\n  grid-template-rows: auto 1fr;\n  min-height: 100vh;\n  transition: grid-template-columns 0.2s ease;\n}\n\nbody.sidebar-collapsed {\n  grid-template-columns: 0 1fr;\n}\n\nbody.sidebar-collapsed .sidebar {\n  opacity: 0;\n  padding: 0;\n}\n\nheader {\n  grid-column: 1 / -1;\n  background-color: var(--color-surface);\n  border-bottom: 1px solid var(--color-border);\n  padding: 1rem 1.5rem;\n}\n\n.header-container {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n}\n\n.header-buttons-container {\n  display: flex;\n  gap: 0.5rem;\n}\n\n.sidebar,\n.tasks-body {\n  max-height: calc(100vh - 73px);\n  min-height: 0;\n  overflow-y: auto;\n}\n\n.sidebar-btn {\n  background: none;\n  border: none;\n  color: var(--color-text-secondary);\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0.4rem;\n  border-radius: 6px;\n}\n\n.sidebar-btn:hover {\n  color: var(--color-text-primary);\n  background-color: var(--color-bg-sidebar);\n}\n\nh1 {\n  font-size: 1.25rem;\n  font-weight: 600;\n  color: var(--color-text-primary);\n}\n\n.sidebar {\n  background-color: var(--color-bg-sidebar);\n  border-right: 1px solid var(--color-border);\n  padding: 1.5rem 1rem;\n  transition: opacity 0.15s ease;\n}\n\n.todo {\n  font-size: 0.85rem;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.03em;\n  color: var(--color-text-secondary);\n  margin-bottom: 1rem;\n}\n\n.projects-container {\n  list-style: none;\n  display: flex;\n  flex-direction: column;\n  margin-bottom: 1rem;\n  gap: 0.2rem;\n}\n\n.project-list {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 0.7rem 0.9rem;\n  border-radius: 8px;\n  background-color: transparent;\n  border: none;\n  color: var(--color-text-primary);\n  font-size: 0.9rem;\n  cursor: pointer;\n  transition: background-color 0.2s ease;\n  position: relative;\n}\n\n.project-list:hover {\n  background-color: var(--color-surface);\n}\n\n.project-list.active {\n  background: rgba(42, 157, 143, 0.12);\n\n  color: var(--color-text-primary);\n\n  font-weight: 600;\n\n  border-left: 5px solid var(--color-accent);\n\n  padding-left: calc(1rem - 5px);\n\n  border-radius: 10px;\n}\n\n.project-delete-btn {\n  background: none;\n  border: none;\n  color: var(--color-text-secondary);\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0.2rem;\n  border-radius: 4px;\n  opacity: 0;\n  transition: opacity 0.15s ease;\n}\n\n.project-list:hover .project-delete-btn {\n  opacity: 1;\n}\n\n.project-delete-btn:hover {\n  color: var(--color-priority-high);\n  background-color: var(--color-bg-sidebar);\n}\n\n.project-edit-btn {\n  background: none;\n  border: none;\n  color: var(--color-text-secondary);\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0.2rem;\n  border-radius: 4px;\n  opacity: 0;\n  transition: opacity 0.15s ease;\n}\n\n.project-list:hover .project-edit-btn {\n  opacity: 1;\n}\n\n.project-edit-btn:hover {\n  color: var(--color-accent);\n  background-color: var(--color-bg-sidebar);\n}\n\n.project-actions {\n  display: flex;\n  align-items: center;\n  gap: 0.15rem;\n}\n\n.project-btn {\n  width: 100%;\n  background-color: var(--color-accent);\n  color: white;\n  border: none;\n  padding: 0.6rem 1rem;\n  border-radius: 6px;\n  font-size: 0.9rem;\n  cursor: pointer;\n}\n\n.project-btn:hover {\n  background-color: var(--color-accent-hover);\n}\n\n.project-dialog,\n.form-container {\n  margin: auto;\n  background-color: var(--color-surface);\n  border: 1px solid var(--color-border);\n  box-shadow: var(--shadow-surface);\n  border-radius: 8px;\n  padding: 1.5rem;\n  width: 320px;\n}\n\n.project-dialog::backdrop,\n.form-container::backdrop {\n  background: rgba(0, 0, 0, 0.4);\n}\n\n.tasks-body {\n  background-color: var(--color-bg);\n  padding: 1.5rem;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n  align-content: flex-start;\n  padding: 1.5rem;\n}\n\n.task-card {\n  position: relative;\n  background-color: var(--color-surface);\n  border: 1px solid var(--color-border);\n  border-radius: 14px;\n  padding: 1.5rem;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);\n  overflow: hidden;\n  width: 340px;\n  min-height: 180px;\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n}\n\n.task-card::before {\n  content: \"\";\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  height: 4px;\n  background-color: var(--color-border);\n}\n\n.task-card[data-priority=\"low\"]::before {\n  background-color: var(--color-priority-low);\n}\n.task-card[data-priority=\"medium\"]::before {\n  background-color: var(--color-priority-medium);\n}\n.task-card[data-priority=\"high\"]::before {\n  background-color: var(--color-priority-high);\n}\n\n.task-header {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 0.75rem;\n}\n\n.todo-tittle {\n  font-weight: 600;\n  font-size: 1.05rem;\n  color: var(--color-text-primary);\n}\n\n.todo-checkbox {\n  width: 18px;\n  height: 18px;\n  accent-color: var(--color-accent);\n  cursor: pointer;\n  flex-shrink: 0;\n  margin-top: 0.15rem;\n}\n\n.todo-description {\n  font-size: 0.9rem;\n  color: var(--color-text-secondary);\n  line-height: 1.4;\n  flex-grow: 1;\n}\n\n.task-footer {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding-top: 0.75rem;\n  border-top: 1px solid var(--color-border);\n}\n\n.todo-due-date {\n  font-size: 0.8rem;\n  color: var(--color-text-secondary);\n}\n\n.todo-priority-badge {\n  font-size: 0.75rem;\n  font-weight: 600;\n  padding: 0.2rem 0.6rem;\n  border-radius: 999px;\n  text-transform: capitalize;\n}\n\n.todo-priority-badge[data-priority=\"low\"] {\n  background-color: color-mix(in srgb, var(--color-priority-low) 20%, white);\n  color: var(--color-priority-low);\n}\n\n.todo-priority-badge[data-priority=\"medium\"] {\n  background-color: color-mix(in srgb, var(--color-priority-medium) 20%, white);\n  color: #a37b1f;\n}\n\n.todo-priority-badge[data-priority=\"high\"] {\n  background-color: color-mix(in srgb, var(--color-priority-high) 20%, white);\n  color: var(--color-priority-high);\n}\n\n.todo-delete-btn {\n  background: none;\n  border: none;\n  color: var(--color-priority-high);\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0.3rem;\n  border-radius: 4px;\n  opacity: 0;\n  transition: opacity 0.15s ease;\n}\n\n.task-card:hover .todo-delete-btn {\n  opacity: 1;\n}\n\n.todo-delete-btn:hover {\n  background-color: var(--color-bg-sidebar);\n}\n\n.task-edit-btn {\n  background: none;\n  border: none;\n  color: var(--color-accent);\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0.3rem;\n  border-radius: 4px;\n  opacity: 0;\n  transition: opacity 0.15s ease;\n}\n\n.task-card:hover .task-edit-btn {\n  opacity: 1;\n}\n\n.task-edit-btn:hover {\n  background-color: var(--color-bg-sidebar);\n  color: var(--color-accent-hover);\n}\n\n.task-btn {\n  position: fixed;\n  bottom: 2rem;\n  right: 2rem;\n  background-color: var(--color-accent);\n  color: white;\n  border: none;\n  width: 56px;\n  height: 56px;\n  border-radius: 50%;\n  font-size: 1.75rem;\n  line-height: 1;\n  cursor: pointer;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition:\n    background-color 0.15s ease,\n    transform 0.1s ease;\n}\n\n.task-btn:hover {\n  background-color: var(--color-accent-hover);\n  transform: translateY(-2px);\n}\n\n.task-btn:active {\n  transform: translateY(0);\n}\n\n.form-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 1.25rem;\n}\n\n.form-header p {\n  font-weight: 600;\n  color: var(--color-text-primary);\n}\n\n.close-btn {\n  background: none;\n  border: none;\n  font-size: 1.25rem;\n  color: var(--color-text-secondary);\n  cursor: pointer;\n  line-height: 1;\n}\n\n.close-btn:hover {\n  color: var(--color-text-primary);\n}\n\n.input-group {\n  margin-bottom: 1rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n}\n\n.input-group label {\n  font-size: 0.85rem;\n  color: var(--color-text-secondary);\n}\n\n.input-group input,\n.input-group textarea,\n.input-group select {\n  background-color: var(--color-surface);\n  border: 1px solid var(--color-border);\n  border-radius: 6px;\n  padding: 0.5rem 0.65rem;\n  font-size: 0.9rem;\n  color: var(--color-text-primary);\n  font-family: inherit;\n}\n\n.input-group input::placeholder,\n.input-group textarea::placeholder {\n  color: var(--color-text-placeholder);\n}\n\n.input-group input:focus,\n.input-group textarea:focus,\n.input-group select:focus {\n  outline: none;\n  border-color: var(--color-accent);\n}\n\n.task-submit,\n.project-submit {\n  width: 100%;\n  background-color: var(--color-accent);\n  color: white;\n  border: none;\n  padding: 0.6rem 1rem;\n  border-radius: 6px;\n  font-size: 0.9rem;\n  cursor: pointer;\n  margin-top: 0.5rem;\n}\n\n.task-submit:hover,\n.project-submit:hover {\n  background-color: var(--color-accent-hover);\n}\n`, \"\"]);\n// Exports\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);\n\n\n//# sourceURL=webpack://to-do-app/./src/styles.css?./node_modules/css-loader/dist/cjs.js\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/api.js"
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
(module) {

eval("{\n\n/*\n  MIT License http://www.opensource.org/licenses/mit-license.php\n  Author Tobias Koppers @sokra\n*/\nmodule.exports = function (cssWithMappingToString) {\n  var list = [];\n\n  // return the list of modules as css string\n  list.toString = function toString() {\n    return this.map(function (item) {\n      var content = \"\";\n      var needLayer = typeof item[5] !== \"undefined\";\n      if (item[4]) {\n        content += \"@supports (\".concat(item[4], \") {\");\n      }\n      if (item[2]) {\n        content += \"@media \".concat(item[2], \" {\");\n      }\n      if (needLayer) {\n        content += \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\");\n      }\n      content += cssWithMappingToString(item);\n      if (needLayer) {\n        content += \"}\";\n      }\n      if (item[2]) {\n        content += \"}\";\n      }\n      if (item[4]) {\n        content += \"}\";\n      }\n      return content;\n    }).join(\"\");\n  };\n\n  // import a list of modules into the list\n  list.i = function i(modules, media, dedupe, supports, layer) {\n    if (typeof modules === \"string\") {\n      modules = [[null, modules, undefined]];\n    }\n    var alreadyImportedModules = {};\n    if (dedupe) {\n      for (var k = 0; k < this.length; k++) {\n        var id = this[k][0];\n        if (id != null) {\n          alreadyImportedModules[id] = true;\n        }\n      }\n    }\n    for (var _k = 0; _k < modules.length; _k++) {\n      var item = [].concat(modules[_k]);\n      if (dedupe && alreadyImportedModules[item[0]]) {\n        continue;\n      }\n      if (typeof layer !== \"undefined\") {\n        if (typeof item[5] === \"undefined\") {\n          item[5] = layer;\n        } else {\n          item[1] = \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\").concat(item[1], \"}\");\n          item[5] = layer;\n        }\n      }\n      if (media) {\n        if (!item[2]) {\n          item[2] = media;\n        } else {\n          item[1] = \"@media \".concat(item[2], \" {\").concat(item[1], \"}\");\n          item[2] = media;\n        }\n      }\n      if (supports) {\n        if (!item[4]) {\n          item[4] = \"\".concat(supports);\n        } else {\n          item[1] = \"@supports (\".concat(item[4], \") {\").concat(item[1], \"}\");\n          item[4] = supports;\n        }\n      }\n      list.push(item);\n    }\n  };\n  return list;\n};\n\n//# sourceURL=webpack://to-do-app/./node_modules/css-loader/dist/runtime/api.js?\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/noSourceMaps.js"
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/noSourceMaps.js ***!
  \**************************************************************/
(module) {

eval("{\n\nmodule.exports = function (i) {\n  return i[1];\n};\n\n//# sourceURL=webpack://to-do-app/./node_modules/css-loader/dist/runtime/noSourceMaps.js?\n}");

/***/ },

/***/ "./src/styles.css"
/*!************************!*\
  !*** ./src/styles.css ***!
  \************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ \"./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleDomAPI.js */ \"./node_modules/style-loader/dist/runtime/styleDomAPI.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertBySelector.js */ \"./node_modules/style-loader/dist/runtime/insertBySelector.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ \"./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertStyleElement.js */ \"./node_modules/style-loader/dist/runtime/insertStyleElement.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleTagTransform.js */ \"./node_modules/style-loader/dist/runtime/styleTagTransform.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);\n/* harmony import */ var _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../node_modules/css-loader/dist/cjs.js!./styles.css */ \"./node_modules/css-loader/dist/cjs.js!./src/styles.css\");\n\n      \n      \n      \n      \n      \n      \n      \n      \n      \n\nvar options = {};\n\noptions.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());\noptions.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());\noptions.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, \"head\");\noptions.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());\noptions.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());\n\nvar update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"], options);\n\n\n\n\n       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"] && _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals ? _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals : undefined);\n\n\n//# sourceURL=webpack://to-do-app/./src/styles.css?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js"
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
(module) {

eval("{\n\nvar stylesInDOM = [];\nfunction getIndexByIdentifier(identifier) {\n  var result = -1;\n  for (var i = 0; i < stylesInDOM.length; i++) {\n    if (stylesInDOM[i].identifier === identifier) {\n      result = i;\n      break;\n    }\n  }\n  return result;\n}\nfunction modulesToDom(list, options) {\n  var idCountMap = {};\n  var identifiers = [];\n  for (var i = 0; i < list.length; i++) {\n    var item = list[i];\n    var id = options.base ? item[0] + options.base : item[0];\n    var count = idCountMap[id] || 0;\n    var identifier = \"\".concat(id, \" \").concat(count);\n    idCountMap[id] = count + 1;\n    var indexByIdentifier = getIndexByIdentifier(identifier);\n    var obj = {\n      css: item[1],\n      media: item[2],\n      sourceMap: item[3],\n      supports: item[4],\n      layer: item[5]\n    };\n    if (indexByIdentifier !== -1) {\n      stylesInDOM[indexByIdentifier].references++;\n      stylesInDOM[indexByIdentifier].updater(obj);\n    } else {\n      var updater = addElementStyle(obj, options);\n      options.byIndex = i;\n      stylesInDOM.splice(i, 0, {\n        identifier: identifier,\n        updater: updater,\n        references: 1\n      });\n    }\n    identifiers.push(identifier);\n  }\n  return identifiers;\n}\nfunction addElementStyle(obj, options) {\n  var api = options.domAPI(options);\n  api.update(obj);\n  var updater = function updater(newObj) {\n    if (newObj) {\n      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {\n        return;\n      }\n      api.update(obj = newObj);\n    } else {\n      api.remove();\n    }\n  };\n  return updater;\n}\nmodule.exports = function (list, options) {\n  options = options || {};\n  list = list || [];\n  var lastIdentifiers = modulesToDom(list, options);\n  return function update(newList) {\n    newList = newList || [];\n    for (var i = 0; i < lastIdentifiers.length; i++) {\n      var identifier = lastIdentifiers[i];\n      var index = getIndexByIdentifier(identifier);\n      stylesInDOM[index].references--;\n    }\n    var newLastIdentifiers = modulesToDom(newList, options);\n    for (var _i = 0; _i < lastIdentifiers.length; _i++) {\n      var _identifier = lastIdentifiers[_i];\n      var _index = getIndexByIdentifier(_identifier);\n      if (stylesInDOM[_index].references === 0) {\n        stylesInDOM[_index].updater();\n        stylesInDOM.splice(_index, 1);\n      }\n    }\n    lastIdentifiers = newLastIdentifiers;\n  };\n};\n\n//# sourceURL=webpack://to-do-app/./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js"
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
(module) {

eval("{\n\nvar memo = {};\n\n/* istanbul ignore next  */\nfunction getTarget(target) {\n  if (typeof memo[target] === \"undefined\") {\n    var styleTarget = document.querySelector(target);\n\n    // Special case to return head of iframe instead of iframe itself\n    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {\n      try {\n        // This will throw an exception if access to iframe is blocked\n        // due to cross-origin restrictions\n        styleTarget = styleTarget.contentDocument.head;\n      } catch (e) {\n        // istanbul ignore next\n        styleTarget = null;\n      }\n    }\n    memo[target] = styleTarget;\n  }\n  return memo[target];\n}\n\n/* istanbul ignore next  */\nfunction insertBySelector(insert, style) {\n  var target = getTarget(insert);\n  if (!target) {\n    throw new Error(\"Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.\");\n  }\n  target.appendChild(style);\n}\nmodule.exports = insertBySelector;\n\n//# sourceURL=webpack://to-do-app/./node_modules/style-loader/dist/runtime/insertBySelector.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js"
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction insertStyleElement(options) {\n  var element = document.createElement(\"style\");\n  options.setAttributes(element, options.attributes);\n  options.insert(element, options.options);\n  return element;\n}\nmodule.exports = insertStyleElement;\n\n//# sourceURL=webpack://to-do-app/./node_modules/style-loader/dist/runtime/insertStyleElement.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js"
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{\n\n/* istanbul ignore next  */\nfunction setAttributesWithoutAttributes(styleElement) {\n  var nonce =  true ? __webpack_require__.nc : 0;\n  if (nonce) {\n    styleElement.setAttribute(\"nonce\", nonce);\n  }\n}\nmodule.exports = setAttributesWithoutAttributes;\n\n//# sourceURL=webpack://to-do-app/./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js"
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction apply(styleElement, options, obj) {\n  var css = \"\";\n  if (obj.supports) {\n    css += \"@supports (\".concat(obj.supports, \") {\");\n  }\n  if (obj.media) {\n    css += \"@media \".concat(obj.media, \" {\");\n  }\n  var needLayer = typeof obj.layer !== \"undefined\";\n  if (needLayer) {\n    css += \"@layer\".concat(obj.layer.length > 0 ? \" \".concat(obj.layer) : \"\", \" {\");\n  }\n  css += obj.css;\n  if (needLayer) {\n    css += \"}\";\n  }\n  if (obj.media) {\n    css += \"}\";\n  }\n  if (obj.supports) {\n    css += \"}\";\n  }\n  var sourceMap = obj.sourceMap;\n  if (sourceMap && typeof btoa !== \"undefined\") {\n    css += \"\\n/*# sourceMappingURL=data:application/json;base64,\".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), \" */\");\n  }\n\n  // For old IE\n  /* istanbul ignore if  */\n  options.styleTagTransform(css, styleElement, options.options);\n}\nfunction removeStyleElement(styleElement) {\n  // istanbul ignore if\n  if (styleElement.parentNode === null) {\n    return false;\n  }\n  styleElement.parentNode.removeChild(styleElement);\n}\n\n/* istanbul ignore next  */\nfunction domAPI(options) {\n  if (typeof document === \"undefined\") {\n    return {\n      update: function update() {},\n      remove: function remove() {}\n    };\n  }\n  var styleElement = options.insertStyleElement(options);\n  return {\n    update: function update(obj) {\n      apply(styleElement, options, obj);\n    },\n    remove: function remove() {\n      removeStyleElement(styleElement);\n    }\n  };\n}\nmodule.exports = domAPI;\n\n//# sourceURL=webpack://to-do-app/./node_modules/style-loader/dist/runtime/styleDomAPI.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js"
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction styleTagTransform(css, styleElement) {\n  if (styleElement.styleSheet) {\n    styleElement.styleSheet.cssText = css;\n  } else {\n    while (styleElement.firstChild) {\n      styleElement.removeChild(styleElement.firstChild);\n    }\n    styleElement.appendChild(document.createTextNode(css));\n  }\n}\nmodule.exports = styleTagTransform;\n\n//# sourceURL=webpack://to-do-app/./node_modules/style-loader/dist/runtime/styleTagTransform.js?\n}");

/***/ },

/***/ "./node_modules/lucide/dist/esm/createElement.mjs"
/*!********************************************************!*\
  !*** ./node_modules/lucide/dist/esm/createElement.mjs ***!
  \********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ createElement)\n/* harmony export */ });\n/* harmony import */ var _defaultAttributes_mjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./defaultAttributes.mjs */ \"./node_modules/lucide/dist/esm/defaultAttributes.mjs\");\n/**\n * @license lucide v1.26.0 - ISC\n *\n * This source code is licensed under the ISC license.\n * See the LICENSE file in the root directory of this source tree.\n */\n\n\n\nconst createSVGElement = ([tag, attrs, children]) => {\n  const element = document.createElementNS(\"http://www.w3.org/2000/svg\", tag);\n  Object.keys(attrs).forEach((name) => {\n    element.setAttribute(name, String(attrs[name]));\n  });\n  if (children?.length) {\n    children.forEach((child) => {\n      const childElement = createSVGElement(child);\n      element.appendChild(childElement);\n    });\n  }\n  return element;\n};\nconst createElement = (iconNode, customAttrs = {}) => {\n  const tag = \"svg\";\n  const attrs = {\n    ..._defaultAttributes_mjs__WEBPACK_IMPORTED_MODULE_0__[\"default\"],\n    ...customAttrs\n  };\n  return createSVGElement([tag, attrs, iconNode]);\n};\n\n\n//# sourceMappingURL=createElement.mjs.map\n\n\n//# sourceURL=webpack://to-do-app/./node_modules/lucide/dist/esm/createElement.mjs?\n}");

/***/ },

/***/ "./node_modules/lucide/dist/esm/defaultAttributes.mjs"
/*!************************************************************!*\
  !*** ./node_modules/lucide/dist/esm/defaultAttributes.mjs ***!
  \************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ defaultAttributes)\n/* harmony export */ });\n/**\n * @license lucide v1.26.0 - ISC\n *\n * This source code is licensed under the ISC license.\n * See the LICENSE file in the root directory of this source tree.\n */\n\nconst defaultAttributes = {\n  xmlns: \"http://www.w3.org/2000/svg\",\n  width: 24,\n  height: 24,\n  viewBox: \"0 0 24 24\",\n  fill: \"none\",\n  stroke: \"currentColor\",\n  \"stroke-width\": 2,\n  \"stroke-linecap\": \"round\",\n  \"stroke-linejoin\": \"round\"\n};\n\n\n//# sourceMappingURL=defaultAttributes.mjs.map\n\n\n//# sourceURL=webpack://to-do-app/./node_modules/lucide/dist/esm/defaultAttributes.mjs?\n}");

/***/ },

/***/ "./node_modules/lucide/dist/esm/icons/menu.mjs"
/*!*****************************************************!*\
  !*** ./node_modules/lucide/dist/esm/icons/menu.mjs ***!
  \*****************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ Menu)\n/* harmony export */ });\n/**\n * @license lucide v1.26.0 - ISC\n *\n * This source code is licensed under the ISC license.\n * See the LICENSE file in the root directory of this source tree.\n */\n\nconst Menu = [\n  [\"path\", { d: \"M4 5h16\" }],\n  [\"path\", { d: \"M4 12h16\" }],\n  [\"path\", { d: \"M4 19h16\" }]\n];\n\n\n//# sourceMappingURL=menu.mjs.map\n\n\n//# sourceURL=webpack://to-do-app/./node_modules/lucide/dist/esm/icons/menu.mjs?\n}");

/***/ },

/***/ "./node_modules/lucide/dist/esm/icons/pencil.mjs"
/*!*******************************************************!*\
  !*** ./node_modules/lucide/dist/esm/icons/pencil.mjs ***!
  \*******************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ Pencil)\n/* harmony export */ });\n/**\n * @license lucide v1.26.0 - ISC\n *\n * This source code is licensed under the ISC license.\n * See the LICENSE file in the root directory of this source tree.\n */\n\nconst Pencil = [\n  [\n    \"path\",\n    {\n      d: \"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\"\n    }\n  ],\n  [\"path\", { d: \"m15 5 4 4\" }]\n];\n\n\n//# sourceMappingURL=pencil.mjs.map\n\n\n//# sourceURL=webpack://to-do-app/./node_modules/lucide/dist/esm/icons/pencil.mjs?\n}");

/***/ },

/***/ "./node_modules/lucide/dist/esm/icons/plus.mjs"
/*!*****************************************************!*\
  !*** ./node_modules/lucide/dist/esm/icons/plus.mjs ***!
  \*****************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ Plus)\n/* harmony export */ });\n/**\n * @license lucide v1.26.0 - ISC\n *\n * This source code is licensed under the ISC license.\n * See the LICENSE file in the root directory of this source tree.\n */\n\nconst Plus = [\n  [\"path\", { d: \"M5 12h14\" }],\n  [\"path\", { d: \"M12 5v14\" }]\n];\n\n\n//# sourceMappingURL=plus.mjs.map\n\n\n//# sourceURL=webpack://to-do-app/./node_modules/lucide/dist/esm/icons/plus.mjs?\n}");

/***/ },

/***/ "./node_modules/lucide/dist/esm/icons/trash-2.mjs"
/*!********************************************************!*\
  !*** ./node_modules/lucide/dist/esm/icons/trash-2.mjs ***!
  \********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ Trash2)\n/* harmony export */ });\n/**\n * @license lucide v1.26.0 - ISC\n *\n * This source code is licensed under the ISC license.\n * See the LICENSE file in the root directory of this source tree.\n */\n\nconst Trash2 = [\n  [\"path\", { d: \"M10 11v6\" }],\n  [\"path\", { d: \"M14 11v6\" }],\n  [\"path\", { d: \"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\" }],\n  [\"path\", { d: \"M3 6h18\" }],\n  [\"path\", { d: \"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\" }]\n];\n\n\n//# sourceMappingURL=trash-2.mjs.map\n\n\n//# sourceURL=webpack://to-do-app/./node_modules/lucide/dist/esm/icons/trash-2.mjs?\n}");

/***/ },

/***/ "./src/dom/domController.js"
/*!**********************************!*\
  !*** ./src/dom/domController.js ***!
  \**********************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   initApp: () => (/* binding */ initApp),\n/* harmony export */   initIcons: () => (/* binding */ initIcons)\n/* harmony export */ });\n/* harmony import */ var lucide__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide */ \"./node_modules/lucide/dist/esm/createElement.mjs\");\n/* harmony import */ var lucide__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide */ \"./node_modules/lucide/dist/esm/icons/menu.mjs\");\n/* harmony import */ var lucide__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide */ \"./node_modules/lucide/dist/esm/icons/plus.mjs\");\n/* harmony import */ var _projectManager_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../projectManager.js */ \"./src/projectManager.js\");\n/* harmony import */ var _projectView_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./projectView.js */ \"./src/dom/projectView.js\");\n/* harmony import */ var _todoView_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./todoView.js */ \"./src/dom/todoView.js\");\n\n\n\n\n\nfunction initIcons() {\n  const menuIcon = (0,lucide__WEBPACK_IMPORTED_MODULE_0__[\"default\"])(lucide__WEBPACK_IMPORTED_MODULE_1__[\"default\"], {\n    size: 20,\n    strokeWidth: 1.5,\n    color: \"currentColor\",\n  });\n  document.querySelector(\".sidebar-btn\").appendChild(menuIcon);\n\n  const plusIcon = (0,lucide__WEBPACK_IMPORTED_MODULE_0__[\"default\"])(lucide__WEBPACK_IMPORTED_MODULE_2__[\"default\"], {\n    size: 24,\n    strokeWidth: 2,\n    color: \"currentColor\",\n  });\n  document.querySelector(\".task-btn\").appendChild(plusIcon);\n}\n\n// button functioning\n\nfunction initApp() {\n  ;(0,_projectView_js__WEBPACK_IMPORTED_MODULE_4__[\"default\"])(_projectManager_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"].getProjects, _projectManager_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"].getActiveId);\n\n  if (_projectManager_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"].getActiveProject) {\n    (0,_todoView_js__WEBPACK_IMPORTED_MODULE_5__[\"default\"])(_projectManager_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"].getActiveProject.getToDos);\n  } else {\n    (0,_todoView_js__WEBPACK_IMPORTED_MODULE_5__[\"default\"])([]);\n  }\n\n  // projectConatiner eventlisteners\n\n  let editingProjectId = null;\n\n  document\n    .querySelector(\".projects-container\")\n    .addEventListener(\"click\", (e) => {\n      if (e.target.closest(\".project-delete-btn\")) {\n        const li = e.target.closest(\".project-list\");\n        const id = li.dataset.id;\n        let activeId = _projectManager_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"].getActiveId;\n\n        if (id === activeId) {\n          _projectManager_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"].deleteProject(id);\n\n          if (_projectManager_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"].getProjects.length === 0) {\n            (0,_projectView_js__WEBPACK_IMPORTED_MODULE_4__[\"default\"])(_projectManager_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"].getProjects, activeId);\n            (0,_todoView_js__WEBPACK_IMPORTED_MODULE_5__[\"default\"])([]);\n            return;\n          }\n\n          _projectManager_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"].activeProject(_projectManager_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"].getProjects[0].id);\n          activeId = _projectManager_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"].getActiveId;\n\n          (0,_projectView_js__WEBPACK_IMPORTED_MODULE_4__[\"default\"])(_projectManager_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"].getProjects, activeId);\n          (0,_todoView_js__WEBPACK_IMPORTED_MODULE_5__[\"default\"])(_projectManager_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"].getActiveProject.getToDos);\n\n          return;\n        }\n\n        _projectManager_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"].deleteProject(id);\n        (0,_projectView_js__WEBPACK_IMPORTED_MODULE_4__[\"default\"])(_projectManager_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"].getProjects, activeId);\n      } else if (e.target.closest(\".project-edit-btn\")) {\n        const li = e.target.closest(\".project-list\");\n        const projectId = li.dataset.id;\n        const project = _projectManager_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"].findProject(projectId);\n\n        editingProjectId = projectId;\n\n        document.querySelector(\"#project-title\").value = project.name;\n        document.querySelector(\".project-dialog\").showModal();\n      } else if (e.target.closest(\".project-list\")) {\n        const li = e.target.closest(\".project-list\");\n        const id = li.dataset.id;\n\n        _projectManager_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"].activeProject(id);\n\n        const activeId = _projectManager_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"].getActiveId;\n\n        (0,_projectView_js__WEBPACK_IMPORTED_MODULE_4__[\"default\"])(_projectManager_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"].getProjects, activeId);\n        (0,_todoView_js__WEBPACK_IMPORTED_MODULE_5__[\"default\"])(_projectManager_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"].getActiveProject.getToDos);\n      }\n    });\n\n  document.querySelector(\".project-btn\").addEventListener(\"click\", () => {\n    document.querySelector(\".project-dialog\").showModal();\n  });\n\n  // project form submit event listener\n\n  document\n    .querySelector(\".new-project-form\")\n    .addEventListener(\"submit\", (e) => {\n      e.preventDefault();\n      const projectData = new FormData(\n        document.querySelector(\".new-project-form\"),\n      );\n\n      if (editingProjectId !== null) {\n        _projectManager_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"].updateProject(\n          editingProjectId,\n          projectData.get(\"project-title\"),\n        );\n\n        editingProjectId = null;\n      } else {\n        const project = _projectManager_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"].createProject(\n          projectData.get(\"project-title\"),\n        );\n        _projectManager_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"].activeProject(project.id);\n      }\n\n      ;(0,_projectView_js__WEBPACK_IMPORTED_MODULE_4__[\"default\"])(_projectManager_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"].getProjects, _projectManager_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"].getActiveId);\n      (0,_todoView_js__WEBPACK_IMPORTED_MODULE_5__[\"default\"])(_projectManager_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"].getActiveProject.getToDos);\n\n      document.querySelector(\".new-project-form\").reset();\n      document.querySelector(\".project-dialog\").close();\n    });\n\n  //task submit button eventlistner\n\n  let editingTaskId = null;\n\n  document.querySelector(\".task-form\").addEventListener(\"submit\", (e) => {\n    e.preventDefault();\n\n    const taskData = new FormData(document.querySelector(\".task-form\"));\n\n    const title = taskData.get(\"task-title\");\n    const description = taskData.get(\"task-description\");\n    const dueDate = taskData.get(\"due-date\");\n    const priority = taskData.get(\"priority\");\n    const projectId = _projectManager_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"].getActiveId;\n\n    if (editingTaskId !== null) {\n      _projectManager_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"].updateToDoInProject(\n        projectId,\n        editingTaskId,\n        title,\n        description,\n        dueDate,\n        priority,\n      );\n\n      editingTaskId = null;\n    } else {\n      _projectManager_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"].addToDoToProject(\n        _projectManager_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"].getActiveId,\n        title,\n        description,\n        dueDate,\n        priority,\n      );\n    }\n\n    ;(0,_todoView_js__WEBPACK_IMPORTED_MODULE_5__[\"default\"])(_projectManager_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"].getActiveProject.getToDos);\n\n    document.querySelector(\".task-form\").reset();\n    document.querySelector(\".form-container\").close();\n  });\n\n  //close buttons eventlisteners\n\n  document.querySelectorAll(\".close-btn\").forEach((btn) => {\n    btn.addEventListener(\"click\", () => {\n      const dialog = btn.closest(\"dialog\");\n      const form = dialog.querySelector(\"form\");\n      if (form) form.reset();\n      dialog.close();\n      editingTaskId = null;\n      editingProjectId = null;\n    });\n  });\n\n  // task card buttons eventlistener\n\n  document.querySelector(\".tasks-body\").addEventListener(\"click\", (e) => {\n    if (e.target.closest(\".task-edit-btn\")) {\n      const taskId = e.target.closest(\".task-card\").dataset.id;\n      const todo = _projectManager_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"].getActiveProject.getToDo(taskId);\n      editingTaskId = todo.id;\n      openEditDialog(todo);\n    } else if (e.target.closest(\".todo-delete-btn\")) {\n      const taskId = e.target.closest(\".task-card\").dataset.id;\n      const projectId = _projectManager_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"].getActiveId;\n      const tasks = _projectManager_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"].deleteToDoFromProject(projectId, taskId);\n      (0,_todoView_js__WEBPACK_IMPORTED_MODULE_5__[\"default\"])(tasks);\n    }\n  });\n\n  // checkbox eventlistner\n\n  document.querySelector(\".tasks-body\").addEventListener(\"change\", (e) => {\n    if (!e.target.closest(\".todo-checkbox\")) return;\n\n    const taskId = e.target.closest(\".task-card\").dataset.id;\n    const projectId = _projectManager_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"].getActiveId;\n\n    _projectManager_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"].toggleStatusOfTodoInProject(projectId, taskId);\n  });\n\n  // add new task btn event listener;\n\n  document.querySelector(\".task-btn\").addEventListener(\"click\", () => {\n    document.querySelector(\".form-container\").showModal();\n  });\n\n  //sidebar button eventlistner\n\n  document.querySelector(\".sidebar-btn\").addEventListener(\"click\", () => {\n    document.body.classList.toggle(\"sidebar-collapsed\");\n  });\n}\n\nfunction openEditDialog(todo) {\n  document.querySelector(\"#task-title\").value = todo.title;\n  document.querySelector(\"#task-description\").value = todo.description;\n  document.querySelector(\"#due-date\").value = todo.dueDate;\n  document.querySelector(\"#priority\").value = todo.priority;\n\n  document.querySelector(\".form-container\").showModal();\n}\n\n\n//# sourceURL=webpack://to-do-app/./src/dom/domController.js?\n}");

/***/ },

/***/ "./src/dom/projectView.js"
/*!********************************!*\
  !*** ./src/dom/projectView.js ***!
  \********************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ renderProject)\n/* harmony export */ });\n/* harmony import */ var lucide__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide */ \"./node_modules/lucide/dist/esm/createElement.mjs\");\n/* harmony import */ var lucide__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide */ \"./node_modules/lucide/dist/esm/icons/pencil.mjs\");\n/* harmony import */ var lucide__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide */ \"./node_modules/lucide/dist/esm/icons/trash-2.mjs\");\n\n\nfunction renderProject(projects, activeId) {\n  const projectsContainer = document.querySelector(\".projects-container\");\n  projectsContainer.innerHTML = \"\";\n\n  if (projects.length === 0) return;\n\n  projects.forEach((project) => {\n    const li = document.createElement(\"li\");\n    li.classList.add(\"project-list\");\n    li.textContent = project.name;\n    li.dataset.id = project.id;\n\n    if (project.id === activeId) li.classList.add(\"active\");\n\n    const deleteBtn = document.createElement(\"button\");\n    const editBtn = document.createElement(\"button\");\n\n    deleteBtn.classList.add(\"project-delete-btn\");\n    deleteBtn.appendChild((0,lucide__WEBPACK_IMPORTED_MODULE_0__[\"default\"])(lucide__WEBPACK_IMPORTED_MODULE_2__[\"default\"], { size: 16 }));\n\n    editBtn.classList.add(\"project-edit-btn\");\n    editBtn.appendChild((0,lucide__WEBPACK_IMPORTED_MODULE_0__[\"default\"])(lucide__WEBPACK_IMPORTED_MODULE_1__[\"default\"], { size: 16 }));\n\n    const actions = document.createElement(\"div\");\n    actions.classList.add(\"project-actions\");\n    actions.append(editBtn, deleteBtn);\n\n    li.append(actions);\n\n    projectsContainer.appendChild(li);\n  });\n}\n\n\n//# sourceURL=webpack://to-do-app/./src/dom/projectView.js?\n}");

/***/ },

/***/ "./src/dom/todoView.js"
/*!*****************************!*\
  !*** ./src/dom/todoView.js ***!
  \*****************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ renderTasks)\n/* harmony export */ });\n/* harmony import */ var lucide__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lucide */ \"./node_modules/lucide/dist/esm/createElement.mjs\");\n/* harmony import */ var lucide__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lucide */ \"./node_modules/lucide/dist/esm/icons/pencil.mjs\");\n/* harmony import */ var lucide__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lucide */ \"./node_modules/lucide/dist/esm/icons/trash-2.mjs\");\n\n\nfunction renderTasks(Tasks) {\n  const taskBody = document.querySelector(\".tasks-body\");\n  taskBody.innerHTML = \"\";\n\n  Tasks.forEach((task) => {\n    const card = document.createElement(\"div\");\n    const header = document.createElement(\"div\");\n    const title = document.createElement(\"p\");\n    const checkbox = document.createElement(\"input\");\n    const description = document.createElement(\"p\");\n    const footer = document.createElement(\"div\");\n    const dueDate = document.createElement(\"p\");\n    const priorityBadge = document.createElement(\"span\");\n    const editBtn = document.createElement(\"button\")\n    const deleteBtn = document.createElement(\"button\");\n\n    card.classList.add(\"task-card\");\n    card.dataset.priority = task.priority;\n    card.dataset.id = task.id;\n\n    header.classList.add(\"task-header\");\n\n    title.classList.add(\"todo-tittle\");\n    title.textContent = task.title;\n\n    checkbox.classList.add(\"todo-checkbox\");\n    checkbox.type = \"checkbox\";\n    checkbox.checked = task.completed;\n\n    header.append(title, checkbox);\n\n    description.classList.add(\"todo-description\");\n    description.textContent = task.description;\n\n    footer.classList.add(\"task-footer\");\n\n    dueDate.classList.add(\"todo-due-date\");\n    dueDate.textContent = `📆 : ${task.dueDate}`;\n\n    priorityBadge.classList.add(\"todo-priority-badge\");\n    priorityBadge.dataset.priority = task.priority;\n    priorityBadge.textContent = task.priority;\n\n    editBtn.classList.add(\"task-edit-btn\");\n    editBtn.appendChild((0,lucide__WEBPACK_IMPORTED_MODULE_0__[\"default\"])(lucide__WEBPACK_IMPORTED_MODULE_1__[\"default\"], { size: 16 }));\n\n\n    deleteBtn.classList.add(\"todo-delete-btn\");\n    deleteBtn.appendChild((0,lucide__WEBPACK_IMPORTED_MODULE_0__[\"default\"])(lucide__WEBPACK_IMPORTED_MODULE_2__[\"default\"], { size: 16 }));\n\n    footer.append(dueDate, priorityBadge, editBtn, deleteBtn);\n\n    card.append(header, description, footer);\n\n    taskBody.append(card);\n  });\n}\n\n\n//# sourceURL=webpack://to-do-app/./src/dom/todoView.js?\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _styles_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./styles.css */ \"./src/styles.css\");\n/* harmony import */ var _projectManager_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./projectManager.js */ \"./src/projectManager.js\");\n/* harmony import */ var _storage_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./storage.js */ \"./src/storage.js\");\n/* harmony import */ var _dom_domController_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./dom/domController.js */ \"./src/dom/domController.js\");\n\n\n\n\n\nconst savedProjects = (0,_storage_js__WEBPACK_IMPORTED_MODULE_2__.loadState)();\n\nif(savedProjects !== null && savedProjects.length !== 0) {\n    _projectManager_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"].loadProjects(savedProjects);\n} else {\n    _projectManager_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"].initializeDefaults();\n}\n\n;(0,_dom_domController_js__WEBPACK_IMPORTED_MODULE_3__.initIcons)();\n(0,_dom_domController_js__WEBPACK_IMPORTED_MODULE_3__.initApp)();\n\n\n//# sourceURL=webpack://to-do-app/./src/index.js?\n}");

/***/ },

/***/ "./src/project.js"
/*!************************!*\
  !*** ./src/project.js ***!
  \************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ Project)\n/* harmony export */ });\n/* harmony import */ var _todo_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./todo.js */ \"./src/todo.js\");\n\n\nclass Project {\n  constructor(name) {\n    this.name = name;\n    this.id = crypto.randomUUID();\n    this.todos = [];\n  }\n\n  updateProject (name) {\n    this.name = name;\n  }\n\n  addToDo(toDo) {\n    this.todos.push(toDo);\n  }\n\n  deleteTodo(id) {\n    const index = this.todos.findIndex((p) => p.id === id);\n    this.todos.splice(index, 1);\n\n    return [...this.todos];\n  }\n\n  getToDo(id) {\n    return this.todos.find((t) => t.id === id);\n  }\n\n  get getToDos() {\n    return [...this.todos];\n  }\n\n  static fromJSON(data) {\n    const project = new Project(data.name);\n    project.id = data.id;\n    project.todos = data.todos.map((todoData) => _todo_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"].fromJSON(todoData));\n    return project;\n  }\n}\n\n\n//# sourceURL=webpack://to-do-app/./src/project.js?\n}");

/***/ },

/***/ "./src/projectManager.js"
/*!*******************************!*\
  !*** ./src/projectManager.js ***!
  \*******************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _project_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./project.js */ \"./src/project.js\");\n/* harmony import */ var _todo_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./todo.js */ \"./src/todo.js\");\n/* harmony import */ var _storage_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./storage.js */ \"./src/storage.js\");\n\n\n\n\nclass ProjectManager {\n  #projects = [];\n  #activeProjectId = null;\n\n  loadProjects(projects) {\n    this.#projects = projects;\n    if (projects.length > 0) {\n      this.#activeProjectId = projects[0].id;\n    }\n  }\n\n  createProject(name) {\n    const project = new _project_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"](name);\n    this.#projects.push(project);\n    (0,_storage_js__WEBPACK_IMPORTED_MODULE_2__.saveState)(this.#projects);\n    return project;\n  }\n\n  initializeDefaults() {\n    if (this.#projects.length > 0) return;\n\n    const project = this.createProject(\"Inbox\");\n    this.activeProject(project.id);\n\n    this.addToDoToProject(\n      project.id,\n      \"Welcome!\",\n      \"This is your first task. You can edit or delete it.\",\n      \"2026-07-25\",\n      \"medium\",\n    );\n  }\n\n  deleteProject(id) {\n    const index = this.#projects.findIndex((p) => p.id === id);\n    this.#projects.splice(index, 1);\n    (0,_storage_js__WEBPACK_IMPORTED_MODULE_2__.saveState)(this.#projects);\n  }\n\n  deleteToDoFromProject(projectId, todoId) {\n    const project = this.findProject(projectId);\n    const result = project.deleteTodo(todoId);\n    (0,_storage_js__WEBPACK_IMPORTED_MODULE_2__.saveState)(this.#projects);\n    return result;\n  }\n\n  activeProject(id) {\n    this.#activeProjectId = id;\n  }\n\n  findProject(id) {\n    return this.#projects.find((p) => p.id === id);\n  }\n\n  updateProject(projectId, name) {\n    const project = this.findProject(projectId);\n    project.updateProject(name);\n    (0,_storage_js__WEBPACK_IMPORTED_MODULE_2__.saveState)(this.#projects);\n  }\n\n  addToDoToProject(projectId, title, description, dueDate, priority) {\n    const project = this.findProject(projectId);\n    const todo = new _todo_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"](title, description, dueDate, priority);\n    project.addToDo(todo);\n    (0,_storage_js__WEBPACK_IMPORTED_MODULE_2__.saveState)(this.#projects);\n  }\n\n  updateToDoInProject(\n    projectId,\n    taskId,\n    title,\n    description,\n    dueDate,\n    priority,\n  ) {\n    const project = this.findProject(projectId);\n    const todo = project.getToDo(taskId);\n    todo.update(title, description, dueDate, priority);\n    (0,_storage_js__WEBPACK_IMPORTED_MODULE_2__.saveState)(this.#projects);\n  }\n\n  toggleStatusOfTodoInProject(projectId, taskId) {\n    const project = this.findProject(projectId);\n    const todo = project.getToDo(taskId);\n    todo.toggleStatus();\n    (0,_storage_js__WEBPACK_IMPORTED_MODULE_2__.saveState)(this.#projects);\n  }\n\n  get getProjects() {\n    return [...this.#projects];\n  }\n\n  get getActiveId() {\n    return this.#activeProjectId;\n  }\n\n  get getActiveProject() {\n    return this.#projects.find((p) => p.id == this.#activeProjectId);\n  }\n}\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (new ProjectManager());\n\n\n//# sourceURL=webpack://to-do-app/./src/projectManager.js?\n}");

/***/ },

/***/ "./src/storage.js"
/*!************************!*\
  !*** ./src/storage.js ***!
  \************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   loadState: () => (/* binding */ loadState),\n/* harmony export */   saveState: () => (/* binding */ saveState)\n/* harmony export */ });\n/* harmony import */ var _project_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./project.js */ \"./src/project.js\");\n\n\nconst STORAGE_KEY = \"todoAppData\";\n\nfunction saveState(projects) {\n  try {\n    const jsonString = JSON.stringify(projects);\n    localStorage.setItem(STORAGE_KEY, jsonString);\n  } catch (error) {\n    console.error(\"Failed to save to localStorage:\", error);\n  }\n}\n\nfunction loadState() {\n    try {\n        const jsonString = localStorage.getItem(STORAGE_KEY);\n\n        if (jsonString === null) {\n            return null;\n        }\n\n        const plainProjects = JSON.parse(jsonString);\n        const rehydratedProjects = plainProjects.map((projectData) => _project_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"].fromJSON(projectData));\n\n        return rehydratedProjects;\n    } catch (error) {\n        console.error(\"Failed to load form localStorage:\", error);\n        return null;\n    }\n}\n\n//# sourceURL=webpack://to-do-app/./src/storage.js?\n}");

/***/ },

/***/ "./src/todo.js"
/*!*********************!*\
  !*** ./src/todo.js ***!
  \*********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ ToDo)\n/* harmony export */ });\nclass ToDo {\n  constructor(title, description, dueDate, priority) {\n    this.title = title;\n    this.description = description;\n    this.dueDate = dueDate;\n    this.priority = priority;\n    this.id = crypto.randomUUID();\n    this.completed = false;\n  }\n\n  update(title, description, dueDate, priority) {\n    this.title = title;\n    this.description = description;\n    this.dueDate = dueDate;\n    this.priority = priority;\n  }\n\n  toggleStatus() {\n    this.completed = !this.completed;\n  }\n\n  static fromJSON(data) {\n    const todo = new ToDo(data.title, data.description, data.dueDate, data.priority);\n    todo.id = data.id;\n    todo.completed = data.completed;\n    return todo;\n  }\n}\n\n\n//# sourceURL=webpack://to-do-app/./src/todo.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			const getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter/value functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			if(Array.isArray(definition)) {
/******/ 				var i = 0;
/******/ 				while(i < definition.length) {
/******/ 					var key = definition[i++];
/******/ 					var binding = definition[i++];
/******/ 					if(!__webpack_require__.o(exports, key)) {
/******/ 						if(binding === 0) {
/******/ 							Object.defineProperty(exports, key, { enumerable: true, value: definition[i++] });
/******/ 						} else {
/******/ 							Object.defineProperty(exports, key, { enumerable: true, get: binding });
/******/ 						}
/******/ 					} else if(binding === 0) { i++; }
/******/ 				}
/******/ 			} else {
/******/ 				for(var key in definition) {
/******/ 					if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 						Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 					}
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	(() => {
/******/ 		__webpack_require__.nc = undefined;
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	let __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;