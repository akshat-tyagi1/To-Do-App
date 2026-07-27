import "./styles.css";
import projectManager from "./projectManager.js";
import { loadState } from "./storage.js";
import { initIcons, initApp } from "./dom/domController.js";

const savedProjects = loadState();

if(savedProjects !== null && savedProjects.length !== 0) {
    projectManager.loadProjects(savedProjects);
} else {
    projectManager.initializeDefaults();
}

initIcons();
initApp();
