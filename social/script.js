import { socialLinks } from './socialData.js';

const socialGrid = document.getElementById('socialGrid');

function renderSocials() {
    socialGrid.innerHTML = '';

    socialLinks.forEach(link => {
        const card = document.createElement('a');
        card.href = link.url;
        card.target = "_blank";
        card.className = `social-card ${link.size}`;
        
        // Instagram වගේ ඒවාට background gradient එකක් තිබ්බොත් ඒක දාන්න
        if (link.background) {
            card.style.background = link.background;
            card.style.border = "none";
        }

        card.innerHTML = `
            <div class="card-icon" style="color: ${link.color}">
                <i class="${link.icon}"></i>
            </div>
            <div class="card-info">
                <h3>${link.name}</h3>
                <p>${link.desc}</p>
            </div>
        `;
        
        socialGrid.appendChild(card);
    });
}

renderSocials();