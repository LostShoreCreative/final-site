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

                link.href = `./project-repo.html?selected_project=${element[1]}`;

                PROJECT_BAR.appendChild(link);
            });
            repoData = data;
            chooseActiveProject();
        })  
        .catch(error => console.error('Failed to fetch data:', error))
}