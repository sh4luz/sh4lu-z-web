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
    { name: "CSS3", icon: "fab fa-css3-alt", color: "text-blue-400" },

    // --- Programming Languages (15+) ---
    { name: "TypeScript", icon: "fab fa-js-square", color: "text-blue-500" },
    { name: "Go (Golang)", icon: "fab fa-google", color: "text-cyan-400" },
    { name: "Java", icon: "fab fa-java", color: "text-red-500" },
    { name: "PHP", icon: "fab fa-php", color: "text-indigo-400" },
    { name: "Swift", icon: "fab fa-swift", color: "text-orange-400" },
    { name: "Kotlin", icon: "fas fa-mobile-alt", color: "text-purple-500" },
    { name: "Ruby", icon: "fas fa-gem", color: "text-red-600" },
    { name: "Dart", icon: "fas fa-bullseye", color: "text-blue-400" },
    { name: "Solidity", icon: "fab fa-ethereum", color: "text-gray-400" },
    { name: "Zig", icon: "fas fa-bolt", color: "text-orange-300" },
    { name: "Assembly", icon: "fas fa-microchip", color: "text-green-600" },
    { name: "Julia", icon: "fas fa-terminal", color: "text-purple-600" },
    { name: "Haskell", icon: "fas fa-lambda", color: "text-indigo-500" },
    { name: "Lua", icon: "fas fa-moon", color: "text-blue-300" },
    { name: "C#", icon: "fas fa-hashtag", color: "text-purple-600" },

    // --- Frontend Development (15+) ---
    { name: "Next.js", icon: "fas fa-N", color: "text-white" },
    { name: "Vue.js", icon: "fab fa-vuejs", color: "text-green-400" },
    { name: "Svelte", icon: "fas fa-fire", color: "text-orange-600" },
    { name: "Angular", icon: "fab fa-angular", color: "text-red-500" },
    { name: "Tailwind CSS", icon: "fab fa-css3", color: "text-cyan-400" },
    { name: "Sass", icon: "fab fa-sass", color: "text-pink-400" },
    { name: "Bootstrap", icon: "fab fa-bootstrap", color: "text-purple-500" },
    { name: "Redux", icon: "fas fa-atom", color: "text-purple-400" },
    { name: "Three.js", icon: "fas fa-cube", color: "text-white" },
    { name: "WebAssembly", icon: "fas fa-file-code", color: "text-indigo-400" },
    { name: "Vite", icon: "fas fa-bolt", color: "text-yellow-300" },
    { name: "Webpack", icon: "fas fa-box", color: "text-blue-400" },
    { name: "Figma", icon: "fab fa-figma", color: "text-pink-500" },
    { name: "jQuery", icon: "fas fa-dollar-sign", color: "text-blue-500" },
    { name: "Remix", icon: "fas fa-rocket", color: "text-white" },

    // --- Backend & Cloud (20+) ---
    { name: "Express.js", icon: "fas fa-server", color: "text-gray-400" },
    { name: "Fastify", icon: "fas fa-tachometer-alt", color: "text-yellow-400" },
    { name: "NestJS", icon: "fas fa-cat", color: "text-red-500" },
    { name: "Bun Runtime", icon: "fas fa-cookie", color: "text-orange-200" },
    { name: "Deno", icon: "fas fa-saucer-dragon", color: "text-white" },
    { name: "GraphQL", icon: "fas fa-project-diagram", color: "text-pink-600" },
    { name: "Apollo Client", icon: "fas fa-rocket", color: "text-purple-500" },
    { name: "Django", icon: "fab fa-python", color: "text-green-800" },
    { name: "FastAPI", icon: "fas fa-bolt", color: "text-teal-400" },
    { name: "AWS", icon: "fab fa-aws", color: "text-orange-400" },
    { name: "Google Cloud", icon: "fab fa-google", color: "text-blue-500" },
    { name: "Azure", icon: "fab fa-microsoft", color: "text-blue-400" },
    { name: "Kubernetes", icon: "fas fa-dharmachakra", color: "text-blue-500" },
    { name: "Terraform", icon: "fas fa-cloud", color: "text-purple-400" },
    { name: "Nginx", icon: "fas fa-network-wired", color: "text-green-500" },
    { name: "Vercel", icon: "fas fa-triangle", color: "text-white" },
    { name: "Firebase", icon: "fas fa-fire", color: "text-orange-400" },
    { name: "Supabase", icon: "fas fa-bolt", color: "text-emerald-400" },
    { name: "Kafka", icon: "fas fa-stream", color: "text-white" },
    { name: "RabbitMQ", icon: "fas fa-exclamation-triangle", color: "text-orange-600" },

    // --- Databases (10+) ---
    { name: "PostgreSQL", icon: "fas fa-database", color: "text-blue-400" },
    { name: "MongoDB", icon: "fas fa-leaf", color: "text-green-500" },
    { name: "Redis", icon: "fas fa-memory", color: "text-red-500" },
    { name: "MySQL", icon: "fas fa-server", color: "text-orange-500" },
    { name: "SQLite", icon: "fas fa-feather", color: "text-blue-300" },
    { name: "Cassandra", icon: "fas fa-eye", color: "text-blue-500" },
    { name: "Elasticsearch", icon: "fas fa-search", color: "text-yellow-400" },
    { name: "Prisma", icon: "fas fa-shapes", color: "text-white" },
    { name: "Pinecone (Vector DB)", icon: "fas fa-tree", color: "text-emerald-500" },
    { name: "SurrealDB", icon: "fas fa-bolt", color: "text-pink-500" },

    // --- Artificial Intelligence & Data Science (15+) ---
    { name: "TensorFlow", icon: "fas fa-project-diagram", color: "text-orange-400" },
    { name: "Keras", icon: "fas fa-brain", color: "text-red-600" },
    { name: "Scikit-Learn", icon: "fas fa-chart-line", color: "text-orange-500" },
    { name: "Pandas", icon: "fas fa-table", color: "text-indigo-400" },
    { name: "NumPy", icon: "fas fa-calculator", color: "text-blue-400" },
    { name: "Hugging Face", icon: "fas fa-smile", color: "text-yellow-400" },
    { name: "LangChain", icon: "fas fa-link", color: "text-emerald-400" },
    { name: "OpenAI SDK", icon: "fas fa-sparkles", color: "text-green-400" },
    { name: "Stable Diffusion", icon: "fas fa-paint-brush", color: "text-purple-400" },
    { name: "OpenCV", icon: "fas fa-camera", color: "text-green-400" },
    { name: "Jupyter", icon: "fas fa-book", color: "text-orange-500" },
    { name: "Matplotlib", icon: "fas fa-chart-bar", color: "text-blue-300" },
    { name: "R Language", icon: "fab fa-r-project", color: "text-blue-500" },
    { name: "NLTK", icon: "fas fa-language", color: "text-blue-400" },
    { name: "Kibana", icon: "fas fa-chart-area", color: "text-pink-400" },

    // --- Cybersecurity & Networking (15+) ---
    { name: "Nmap", icon: "fas fa-search-location", color: "text-blue-400" },
    { name: "Wireshark", icon: "fas fa-fish", color: "text-blue-300" },
    { name: "Burp Suite", icon: "fas fa-ghost", color: "text-orange-600" },
    { name: "Kali Linux", icon: "fab fa-linux", color: "text-blue-500" },
    { name: "John the Ripper", icon: "fas fa-skull", color: "text-gray-400" },
    { name: "Hydra", icon: "fas fa-dragon", color: "text-red-500" },
    { name: "Aircrack-ng", icon: "fas fa-wifi", color: "text-blue-400" },
    { name: "OWASP ZAP", icon: "fas fa-shield-virus", color: "text-blue-300" },
    { name: "Ghidra", icon: "fas fa-eye-slash", color: "text-emerald-500" },
    { name: "GDB", icon: "fas fa-bug", color: "text-green-400" },
    { name: "Hashcat", icon: "fas fa-unlock-alt", color: "text-gray-300" },
    { name: "Splunk", icon: "fas fa-chart-pie", color: "text-black" },
    { name: "Snort", icon: "fas fa-piggy-bank", color: "text-red-400" },
    { name: "Tor Network", icon: "fas fa-user-secret", color: "text-purple-500" },
    { name: "Cloudflare", icon: "fab fa-cloudflare", color: "text-orange-400" },

    // --- Tools, OS & Dev Experience (10+) ---
    { name: "GitHub", icon: "fab fa-github", color: "text-white" },
    { name: "Linux Arch", icon: "fab fa-linux", color: "text-blue-400" },
    { name: "Ubuntu", icon: "fab fa-ubuntu", color: "text-orange-600" },
    { name: "Postman", icon: "fas fa-envelope-open-text", color: "text-orange-500" },
    { name: "VS Code", icon: "fas fa-file-code", color: "text-blue-500" },
    { name: "Neovim", icon: "fas fa-terminal", color: "text-green-500" },
    { name: "Insomnia", icon: "fas fa-moon", color: "text-purple-400" },
    { name: "Prometheus", icon: "fas fa-fire", color: "text-orange-500" },
    { name: "Grafana", icon: "fas fa-chart-line", color: "text-orange-400" },
    { name: "Docker Compose", icon: "fas fa-boxes", color: "text-blue-400" },
    { name: "Ansible", icon: "fas fa-cogs", color: "text-red-500" },
    { name: "Jenkins", icon: "fab fa-jenkins", color: "text-blue-300" }
];

// 2. Global Variables
let projectsData = []; 
const sidebarList = document.getElementById('sidebarList');
const projectDetails = document.getElementById('projectDetails');

// 3. API හරහා md ෆයිල් ලිස්ට් එක ගන්න Function එක
async function getAutoMdFiles() {
    try {
        const response = await fetch('/api/get-projects');
        if (!response.ok) return []; 
        const mdFiles = await response.json();
        return mdFiles;
    } catch (error) {
        console.error("Error fetching file list from API:", error);
        return []; 
    }
}

// 4. .md ෆයිල් කියවලා Data හදාගන්න Function එක
async function loadProjects() {
    projectsData = []; 
    const mdFiles = await getAutoMdFiles();

    for (const file of mdFiles) {
        try {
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

// 5. Sidebar Render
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

// 6. දකුණු පැත්තේ විස්තර පෙන්වීම (කැපිටල්/සිම්පල් හඳුනාගැනීම)
function showProjectDetails(project) {
    const techTags = project.tech.map(techName => {
        // ⚠️ මේ තියෙන්නේ අර අඩුවෙලා තිබ්බ කැපිටල්/සිම්පල් හඳුනාගන්න කෑල්ල!
        const techObj = techStack.find(t => t.name.toLowerCase() === techName.toLowerCase()) || { name: techName, icon: "fas fa-code", color: "text-white" };
        return `
            <span class="tech-tag">
                <i class="${techObj.icon} ${techObj.color}"></i>
                ${techObj.name}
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

// 7. Load Projects
document.addEventListener('DOMContentLoaded', loadProjects);
