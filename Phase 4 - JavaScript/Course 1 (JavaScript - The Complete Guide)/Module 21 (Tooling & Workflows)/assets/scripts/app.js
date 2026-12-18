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

/***/ "./src/App/Component.js"
/*!******************************!*\
  !*** ./src/App/Component.js ***!
  \******************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__),\n/* harmony export */   doSomething: () => (/* binding */ doSomething)\n/* harmony export */ });\n// Modular JS\r\n// Exporting this file\r\nfunction doSomething() {};\r\n\r\n\r\n// Exporting this Function as Default Export Target\r\n// export class Component {\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = { default: (class {\r\n    constructor(hostElementId, insertBefore = false) {\r\n        if (hostElementId) {\r\n            this.hostElementId = document.getElementById(hostElementId);\r\n        } else {\r\n            this.hostElementId = document.body;\r\n        }\r\n        this.insertBefore = insertBefore;\r\n    }\r\n\r\n    detach() {\r\n        if (this.element) {\r\n            this.element.remove();\r\n        }\r\n    }\r\n\r\n    attach() {\r\n        this.hostElementId.insertAdjacentElement(\r\n            this.insertBefore ? 'afterbegin' : 'beforeend',\r\n            this.element\r\n        );\r\n    }\r\n}) }.default;\n\n//# sourceURL=webpack://module-21/./src/App/Component.js?\n}");

/***/ },

/***/ "./src/App/ProjectItem.js"
/*!********************************!*\
  !*** ./src/App/ProjectItem.js ***!
  \********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   ProjectItem: () => (/* binding */ ProjectItem)\n/* harmony export */ });\n/* harmony import */ var _Utility_DOMHelper__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Utility/DOMHelper */ \"./src/Utility/DOMHelper.js\");\n/* harmony import */ var _Tooltip__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Tooltip */ \"./src/App/Tooltip.js\");\n// Importing JS File\r\n\r\n\r\n\r\n\r\n// Exporting this file\r\nclass ProjectItem {\r\n    hasActiveTooltip = false;\r\n\r\n    constructor(id, updateProjectListsFunction, type) {\r\n        this.id = id;\r\n        this.updateProjectListsHandler = updateProjectListsFunction;\r\n        this.connectMoreInfoButton();\r\n        this.connectSwitchButton(type);\r\n        this.connectDrag();\r\n    }\r\n\r\n    showMoreInfoHandler() {\r\n        if (this.hasActiveTooltip) {\r\n            return;\r\n        }\r\n\r\n        const projectElement = document.getElementById(this.id);\r\n\r\n        console.log(projectElement.dataset); // all data-attributes that are attached to the DOM element are inside this dataset\r\n        \r\n        // Read Data:\r\n        const tooltipText = projectElement.dataset.extraInfo; // extraInfo is the attribute name that is given by us\r\n\r\n        // forward tooltipText as the second argument to the Tooltip for the constructor (to get the full text)\r\n        // forward this.id as the third argument to the Tooltip for the constructor (to get the position)\r\n        const tooltip = new _Tooltip__WEBPACK_IMPORTED_MODULE_1__.Tooltip(() => {\r\n            this.hasActiveTooltip = false;\r\n        }, tooltipText, this.id);\r\n        tooltip.attach();\r\n        this.hasActiveTooltip = true;\r\n    }\r\n\r\n    // Drag Item\r\n    connectDrag() {\r\n      const item = document.getElementById(this.id);\r\n      // DRAG-DROP START\r\n      item.addEventListener('dragstart', event => {\r\n        // configure drag event\r\n        event.dataTransfer.setData('text/plain', this.id);    // Set the drag's format and data\r\n        event.dataTransfer.effectAllowed = 'move';    // move:item may be moved to a new location. other values could be: none/copy/all\r\n      });\r\n\r\n      // DRAG-DROP END\r\n      item.addEventListener('dragend', event => {\r\n        console.log(\"Dropped!\", event);\r\n      });\r\n    }\r\n\r\n    connectMoreInfoButton() {\r\n        const projectItemElement = document.getElementById(this.id);\r\n        const moreInfoButton = projectItemElement.querySelector('button:first-of-type');\r\n\r\n        moreInfoButton.addEventListener('click', this.showMoreInfoHandler.bind(this));\r\n    }\r\n\r\n    connectSwitchButton(type) {\r\n        const projectItemElement = document.getElementById(this.id);\r\n        let switchButton = projectItemElement.querySelector('button:last-of-type');\r\n\r\n        switchButton = _Utility_DOMHelper__WEBPACK_IMPORTED_MODULE_0__.DOMHelper.clearEventListeners(switchButton);\r\n        switchButton.textContent = type === 'active' ? 'Finish' : 'Activate';\r\n\r\n        switchButton.addEventListener('click', this.updateProjectListsHandler.bind(null, this.id));\r\n    }\r\n\r\n    update(updateProjectListsFn, type) {\r\n        this.updateProjectListsHandler = updateProjectListsFn;\r\n        this.connectSwitchButton(type);\r\n    }\r\n}\n\n//# sourceURL=webpack://module-21/./src/App/ProjectItem.js?\n}");

/***/ },

/***/ "./src/App/ProjectList.js"
/*!********************************!*\
  !*** ./src/App/ProjectList.js ***!
  \********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   ProjectList: () => (/* binding */ ProjectList)\n/* harmony export */ });\n/* harmony import */ var _ProjectItem__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./ProjectItem */ \"./src/App/ProjectItem.js\");\n/* harmony import */ var _Utility_DOMHelper__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Utility/DOMHelper */ \"./src/Utility/DOMHelper.js\");\n// Importing JS File\r\n\r\n// import { DOMHelper } from \"../Utility/DOMHelper.js\";\r\n\r\n// Importing a Function/s from a JS File\r\n\r\n// import { moveElement, DOMHelper } from \"../Utility/DOMHelper.js\";\r\n\r\n// Import & Bundle Multiple Objects\r\n// import * as DOMH from \"../Utility/DOMHelper.js\";\r\n\r\n// Importing with a New Name\r\n// import { DOMHelper as DOMall } from \"../Utility/DOMHelper.js\";\r\n\r\n\r\n// Exporting this file\r\nclass ProjectList {\r\n    projects = [];\r\n\r\n    constructor(type) {\r\n        this.type = type;\r\n        const prjtItems = document.querySelectorAll(`#${type}-projects li`);   // selects active/finished projects, whichever is passed\r\n        // console.log(projectItems);\r\n        for (const prjtItem of prjtItems) {\r\n            this.projects.push(new _ProjectItem__WEBPACK_IMPORTED_MODULE_0__.ProjectItem(prjtItem.id, this.switchProject.bind(this), this.type));\r\n        }\r\n        console.log(this.projects);\r\n        this.connectDropable();\r\n    }\r\n\r\n    // Drop Item\r\n    connectDropable() {\r\n      const list = document.querySelector(`#${this.type}-projects ul`);\r\n\r\n      // Drag start point\r\n      list.addEventListener('dragenter', event => {\r\n        if (event.dataTransfer.types[0] === 'text/plain') {    // checks what is being (data type) dragged-dropped\r\n          event.preventDefault();\r\n          list.parentElement.classList.add('droppable');   // updating the UI when item is allowed to drop\r\n        }\r\n      });\r\n\r\n      // Drop start point (dragging to another area)\r\n      list.addEventListener('dragover', event => {\r\n        if (event.dataTransfer.types[0] === 'text/plain') {\r\n          event.preventDefault();\r\n        }\r\n      });\r\n\r\n      // Drag end point (dragging out of the initial area)\r\n      list.addEventListener('dragleave', event => {\r\n        if (event.relatedTarget.closest(`#${this.type}-projects ul`) !== list) {   //\r\n          list.parentElement.classList.remove('droppable');\r\n        }\r\n      });\r\n\r\n      // Drop end point\r\n      list.addEventListener('drop', event => {\r\n        const prjtId = event.dataTransfer.getData('text/plain');\r\n\r\n        // checks if it is being dropped to SAME AREA\r\n        if (this.projects.find (p => p.id === prjtId)) {\r\n          return;\r\n        }\r\n\r\n        // when it is successfully dragged to the OTHER AREA\r\n        // simply trigger the finish/activate button to add & remove the item\r\n        document.getElementById(prjtId).querySelector('button:last-of-type').click();\r\n\r\n        // also remove the droppable style\r\n        list.parentElement.classList.remove('droppable');\r\n      })\r\n    }\r\n\r\n    setSwitchHandlerFunction(switchHandlerFunction) {\r\n        this.switchHandler = switchHandlerFunction;\r\n    }\r\n\r\n    addProject(project) {\r\n        console.log(this);\r\n        this.projects.push(project);\r\n        // DOMHelper.moveElement(project.id, `#${this.type}-projects ul`);\r\n        // as we are exporting the function directly, we can use it like this:\r\n        (0,_Utility_DOMHelper__WEBPACK_IMPORTED_MODULE_1__.moveElement)(project.id, `#${this.type}-projects ul`);\r\n        project.update(this.switchProject.bind(this), this.type);\r\n    }\r\n\r\n    // callback function to remove an item\r\n    switchProject(projectId) {\r\n        this.switchHandler(this.projects.find(p => p.id === projectId));\r\n        this.projects = this.projects.filter(p => p.id !== projectId);   // keeps those items whose id does not match\r\n    }\r\n}\n\n//# sourceURL=webpack://module-21/./src/App/ProjectList.js?\n}");

/***/ },

/***/ "./src/App/Tooltip.js"
/*!****************************!*\
  !*** ./src/App/Tooltip.js ***!
  \****************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   Tooltip: () => (/* binding */ Tooltip)\n/* harmony export */ });\n/* harmony import */ var _Component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Component */ \"./src/App/Component.js\");\n// To import Default export, we do not use curly braces {}\r\n// Importing a Default Function from JS File\r\n\r\n\r\n// Along with Default Function we can Import the Named Functions from JS File\r\n// import Component, { doSomething } from './Component.js';\r\n\r\n\r\n// Exporting this File\r\nclass Tooltip extends _Component__WEBPACK_IMPORTED_MODULE_0__[\"default\"] {\r\n    constructor(closeNotifierFunction, text, hostElementId) {\r\n        super(hostElementId);\r\n        this.closeNotifier = closeNotifierFunction;\r\n        this.text = text;\r\n        this.render();\r\n    }\r\n\r\n    closeTooltip = () => {\r\n        this.detach();\r\n        this.closeNotifier();\r\n    }\r\n\r\n    render() {\r\n        console.log('The ToolTip...');\r\n        const tooltipElement = document.createElement('div');\r\n        tooltipElement.className = 'card';\r\n        // tooltipElement.textContent = this.text;\r\n\r\n        const tooltipTemplate = document.getElementById('tooltip');\r\n        const tooltipBody = document.importNode(tooltipTemplate.content, true);\r\n        tooltipBody.querySelector('p').textContent = this.text;\r\n        tooltipElement.append(tooltipBody);\r\n\r\n        // positioning the tooltip/extra-info\r\n        console.log(this.hostElementId.getBoundingClientRect());\r\n        const hostElPosLeft = this.hostElementId.offsetLeft;\r\n        const hostElPosTop = this.hostElementId.offsetTop;\r\n        const hostElHeight = this.hostElementId.clientHeight;\r\n        const parentElScroll = this.hostElementId.parentElement.scrollTop;  // to stay in the parent box\r\n\r\n        const x = hostElPosLeft + 20;\r\n        const y = hostElPosTop + hostElHeight - parentElScroll - 10;\r\n\r\n        tooltipElement.style.position = 'absolute';\r\n        tooltipElement.style.left = x + 'px';\r\n        tooltipElement.style.top = y + 'px';\r\n\r\n\r\n        tooltipElement.addEventListener('click', this.closeTooltip);\r\n\r\n        this.element = tooltipElement;\r\n    }\r\n}\n\n//# sourceURL=webpack://module-21/./src/App/Tooltip.js?\n}");

/***/ },

/***/ "./src/Utility/DOMHelper.js"
/*!**********************************!*\
  !*** ./src/Utility/DOMHelper.js ***!
  \**********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   DOMHelper: () => (/* binding */ DOMHelper),\n/* harmony export */   clearEventListeners: () => (/* binding */ clearEventListeners),\n/* harmony export */   moveElement: () => (/* binding */ moveElement)\n/* harmony export */ });\n// Exporting this file\r\nclass DOMHelper {\r\n    static clearEventListeners(element) {\r\n        const clonedElement = element.cloneNode(true);\r\n        element.replaceWith(clonedElement);\r\n        return clonedElement;\r\n    }\r\n\r\n    static moveElement(elementId, newDestinationSelector) {\r\n        const element = document.getElementById(elementId);\r\n        const destinationElement = document.querySelector(newDestinationSelector);\r\n\r\n        destinationElement.append(element);\r\n\r\n        // scroll to the added element, with smooth effect\r\n        element.scrollIntoView({behavior: 'smooth'});\r\n    }\r\n}\r\n\r\n// Exporting Functions\r\nfunction clearEventListeners(element) {\r\n    const clonedElement = element.cloneNode(true);\r\n    element.replaceWith(clonedElement);\r\n    return clonedElement;\r\n}\r\n\r\nfunction moveElement(elementId, newDestinationSelector) {\r\n    const element = document.getElementById(elementId);\r\n    const destinationElement = document.querySelector(newDestinationSelector);\r\n\r\n    destinationElement.append(element);\r\n\r\n    // scroll to the added element, with smooth effect\r\n    element.scrollIntoView({behavior: 'smooth'});\r\n}\n\n//# sourceURL=webpack://module-21/./src/Utility/DOMHelper.js?\n}");

/***/ },

/***/ "./src/app.js"
/*!********************!*\
  !*** ./src/app.js ***!
  \********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _App_ProjectList__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./App/ProjectList */ \"./src/App/ProjectList.js\");\n// Importing a JS File\n\n\n// globalThis.DEFAULT_VALUE = \"Max\";\n\nclass App {\n    static init() {\n        const activeProjectsList = new _App_ProjectList__WEBPACK_IMPORTED_MODULE_0__.ProjectList('active');\n        const finishedProjectsList = new _App_ProjectList__WEBPACK_IMPORTED_MODULE_0__.ProjectList('finished');\n        activeProjectsList.setSwitchHandlerFunction(finishedProjectsList.addProject.bind(finishedProjectsList));\n        finishedProjectsList.setSwitchHandlerFunction(activeProjectsList.addProject.bind(activeProjectsList));\n\n        // we can even set timer and run this after certain amount of time\n        // setTimeout(this.startAnalytics, 3000);\n\n        // setTimeout can be triggered after User Interaction\n        document.getElementById('start-analytics-btn').addEventListener('click', this.startAnalytics);\n    }\n\n    // adding Dynamic JS After User Interaction\n    static startAnalytics() {\n        const analyticsScript = document.createElement('script');    // creating the JS element\n        analyticsScript.src = 'assets/scripts/Utility/Analytics.js';    // adding the JS to the HTML\n        analyticsScript.defer = true;\n\n        document.head.append(analyticsScript);\n    }\n}\n\nApp.init();\n\n//# sourceURL=webpack://module-21/./src/app.js?\n}");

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
/******/ 			// no module.id needed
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
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ 	};
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	let __webpack_exports__ = __webpack_require__("./src/app.js");
/******/ 	
/******/ })()
;