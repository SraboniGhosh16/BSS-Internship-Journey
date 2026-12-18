// To import Default export, we do not use curly braces {}
// Importing a Default Function from JS File
import Component from './Component.js';

// Along with Default Function we can Import the Named Functions from JS File
// import Component, { doSomething } from './Component.js';

// Exporting this File
export class Tooltip extends Component {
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