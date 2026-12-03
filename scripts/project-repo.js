//TODO: build and use as a template for the other pages
document.addEventListener("DOMContentLoaded", readListJSON);

let repoData = {};

function readListJSON()
{
    const PROJECT_BAR = document.getElementById("project-list");

    fetch("./scripts/data/projects.json")
        .then(response => {
            if( !response.ok )
            {
                throw new Error(`HTTP error! Status: ${response.status}`);            
            }
            return response.json();
        })
        .then(data => {
            const titles = data.projectList;
            titles.forEach(element => {
                const link = document.createElement("a");
                link.classList.add("project-link");

                const textNode = document.createTextNode(element[0]);
                link.appendChild(textNode);

                link.href = `./project-repo.html?selected_project=${element[1]}`;

                PROJECT_BAR.appendChild(link);
            });
            repoData = data;
            chooseActiveProject();
        })  
        .catch(error => console.error('Failed to fetch data:', error))
}

function chooseActiveProject()
{
    const params = new URLSearchParams(window.location.search);
    selectedProject = params.get("selected_project");
    if (!selectedProject) 
    {
        const FIRST_PROJECT = 0;
        const PROJECT_KEY = 1;
        loadProject(repoData.projectList[FIRST_PROJECT][PROJECT_KEY]);
    }
}


function loadProject(project)
{
    const PROJECT_DIV = document.getElementById("project");
    var curChild;
    console.log(PROJECT_DIV.children)
}