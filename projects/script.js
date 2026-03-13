// 1. Tech Stack (Icons and Colors - ඔයාගේ පරණ එකමයි)
const techStack = [
    { name: "JavaScript", icon: "fab fa-js", color: "text-yellow-400" },
    { name: "Node.js", icon: "fab fa-node-js", color: "text-green-500" },
    { name: "Python", icon: "fab fa-python", color: "text-blue-400" },
    { name: "C", icon: "fas fa-code", color: "text-blue-500" },
    { name: "C++", icon: "fas fa-file-code", color: "text-blue-600" },
    { name: "Rust", icon: "fab fa-rust", color: "text-orange-500" },
    { name: "Metasploit", icon: "fas fa-bug", color: "text-red-400" },
    { name: "Cyber Defense", icon: "fas fa-shield-alt", color: "text-white" },
    { name: "LLMs & AI", icon: "fas fa-robot", color: "text-purple-400" },
    { name: "Databases & Datasets", icon: "fas fa-database", color: "text-cyan-400" },
    { name: "PyTorch / ML", icon: "fas fa-brain", color: "text-orange-500" },
    { name: "React", icon: "fab fa-react", color: "text-cyan-500" },
    { name: "Bash / Shell", icon: "fas fa-terminal", color: "text-gray-300" },
    { name: "Docker", icon: "fab fa-docker", color: "text-blue-400" },
    { name: "Git", icon: "fab fa-git-alt", color: "text-red-500" },
    { name: "HTML5", icon: "fab fa-html5", color: "text-orange-500" },
    { name: "CSS3", icon: "fab fa-css3-alt", color: "text-blue-400" }
];

// 2. Global Variables
let projectsData = []; 
const sidebarList = document.getElementById('sidebarList');
const projectDetails = document.getElementById('projectDetails');

// 3. GitHub API හරහා md ෆයිල් ලිස්ට් එක Auto හොයාගන්න Function එක (අවුල හැදුවා)
async function getAutoMdFiles() {
    try {
        const response = await fetch('https://api.github.com/repos/sh4lu-z/sh4lu-z-web/contents/projects/md');
        
        if (!response.ok) {
            // ගිට්හබ් එකේ ෆෝල්ඩර් එක නැත්නම් හරි, ෆයිල් නැත්නම් හරි බොරු ෆයිල් යවන්නේ නෑ. හිස්ව යවනවා.
            return []; 
        }
        
        const data = await response.json();
        return data.filter(file => file.name.endsWith('.md')).map(file => file.name);
    } catch (error) {
        console.error("Error fetching file list from GitHub:", error);
        // Error එකක් ආවත් බොරු ෆයිල් යවන්නේ නෑ
        return []; 
    }
}

// 4. .md ෆයිල් කියවලා Data හදාගන්න Function එක
async function loadProjects() {
    projectsData = []; 

    // මෙතනින් ලිස්ට් එක auto ගන්නවා
    const mdFiles = await getAutoMdFiles();

    for (const file of mdFiles) {
        try {
            // ෆයිල් ටික දැන් කෙලින්ම ගිට්හබ් එකෙන්ම කියවන්නත් පුළුවන්, local නම් local.
            const response = await fetch(`md/${file}`);
            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
            const text = await response.text();

            const parts = text.split('---');
            
            if (parts.length >= 3) {
                const yamlText = parts[1];
                const mdText = parts.slice(2).join('---');

                const frontMatter = jsyaml.load(yamlText); 
                const htmlContent = marked.parse(mdText); 

                projectsData.push({
                    name: frontMatter.name,
                    image: frontMatter.image,
                    tech: frontMatter.tech || [],
                    link: frontMatter.link || "", 
                    content: htmlContent 
                });
            }
        } catch (error) {
            console.error(`Error loading ${file}:`, error);
        }
    }

    renderSidebar(); 
    if (projectsData.length > 0) {
        showProjectDetails(projectsData[0]); 
    }
}

// 5. Sidebar එකේ List එක Render කිරීම
function renderSidebar() {
    sidebarList.innerHTML = '';
    projectsData.forEach((project, index) => {
        const div = document.createElement('div');
        div.className = `project-item ${index === 0 ? 'active' : ''}`;
        
        div.innerHTML = `${project.name} <i class="fas fa-chevron-right"></i>`;
        
        div.onclick = () => {
            document.querySelectorAll('.project-item').forEach(el => el.classList.remove('active'));
            div.classList.add('active');
            
            projectDetails.style.animation = 'none';
            projectDetails.offsetHeight; 
            projectDetails.style.animation = null; 
            
            showProjectDetails(project);
        };
        sidebarList.appendChild(div);
    });
}

// 6. දකුණු පැත්තේ විස්තර පෙන්වීම
function showProjectDetails(project) {
    const techTags = project.tech.map(techName => {
        const techObj = techStack.find(t => t.name === techName) || { icon: "fas fa-code", color: "text-white" };
        return `
            <span class="tech-tag">
                <i class="${techObj.icon} ${techObj.color}"></i>
                ${techName}
            </span>
        `;
    }).join('');
    
    const liveLinkHtml = project.link ? `
        <a href="${project.link}" target="_blank" class="project-link" style="margin-top: 20px; display: inline-block;">
            View Live Project <i class="fas fa-external-link-alt"></i>
        </a>
    ` : '';
    
    projectDetails.innerHTML = `
        <img src="${project.image}" alt="${project.name}" class="project-image">
        <h2 class="project-title">${project.name}</h2>
        
        <div class="tech-stack">
            ${techTags}
        </div>
        
        <div class="project-desc">
            ${project.content}
        </div>
        
        ${liveLinkHtml}
    `;
}

// 7. පිටුව ලෝඩ් වෙද්දීම Projects ටික ගන්න Function එක Call කරනවා
document.addEventListener('DOMContentLoaded', loadProjects);
