// Importing JS File
import { DOMHelper } from "../Utility/DOMHelper.js";
import { Tooltip } from "./Tooltip.js";

// Exporting this file
export class ProjectItem {
    hasActiveTooltip = false;

    constructor(id, updateProjectListsFunction, type) {
        this.id = id;
        this.updateProjectListsHandler = updateProjectListsFunction;
        this.connectMoreInfoButton();
        this.connectSwitchButton(type);
        this.connectDrag();
    }

    showMoreInfoHandler() {
        if (this.hasActiveTooltip) {
            return;
        }

        const projectElement = document.getElementById(this.id);

        console.log(projectElement.dataset); // all data-attributes that are attached to the DOM element are inside this dataset
        
        // Read Data:
        const tooltipText = projectElement.dataset.extraInfo; // extraInfo is the attribute name that is given by us

        // forward tooltipText as the second argument to the Tooltip for the constructor (to get the full text)
        // forward this.id as the third argument to the Tooltip for the constructor (to get the position)
        const tooltip = new Tooltip(() => {
            this.hasActiveTooltip = false;
        }, tooltipText, this.id);
        tooltip.attach();
        this.hasActiveTooltip = true;
    }

    // Drag Item
    connectDrag() {
      const item = document.getElementById(this.id);
      // DRAG-DROP START
      item.addEventListener('dragstart', event => {
        // configure drag event
        event.dataTransfer.setData('text/plain', this.id);    // Set the drag's format and data
        event.dataTransfer.effectAllowed = 'move';    // move:item may be moved to a new location. other values could be: none/copy/all
      });

      // DRAG-DROP END
      item.addEventListener('dragend', event => {
        console.log("Dropped!", event);
      });
    }

    connectMoreInfoButton() {
        const projectItemElement = document.getElementById(this.id);
        const moreInfoButton = projectItemElement.querySelector('button:first-of-type');

        moreInfoButton.addEventListener('click', this.showMoreInfoHandler.bind(this));
    }

    connectSwitchButton(type) {
        const projectItemElement = document.getElementById(this.id);
        let switchButton = projectItemElement.querySelector('button:last-of-type');

        switchButton = DOMHelper.clearEventListeners(switchButton);
        switchButton.textContent = type === 'active' ? 'Finish' : 'Activate';

        switchButton.addEventListener('click', this.updateProjectListsHandler.bind(null, this.id));
    }

    update(updateProjectListsFn, type) {
        this.updateProjectListsHandler = updateProjectListsFn;
        this.connectSwitchButton(type);
    }
}