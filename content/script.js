import { contactLinks } from './contentData.js';

const infoCards = document.getElementById('infoCards');
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

// 1. වම් පැත්තේ කාඩ් ටික පෙන්වීම
function renderInfo() {
    infoCards.innerHTML = contactLinks.map(link => `
        <a href="${link.url}" target="_blank" class="info-card">
            <i class="${link.icon}" style="color: ${link.color}"></i>
            <div class="info-text">
                <h4>${link.name}</h4>
                <p>${link.value}</p>
            </div>
        </a>
    `).join('');
}

// 2. මැසේජ් එක වෙබ් එකෙන්ම යැවීමේ Logic එක
contactForm.addEventListener("submit", async function(event) {
    event.preventDefault();
    const data = new FormData(event.target);
    
    formStatus.innerHTML = "Sending...";
    formStatus.style.color = "var(--accent)";

    fetch(event.target.action, {
        method: contactForm.method,
        body: data,
        headers: { 'Accept': 'application/json' }
    }).then(response => {
        if (response.ok) {
            formStatus.innerHTML = "✅ Message sent successfully!";
            contactForm.reset();
        } else {
            formStatus.innerHTML = "❌ Oops! Something went wrong.";
        }
    }).catch(error => {
        formStatus.innerHTML = "❌ Connection error.";
    });
});

renderInfo();