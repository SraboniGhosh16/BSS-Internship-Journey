class DOMHelper {
    static clearEventListeners(element) {
        const clonedElement = element.cloneNode(true);
        element.replaceWith(clonedElement);
        return clonedElement;
    }

    static moveElement(elementId, newDestinationSelector) {
        const element = document.getElementById(elementId);
        const destinationElement = document.querySelector(newDestinationSelector);

        destinationElement.append(element);

        // scroll to the added element, with smooth effect
        element.scrollIntoView({behavior: 'smooth'});
    }
}

class Component {
    constructor(hostElementId, insertBefore = false) {
        if (hostElementId) {
            this.hostElementId = document.getElementById(hostElementId);
        } else {
            this.hostElementId = document.body;
        }
        this.insertBefore = insertBefore;
    }

    detach() {
        if (this.element) {
            this.element.remove();
        }
    }

    attach() {
        this.hostElementId.insertAdjacentElement(
            this.insertBefore ? 'afterbegin' : 'beforeend',
            this.element
        );
    }
}

class Tooltip extends Component {
    constructor(closeNotifierFunction, text, hostElementId) {
        super(hostElementId);
        this.closeNotifier = closeNotifierFunction;
        this.text = text;
        this.render();
    }

    closeTooltip = () => {
        this.detach();
        this.closeNotifier();
    }

    render() {
        console.log('The ToolTip...');
        const tooltipElement = document.createElement('div');
        tooltipElement.className = 'card';
        // tooltipElement.textContent = this.text;

        const tooltipTemplate = document.getElementById('tooltip');
        const tooltipBody = document.importNode(tooltipTemplate.content, true);
        tooltipBody.querySelector('p').textContent = this.text;
        tooltipElement.append(tooltipBody);

        // positioning the tooltip/extra-info
        console.log(this.hostElementId.getBoundingClientRect());
        const hostElPosLeft = this.hostElementId.offsetLeft;
        const hostElPosTop = this.hostElementId.offsetTop;
        const hostElHeight = this.hostElementId.clientHeight;
        const parentElScroll = this.hostElementId.parentElement.scrollTop;  // to stay in the parent box

        const x = hostElPosLeft + 20;
        const y = hostElPosTop + hostElHeight - parentElScroll - 10;

        tooltipElement.style.position = 'absolute';
        tooltipElement.style.left = x + 'px';
        tooltipElement.style.top = y + 'px';


        tooltipElement.addEventListener('click', this.closeTooltip);

        this.element = tooltipElement;
    }
}

class ProjectItem {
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

class ProjectList {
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
        DOMHelper.moveElement(project.id, `#${this.type}-projects ul`);
        project.update(this.switchProject.bind(this), this.type);
    }

    // callback function to remove an item
    switchProject(projectId) {
        this.switchHandler(this.projects.find(p => p.id === projectId));
        this.projects = this.projects.filter(p => p.id !== projectId);   // keeps those items whose id does not match
    }
}

class App {
    static init() {
        const activeProjectsList = new ProjectList('active');
        const finishedProjectsList = new ProjectList('finished');
        activeProjectsList.setSwitchHandlerFunction(finishedProjectsList.addProject.bind(finishedProjectsList));
        finishedProjectsList.setSwitchHandlerFunction(activeProjectsList.addProject.bind(activeProjectsList));

        // we can even set timer and run this after certain amount of time
        // setTimeout(this.startAnalytics, 3000);

        // setTimeout can be triggered after User Interaction
        document.getElementById('start-analytics-btn').addEventListener('click', this.startAnalytics);
    }

    // adding Dynamic JS After User Interaction
    static startAnalytics() {
        const analyticsScript = document.createElement('script');    // creating the JS element
        analyticsScript.src = 'assets/scripts/analytics.js';    // adding the JS to the HTML
        analyticsScript.defer = true;

        document.head.append(analyticsScript);
    }
}

App.init();