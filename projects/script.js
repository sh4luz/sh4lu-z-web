// 💡 ඔයා දුන්න සම්පූර්ණ Tech Stack එක Icons සහ Colors එක්ක
const techStack = [
    // --- original ටික (උඹේ ලිස්ට් එක) ---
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
// 💡 Project විස්තර (Description එක ඇතුලේ <a> tags පාවිච්චි කරලා ලින්ක් දාන්න පුළුවන්!)
const projectsData = [
  {
    id: "syntiox-org-profile",
    name: "Syntiox R&D Organization",
    image: "https://sh4lu-z.vercel.app/assets/syntiox.png",
    description:"**English:**  Syntiox is an elite open-source Research & Development organization dedicated to pushing the boundaries of technology at the intersection of Artificial Intelligence and Cybersecurity. Its primary mission is the engineering of high-performance solutions and intelligent systems that solve complex modern problems. The organization prioritizes deep research into Large Language Models (LLMs), specifically focusing on custom tokenizers and fine-tuning for regional languages such as Sinhala. Beyond AI, Syntiox excels in high-performance system design using Rust to build multi-threaded networking tools and security scanners. It also maintains a strong focus on ethical hacking, vulnerability assessment, and the creation of intelligent automation bot ecosystems. Guided by the philosophy of building the future through collaborative innovation, Syntiox invites global developers to contribute through forks and pull requests.                       **සිංහල:**                                                   Syntiox යනු කෘතිම බුද්ධිය (AI) සහ සයිබර් ආරක්ෂණය (Cybersecurity) යන ක්ෂේත්‍රයන්හි නව නිපැයුම් සිදු කරන ප්‍රමුඛ පෙළේ විවෘත මූලාශ්‍ර පර්යේෂණ සහ සංවර්ධන සංවිධානයකි. මෙහි ප්‍රධාන මෙහෙවර වන්නේ සංකීර්ණ ගැටළු සඳහා ඉහළ කාර්ය සාධනයක් සහිත තාක්ෂණික විසඳුම් සහ බුද්ධිමත් පද්ධති නිර්මාණය කිරීමයි. විශේෂයෙන්ම සිංහල භාෂාව වැනි කලාපීය භාෂා සඳහා Large Language Models (LLMs) සහ custom tokenizers සංවර්ධනය කිරීම කෙරෙහි මෙය දැඩි අවධානයක් යොමු කරයි. මීට අමතරව, Rust භාෂාව භාවිතා කරමින් බහු-නූල් (multi-threaded) ජාලකරණ මෙවලම් සහ ආරක්ෂක ස්කෑනර් නිර්මාණය කිරීම හරහා ඉහළ කාර්ය සාධනයක් සහිත පද්ධති සැලසුම් කිරීමට Syntiox කටයුතු කරයි. සදාචාරාත්මක හැකින් (Ethical Hacking), දුර්වලතා විශ්ලේෂණය සහ බුද්ධිමත් ස්වයංක්‍රීය බොට් පද්ධති නිර්මාණය කිරීම මෙහි සෙසු ප්‍රධාන අංග වේ. සහයෝගී නවෝත්පාදනය හරහා අනාගතය ගොඩනැගීමේ දර්ශනය මත පදනම්ව, මෙය ලොව පුරා සිටින සංවර්ධකයින්ට තම දායකත්වය ලබා දීමට විවෘතව ආරාධනා කරයි.",
        tech: [
  // --- Programming Languages ---
  "JavaScript (ES2024+)", "TypeScript", "Python", "Rust", "Go (Golang)", "C++", "Mojo",

  // --- Web & Backend Mastery ---
  "Node.js (LTS)", "Bun", "Deno", "Express.js", "Fastify", "NestJS", "GraphQL (Apollo)", "gRPC",

  // --- Frontend Dominance ---
  "React.js", "Next.js 14/15", "Vue.js", "SvelteKit", "Tailwind CSS", "Three.js (3D Web)", "WebAssembly (WASM)",

  // --- Artificial Intelligence & Machine Learning ---
  "PyTorch", "TensorFlow", "Hugging Face Transformers", "LangChain", "OpenAI SDK", "LlamaIndex", "Scikit-Learn", "Keras",

  // --- Cybersecurity & Ethical Hacking ---
  "Nmap", "Metasploit", "Burp Suite", "Wireshark", "Kali Linux Tools", "OWASP ZAP", "Hashcat",

  // --- Databases & Big Data ---
  "PostgreSQL", "MongoDB", "Redis (Caching)", "Cassandra", "Elasticsearch", "Pinecone (Vector DB for AI)", "Prisma", "SurrealDB",

  // --- DevOps & Cloud Infrastructure ---
  "Docker", "Kubernetes (K8s)", "Terraform", "AWS (Lambda, S3, EC2, Bedrock)", "Google Cloud Platform", "Azure", "GitHub Actions", "Nginx",

  // --- System Design & Tools ---
  "Git", "Kafka (Event Streaming)", "RabbitMQ", "Prometheus/Grafana (Monitoring)", "Postman", "Linux (Arch/Ubuntu/Debian)"
],
    link: "https://github.com/syntiox"
},

  {
    id: 2,
    name: "Shalu_z Bot",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop",
    description: "WhatsApp සඳහා විශේෂයෙන් නිර්මාණය කළ Bot එකක්. මෙයින් ස්වයංක්‍රීය පණිවිඩ යැවීම සහ වෙනත් පහසුකම් ලබා දෙනවා. සම්පූර්ණයෙන්ම සර්වර් එකක host කරලා තියෙන්නේ.",
    tech: ["Node.js", "JavaScript", "Git"],
    link: "#"
  },
  {
    id: 3,
    name: "Sinhala AI Model",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1000&auto=format&fit=crop",
    description: "සිංහල භාෂාව තේරුම් ගැනීම සඳහා AI Model එකක් Fine-tune කිරීමේ ව්‍යාපෘතිය. මේ සඳහා විශාල <a href='#'>Datasets</a> ප්‍රමාණයක් යොදාගෙන තියෙනවා.",
    tech: ["Python", "PyTorch / ML", "LLMs & AI", "Databases & Datasets"],
    link: "#"
  },
  {
    id: 4,
    name: "SYNTIOX SYNC",
    image: "https://i.ibb.co/KpBwfdbb/Black-Dark-Futuristic-Cyberpunk-Poster.png",
    description: "A secure WhatsApp session bridge designed for real-time server synchronization. It supports seamless connectivity via QR scans and pairing codes.",
    tech: ["Node.js", "Docker", "HTML", "CSS", "JavaScript"],
    link: "https://syntiox-sync.vercel.app"
  },
  {
    id: 5,
    name: "IRON BREAKER",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000&auto=format&fit=crop",
    description: `
**English:**
IRON BREAKER is a high-performance, multi-threaded penetration testing and cybersecurity suite engineered entirely in Rust for maximum memory safety and execution speed. As a flagship security tool within the Syntiox ecosystem, it consolidates an extensive array of offensive security modules into a single, unified framework. Key capabilities include an ultra-fast asynchronous port scanner, a comprehensive web vulnerability scanner for detecting SQL injection and XSS, and a multi-threaded password cracker. The suite is further enhanced with a specialized Command and Control (C2) server module and an integrated AI analysis engine designed to interpret complex vulnerability reports and suggest remediation strategies. Built with the Tokio runtime and optimized for low-level system interaction, IRON BREAKER represents the next generation of intelligent, automated security auditing tools.

**සිංහල:**
IRON BREAKER යනු උපරිම මතක ආරක්ෂාව (memory safety) සහ ක්‍රියාකාරී වේගය ලබා ගැනීම සඳහා සම්පූර්ණයෙන්ම Rust භාෂාවෙන් නිර්මාණය කරන ලද, ඉහළ කාර්යසාධනයක් සහිත විනිවිද යාමේ පරීක්ෂණ (penetration testing) සහ සයිබර් ආරක්ෂණ මෙවලම් එකතුවකි. Syntiox තාක්ෂණික පද්ධතියේ ප්‍රමුඛතම ආරක්ෂක මෙවලමක් ලෙස, මෙය විවිධ සයිබර් ප්‍රහාරක මොඩියුල රාශියක් තනි පද්ධතියක් යටතට ගොනු කරයි. මෙහි ඇති ප්‍රධාන අංග අතර අතිශය වේගවත් asynchronous පෝට් ස්කෑනර් (port scanner), SQL injection සහ XSS වැනි දුර්වලතා හඳුනාගත හැකි වෙබ් ආරක්ෂණ ස්කෑනර් සහ බහු-නූල් (multi-threaded) පාස්වර්ඩ් ක්‍රැකර් පද්ධතියක් ඇතුළත් වේ. මීට අමතරව, විශේෂිත Command and Control (C2) සර්වර් මොඩියුලයක් සහ සංකීර්ණ ආරක්ෂක වාර්තා විශ්ලේෂණය කර විසඳුම් යෝජනා කළ හැකි AI පද්ධතියක්ද මෙහි අන්තර්ගත වේ. Tokio runtime භාවිතා කරමින් පද්ධතියේ පහළ මට්ටමේ (low-level) ක්‍රියාකාරිත්වයන් පවා පාලනය කළ හැකි ලෙස නිපදවා ඇති IRON BREAKER, බුද්ධිමත් සහ ස්වයංක්‍රීය ආරක්ෂක විගණන මෙවලම්වල මීළඟ පරම්පරාව නියෝජනය කරයි.
    `,
    tech: ["Rust", "Tokio", "AI", "Cybersecurity", "Multi-threading"],
    link: "https://github.com/sh4lu-z/iron-breaker"
}  
];

const sidebarList = document.getElementById('sidebarList');
const projectDetails = document.getElementById('projectDetails');

// 1. Sidebar එක Render කිරීම
function renderSidebar() {
  sidebarList.innerHTML = '';
  projectsData.forEach((project, index) => {
    const div = document.createElement('div');
    div.className = `project-item ${index === 0 ? 'active' : ''}`;
    // Arrow icon එක දකුණු පැත්තට
    div.innerHTML = `${project.name} <i class="fas fa-chevron-right"></i>`;
    
    div.onclick = () => {
      document.querySelectorAll('.project-item').forEach(el => el.classList.remove('active'));
      div.classList.add('active');
      
      // Animation එක අලුත් වෙන්න DOM එක refresh කිරීම
      projectDetails.style.animation = 'none';
      projectDetails.offsetHeight; /* trigger reflow */
      projectDetails.style.animation = null; 
      
      showProjectDetails(project);
    };
    sidebarList.appendChild(div);
  });
}

// 2. Project එකේ විස්තර සහ Tech Stack එක Render කිරීම
function showProjectDetails(project) {
  // Tech Array එක map කරලා, master techStack එකෙන් අදාල icon එකයි පාටයි හොයාගන්නවා
  const techTags = project.tech.map(techName => {
    // techStack array එකේ ඒ නම තියෙනවද බලනවා, නැත්තම් default icon එකක් දානවා
    const techObj = techStack.find(t => t.name === techName) || { icon: "fas fa-code", color: "text-white" };
    return `
      <span class="tech-tag">
        <i class="${techObj.icon} ${techObj.color}"></i>
        ${techName}
      </span>
    `;
  }).join('');
  
  // HTML එක Render කිරීම
  projectDetails.innerHTML = `
    <img src="${project.image}" alt="${project.name}" class="project-image">
    <h2 class="project-title">${project.name}</h2>
    
    <div class="tech-stack">
      ${techTags}
    </div>
    
    <p class="project-desc">${project.description}</p>
    
    <a href="${project.link}" target="_blank" class="project-link">
      View Live Project <i class="fas fa-external-link-alt"></i>
    </a>
  `;
}

// මුලින්ම Run වෙන කොටස
renderSidebar();

showProjectDetails(projectsData[0]);





