import { projects } from "./data_projects.js";


export function initProjects() {
    let projects_html = ``;

    projects.forEach(projet => {

        const tagsHTML = projet.tags
            .map(tag => `
        <span class="${tag.toLowerCase().replace(".", "").replace(" ", "-")}">
            ${tag}
        </span>
    `)
            .join("");

        projects_html += `
<div class="project-card">
                        <img src="${projet.image}" alt="Image du projet">
                        <div class="project-content">
                            <h3>${projet.title}</h3>

                            <p>
                                ${projet.description}
                            </p>

                            <div class="tags">
                                ${tagsHTML}
                            </div>
                            <div class="project-links">
                                <a class="project-before-link" href="${projet.link_before}"
                                    title="Voir le projet avant la refonte" target="_blank">Voir le projet avant la
                                    refonte</a>
                                <div class="separateur"></div>
                                <a class="project-link" href="${projet.link_after}"
                                    title="Voir le projet après la refonte" target="_blank">Voir le résultat final</a>
                            </div>
                        </div>
                    </div>
`;
    });
    document.querySelector(".projects-grid").innerHTML = projects_html;
    
    document.querySelectorAll(".project-link")[1].textContent = "Voir le code sur GitHub";
};