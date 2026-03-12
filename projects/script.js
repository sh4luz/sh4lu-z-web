// 💡 ඔයා දුන්න සම්පූර්ණ Tech Stack එක Icons සහ Colors එක්ක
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
    { name: "HTML", icon: "fab fa-html5", color: "text-orange-500" }, // මම අමතරව දැම්මා
    { name: "CSS", icon: "fab fa-css3-alt", color: "text-blue-400" } // මම අමතරව දැම්මා
];

// 💡 Project විස්තර (Description එක ඇතුලේ <a> tags පාවිච්චි කරලා ලින්ක් දාන්න පුළුවන්!)
const projectsData = [
  {
    id: 1,
    name: "Syntiox Web Platform",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000&auto=format&fit=crop",
    // බලන්න, මෙතන description එකේ HTML ලින්ක් එකක් පාවිච්චි කරලා තියෙනවා
    description: "Syntiox බ්‍රෑන්ඩ් එක වෙනුවෙන් නිර්මාණය කරපු ප්‍රධාන වෙබ් අඩවිය සහ සේවාවන්. මේකෙන් බිස්නස් එකේ ඩිජිටල් පැවැත්ම කළමනාකරණය කරනවා. වැඩි විස්තර සඳහා <a href='https://github.com/syntiox' target='_blank'>Syntiox GitHub</a> පිටුව බලන්න.",
    tech: ["HTML", "CSS", "JavaScript", "React"], // Tech Stack array එකේ තියෙන නම් දෙන්න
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

