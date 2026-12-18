// Importing JS File
import { ProjectItem } from "./ProjectItem.js";
// import { DOMHelper } from "../Utility/DOMHelper.js";

// Importing a Function/s from a JS File
import { moveElement } from "../Utility/DOMHelper.js";
// import { moveElement, DOMHelper } from "../Utility/DOMHelper.js";

// Import & Bundle Multiple Objects
// import * as DOMH from "../Utility/DOMHelper.js";

// Importing with a New Name
// import { DOMHelper as DOMall } from "../Utility/DOMHelper.js";

// Exporting this file
export class ProjectList {
    projects = [];

    constructor(type) {
        this.type = type;
        const prjtItems = document.querySelectorAll(`#${type}-projects li`);   // selects active/finished projects, whichever is passed
        // console.log(projectItems);
        for (const prjtItem of prjtItems) {
            this.projects.push(new ProjectItem(prjtItem.id, this.switchProject.bind(this), this.type));
        }
        console.log(this.projects);
        this.connectDropable();
    }

    // Drop Item
    connectDropable() {
      const list = document.querySelector(`#${this.type}-projects ul`);

      // Drag start point
      list.addEventListener('dragenter', event => {
        if (event.dataTransfer.types[0] === 'text/plain') {    // checks what is being (data type) dragged-dropped
          event.preventDefault();
          list.parentElement.classList.add('droppable');   // updating the UI when item is allowed to drop
        }
      });

      // Drop start point (dragging to another area)
      list.addEventListener('dragover', event => {
        if (event.dataTransfer.types[0] === 'text/plain') {
          event.preventDefault();
        }
      });

      // Drag end point (dragging out of the initial area)
      list.addEventListener('dragleave', event => {
        if (event.relatedTarget.closest(`#${this.type}-projects ul`) !== list) {   //
          list.parentElement.classList.remove('droppable');
        }
      });

      // Drop end point
      list.addEventListener('drop', event => {
        const prjtId = event.dataTransfer.getData('text/plain');

        // checks if it is being dropped to SAME AREA
        if (this.projects.find (p => p.id === prjtId)) {
          return;
        }

        // when it is successfully dragged to the OTHER AREA
        // simply trigger the finish/activate button to add & remove the item
        document.getElementById(prjtId).querySelector('button:last-of-type').click();

        // also remove the droppable style
        list.parentElement.classList.remove('droppable');
      })
    }

    setSwitchHandlerFunction(switchHandlerFunction) {
        this.switchHandler = switchHandlerFunction;
    }

    addProject(project) {
        console.log(this);
        this.projects.push(project);
        // DOMHelper.moveElement(project.id, `#${this.type}-projects ul`);
        // as we are exporting the function directly, we can use it like this:
        moveElement(project.id, `#${this.type}-projects ul`);
        project.update(this.switchProject.bind(this), this.type);
    }

    // callback function to remove an item
    switchProject(projectId) {
        this.switchHandler(this.projects.find(p => p.id === projectId));
        this.projects = this.projects.filter(p => p.id !== projectId);   // keeps those items whose id does not match
    }
}