import { communityLinks } from './communityData.js';

const communityGrid = document.getElementById('communityGrid');

function renderCommunity() {
    communityGrid.innerHTML = communityLinks.map(item => `
        <a href="${item.url}" target="_blank" class="comm-card" 
           style="--card-color: ${item.color}; --card-glow: ${item.color}44">
            <div class="card-top">
                <i class="${item.icon}" style="color: ${item.color}"></i>
                <span class="badge">${item.badge}</span>
            </div>
            <h3>${item.name}</h3>
            <p>${item.desc}</p>
            <div class="join-btn">
                Join Community <span><i class="fas fa-arrow-right"></i></span>
            </div>
        </a>
    `).join('');
}

renderCommunity();