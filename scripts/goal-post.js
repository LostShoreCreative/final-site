document.addEventListener("DOMContentLoaded", readListJSON);

let repoData = {};

function readListJSON()
{
    const PROJECT_BAR = document.getElementById("goalpost-nav");

    fetch("./scripts/data/goal-post.json")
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

                link.href = `./goal-post.html?selected_project=${element[1]}`;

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
    else
    {
        loadProject(selectedProject);
    }
}

function loadProject(project_key)
{
    const project = repoData.projects[project_key];

    document.getElementById("title").textContent = project[0];
    document.getElementById("explanation").textContent = project[1];

    const required_element = document.getElementById("required-projects");

    const projects = project[2];
    
    projects.forEach(element => {
        const container = document.createElement("div");
        container.classList.add("project-card")

        const link = document.createElement("a");
        link.classList.add("link");
        link.href = element[0];

        const img = document.createElement("img");
        img.classList.add("img-link")
        img.src = element[1][0];
        img.alt = element[1][1];
        link.appendChild(img);

        const title = document.createElement("h3");
        title.classList.add("project-titles")
        title.textContent = element[2];

        const para = document.createElement("p");
        para.classList.add("project-paras");
        para.textContent = element[3];

        container.appendChild(link);
        container.appendChild(title);
        container.appendChild(para);
        required_element.append(container);
    })

    const timeline = document.getElementById("roadmap-list");
    const timeline_elements = project[3];
    timeline_elements.forEach( element => {
        const list_element = document.createElement("li");
        list_element.textContent = element;

        timeline.appendChild(list_element);
    })
}