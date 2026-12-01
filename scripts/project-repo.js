//TODO: build and use as a template for the other pages
document.addEventListener("DOMContentLoaded", loadProjectList);

var projectInfo;

function readListJSON()
{
    const PROJECT_BAR = document.getElementById("project-list");

    fetch("./scripts/data/project-key.json")
        .then(response => {
            if( !response.ok )
            {
                throw new Error(`HTTP error! Status: ${response.status}`);            
            }
            return response.json();
        })
        .then(data => {
            console.log(data);
            const titles = data.projectList;
            console.log(titles);
            titles.forEach(element => {
                const link = document.createElement("a");
                link.classList.add("project-link");

                const textNode = document.createTextNode(element[0]);
                link.appendChild(textNode);

                console.log(link);
                PROJECT_BAR.appendChild(link);
            });
        })  
        .catch(error => console.error('Failed to fetch data:', error))
}

function loadProjectList()
{
    readListJSON();

    console.log(projectInfo);
}