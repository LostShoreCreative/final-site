//TODO: build and use as a template for the other pages
document.addEventListener("DOMContentLoaded", loadProjectList);

function loadInitialJSON()
{
    try
    {
        const response = await fetch("./scripts/data/project-key.json");
    }
}

function loadProjectList()
{
   const PROJECT_BAR = document.getElementById("project-list");

}