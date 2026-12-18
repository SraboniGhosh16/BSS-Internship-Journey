// Importing a JS File
import { ProjectList } from "./App/ProjectList";

// globalThis.DEFAULT_VALUE = "Max";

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
        analyticsScript.src = 'assets/scripts/Utility/Analytics.js';    // adding the JS to the HTML
        analyticsScript.defer = true;

        document.head.append(analyticsScript);
    }
}

App.init();