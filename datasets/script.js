import { datasetsData } from './datasetsData.js';
// Data/AI/Code වලට ගැලපෙන Unsplash පින්තූර 10ක්
const randomImages = [
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1509228468518-180dd4864904?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1516110833967-0b5716ca1387?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1633412802994-5c058f151b66?q=80&w=1000&auto=format&fit=crop"
];

// අහඹු පින්තූරයක් තෝරන Function එක
function getRandomImage() {
    const randomIndex = Math.floor(Math.random() * randomImages.length);
    return randomImages[randomIndex];
}



const datasetList = document.getElementById('datasetList');
const datasetDetails = document.getElementById('datasetDetails');

// 1. Sidebar එක Render කිරීම (Hugging Face repo list එක වගේ)
function renderSidebar() {
    datasetList.innerHTML = '';
    datasetsData.forEach((ds, index) => {
        const div = document.createElement('div');
        div.className = `dataset-item ${index === 0 ? 'active' : ''}`;
        
        // HF style mini info (Tasks / Size)
        const miniInfo = `${ds.metadata.task_categories[0]} • ${ds.metadata.size_categories}`;
        
        div.innerHTML = `
            <div class="ds-repo-name"><i class="fas fa-database"></i> ${ds.repo_id}</div>
            <div class="ds-meta-mini">${miniInfo}</div>
        `;
        
        div.onclick = () => {
            document.querySelectorAll('.dataset-item').forEach(el => el.classList.remove('active'));
            div.classList.add('active');
            
            // Animation refresh
            datasetDetails.style.animation = 'none';
            datasetDetails.offsetHeight; 
            datasetDetails.style.animation = null; 
            
            showDatasetDetails(ds);
        };
        datasetList.appendChild(div);
    });
}

// 2. Data Types වලට අදාල Class එක හොයන Function එක
function getDtypeClass(dtype) {
    if(dtype.includes('string')) return 'dtype-string';
    if(dtype.includes('int')) return 'dtype-int';
    if(dtype.includes('float')) return 'dtype-float';
    if(dtype.includes('bool')) return 'dtype-bool';
    return '';
}

// 3. Main Content එක Render කිරීම
function showDatasetDetails(ds) {
    // Badges හැදීම
    const langBadges = ds.metadata.language.map(l => `<span class="badge badge-lang"><i class="fas fa-language"></i> ${l}</span>`).join('');
    const taskBadges = ds.metadata.task_categories.map(t => `<span class="badge badge-task"><i class="fas fa-tasks"></i> ${t}</span>`).join('');
    const tagBadges = ds.metadata.tags.map(t => `<span class="badge badge-tag">${t}</span>`).join('');
    
    // Schema Table හැදීම
    const schemaRows = ds.features.map(f => `
        <tr>
            <td><strong>${f.name}</strong></td>
            <td class="${getDtypeClass(f.dtype)}">${f.dtype}</td>
        </tr>
    `).join('');

    // Splits හැදීම
    const splitCards = ds.splits.map(s => `
        <div class="split-card">
            <span class="split-name">${s.name}</span>
            <span class="split-rows">${s.num_examples.toLocaleString()} rows</span>
        </div>
    `).join('');

    // අහඹු පින්තූරය ගැනීම
    const currentImage = getRandomImage();

    // HTML Output එක
    datasetDetails.innerHTML = `
        <div class="hf-header">
            <h2 class="hf-title">${ds.pretty_name}</h2>
            <div class="hf-badges">
                ${langBadges}
                <span class="badge badge-license"><i class="fas fa-balance-scale"></i> ${ds.metadata.license}</span>
                <span class="badge badge-size"><i class="fas fa-weight-hanging"></i> ${ds.metadata.size_categories}</span>
                ${taskBadges}
            </div>
            <p style="color: var(--text-secondary); line-height: 1.6;">${ds.description}</p>
        </div>

        <img src="${currentImage}" alt="Dataset Cover" class="dataset-banner">

        <div class="ds-section">
            <h3><i class="fas fa-tags"></i> Tags</h3>
            <div class="hf-badges">
                ${tagBadges}
            </div>
        </div>

        <div class="ds-section">
            <h3><i class="fas fa-table"></i> Dataset Features (Schema)</h3>
            <table class="schema-table">
                <thead>
                    <tr>
                        <th>Feature Name</th>
                        <th>Data Type</th>
                    </tr>
                </thead>
                <tbody>
                    ${schemaRows}
                </tbody>
            </table>
        </div>

        <div class="ds-section">
            <h3><i class="fas fa-layer-group"></i> Splits</h3>
            <div class="splits-grid">
                ${splitCards}
            </div>
        </div>

        <a href="${ds.link}" target="_blank" class="hf-link-btn">
            View on Hugging Face <i class="fas fa-external-link-alt"></i>
        </a>
    `;
}

// මුලින්ම ලෝඩ් වෙද්දි
renderSidebar();
showDatasetDetails(datasetsData[0]);