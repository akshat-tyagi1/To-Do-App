import Project from "./project.js";

const STORAGE_KEY = "todoAppData";

export function saveState(projects) {
  try {
    const jsonString = JSON.stringify(projects);
    localStorage.setItem(STORAGE_KEY, jsonString);
  } catch (error) {
    console.error("Failed to save to localStorage:", error);
  }
}

export function loadState() {
    try {
        const jsonString = localStorage.getItem(STORAGE_KEY);

        if (jsonString === null) {
            return null;
        }

        const plainProjects = JSON.parse(jsonString);
        const rehydratedProjects = plainProjects.map((projectData) => Project.fromJSON(projectData));

        return rehydratedProjects;
    } catch (error) {
        console.error("Failed to load form localStorage:", error);
        return null;
    }
}