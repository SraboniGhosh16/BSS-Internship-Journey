// Exporting this file
export class DOMHelper {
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

// Exporting Functions
export function clearEventListeners(element) {
    const clonedElement = element.cloneNode(true);
    element.replaceWith(clonedElement);
    return clonedElement;
}

export function moveElement(elementId, newDestinationSelector) {
    const element = document.getElementById(elementId);
    const destinationElement = document.querySelector(newDestinationSelector);

    destinationElement.append(element);

    // scroll to the added element, with smooth effect
    element.scrollIntoView({behavior: 'smooth'});
}