const menuToggle = document.getElementById("menuToggle");
const parent = document.querySelector(".parent");

if (menuToggle && parent) {
    menuToggle.addEventListener("click", function (event) {
        event.preventDefault();
        parent.classList.toggle("collapsed");
    });
}

/* The selected theme is saved in localStorage and reused on other pages. */
const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
    const savedTheme = localStorage.getItem("websiteTheme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        themeToggle.textContent = "Light mode";
    }

    themeToggle.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");

        const isDark = document.body.classList.contains("dark-mode");
        localStorage.setItem("websiteTheme", isDark ? "dark" : "light");
        themeToggle.textContent = isDark ? "Light mode" : "Dark mode";
    });
}

/* Updates the displayed time every second. */
const liveClock = document.getElementById("liveClock");

function updateClock() {
    if (liveClock) {
        const now = new Date();
        liveClock.textContent = now.toLocaleTimeString();
    }
}

updateClock();
if (liveClock) {
    setInterval(updateClock, 1000);
}

/* Hides chat rows that do not match the search text. */
const messageSearch = document.getElementById("messageSearch");

if (messageSearch) {
    messageSearch.addEventListener("input", function () {
        const searchText = messageSearch.value.toLowerCase();
        const chatRows = document.querySelectorAll(".chat-row");

        chatRows.forEach(function (row) {
            const conversation = row.textContent.toLowerCase();
            row.style.display = conversation.includes(searchText) ? "flex" : "none";
        });
    });
}

/* question shows or hides the answer directly below it. */
const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(function (question) {
    question.addEventListener("click", function () {
        const answer = question.nextElementSibling;
        answer.classList.toggle("faq-open");
    });
});

/* Character counter for the support message. */
const supportMessage = document.getElementById("message");
const messageCount = document.getElementById("messageCount");

if (supportMessage && messageCount) {
    supportMessage.addEventListener("input", function () {
        messageCount.textContent = supportMessage.value.length + " / 500 characters";
    });
}


/* NEW CHALLENGE #12 FEATURE 1: Saves project form details in this browser. */
const projectForm = document.getElementById("projectForm");

if (projectForm) {
    projectForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const selectedFiles = document.getElementById("projectFiles").files;
        const fileNames = [];

        for (let i = 0; i < selectedFiles.length; i++) {
            fileNames.push(selectedFiles[i].name);
        }

        const newProject = {
            title: document.getElementById("projectTitle").value,
            description: document.getElementById("projectDescription").value,
            category: document.getElementById("projectCategory").value,
            technologies: document.getElementById("projectTechnologies").value,
            files: fileNames,
            github: document.getElementById("projectGithub").value,
            demo: document.getElementById("projectDemo").value
        };

        const savedProjects = JSON.parse(localStorage.getItem("submittedProjects") || "[]");
        savedProjects.push(newProject);
        localStorage.setItem("submittedProjects", JSON.stringify(savedProjects));

        document.getElementById("projectStatus").textContent = "Project details saved in this browser!";
        projectForm.reset();
    });
}


/* NEW CHALLENGE #12 FEATURE 2: Shows selected project images as clickable previews. */
const projectImages = document.getElementById("projectImages");
const imagePreview = document.getElementById("imagePreview");
const imageModal = document.getElementById("imageModal");
const modalImage = document.getElementById("modalImage");
const closeImageModal = document.getElementById("closeImageModal");
let previewImageUrls = [];

if (projectImages && imagePreview) {
    projectImages.addEventListener("change", function () {
        previewImageUrls.forEach(function (imageUrl) {
            URL.revokeObjectURL(imageUrl);
        });

        previewImageUrls = [];
        imagePreview.innerHTML = "";

        for (let i = 0; i < projectImages.files.length; i++) {
            const imageFile = projectImages.files[i];

            if (imageFile.type.startsWith("image/")) {
                const imageUrl = URL.createObjectURL(imageFile);
                const previewImage = document.createElement("img");

                previewImage.src = imageUrl;
                previewImage.alt = imageFile.name;
                previewImage.tabIndex = 0;
                previewImage.title = "Click to view " + imageFile.name;

                previewImage.addEventListener("click", function () {
                    if (imageModal && modalImage) {
                        modalImage.src = imageUrl;
                        imageModal.hidden = false;
                    }
                });

                previewImage.addEventListener("keydown", function (event) {
                    if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        previewImage.click();
                    }
                });

                imagePreview.appendChild(previewImage);
                previewImageUrls.push(imageUrl);
            }
        }
    });
}

/* NEW CHALLENGE #12 FEATURE 2: Closes the larger image preview. */
if (closeImageModal && imageModal) {
    closeImageModal.addEventListener("click", function () {
        imageModal.hidden = true;
        modalImage.src = "";
    });

    imageModal.addEventListener("click", function (event) {
        if (event.target === imageModal) {
            imageModal.hidden = true;
            modalImage.src = "";
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && !imageModal.hidden) {
            imageModal.hidden = true;
            modalImage.src = "";
        }
    });
}


/* NEW CHALLENGE #12 FEATURE 3: Displays saved projects and filters them by category (W3Schools How To: Filter Elements). */
const projectFilter = document.getElementById("projectFilter");
const browseProjectList = document.getElementById("browseProjectList");
const noProjectsMessage = document.getElementById("noProjectsMessage");

function displayProjects(category) {
    if (browseProjectList && noProjectsMessage) {
        const savedProjects = JSON.parse(localStorage.getItem("submittedProjects") || "[]");
        browseProjectList.innerHTML = "";

        let visibleProjects = 0;

        savedProjects.forEach(function (project) {
            if (category === "all" || project.category === category) {
                const projectCard = document.createElement("article");
                projectCard.className = "browse-project-item";

                const projectTitle = document.createElement("h4");
                projectTitle.textContent = project.title;

                const projectCategory = document.createElement("span");
                projectCategory.className = "project-category-tag";
                projectCategory.textContent = project.category;

                const projectDescription = document.createElement("p");
                projectDescription.textContent = project.description;

                const projectTechnologies = document.createElement("p");
                projectTechnologies.className = "project-technologies";
                projectTechnologies.textContent = "Technologies: " + project.technologies;

                projectCard.appendChild(projectTitle);
                projectCard.appendChild(projectCategory);
                projectCard.appendChild(projectDescription);
                projectCard.appendChild(projectTechnologies);

                if (project.github) {
                    const githubLink = document.createElement("a");
                    githubLink.href = project.github;
                    githubLink.textContent = "GitHub repository";
                    githubLink.target = "_blank";
                    githubLink.rel = "noopener noreferrer";
                    projectCard.appendChild(githubLink);
                }

                if (project.demo) {
                    const demoLink = document.createElement("a");
                    demoLink.href = project.demo;
                    demoLink.textContent = "Live demo";
                    demoLink.target = "_blank";
                    demoLink.rel = "noopener noreferrer";
                    projectCard.appendChild(demoLink);
                }

                browseProjectList.appendChild(projectCard);
                visibleProjects++;
            }
        });

        noProjectsMessage.style.display = visibleProjects === 0 ? "block" : "none";
        if (visibleProjects === 0 && savedProjects.length > 0) {
            noProjectsMessage.textContent = "No projects found in this category.";
        } else {
            noProjectsMessage.textContent = "No projects have been submitted yet. Be the first to share your work!";
        }
    }
}

if (projectFilter && browseProjectList) {
    displayProjects("all");

    projectFilter.addEventListener("change", function () {
        displayProjects(projectFilter.value);
    });
}
