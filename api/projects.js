export default async function handler(req, res) {

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method Not Allowed' });
    }


    const { password, name, image, tech, link, content } = req.body;

    if (password !== process.env.ADMIN_PASSWORD) {
        return res.status(401).json({ error: 'වැරදි Password එකක්' });
    }


    const filename = name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.md';
    const filePath = `projects/md/${filename}`; 


    const techString = JSON.stringify(tech || []);

    const markdownContent = `---
name: "${name}"
image: "${image}"
tech: ${techString}
link: "${link || ''}"
---

${content}`;


    const base64Content = Buffer.from(markdownContent).toString('base64');

    const githubToken = process.env.GITHUB_TOKEN; 
    const owner = 'sh4lu-z';
    const repo = 'sh4lu-z-web';

    try {

        const githubRes = await fetch(`https://api.github.com/repos/${owner}/${repo}/contents/${filePath}`, {
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${githubToken}`,
                'Content-Type': 'application/json',
                'Accept': 'application/vnd.github.v3+json'
            },
            body: JSON.stringify({
                message: `Auto-published project: ${name}`, 
                content: base64Content,
                branch: 'main' 
            })
        });

        const githubData = await githubRes.json();

        if (!githubRes.ok) {
            throw new Error(githubData.message || 'GitHub එකට Push කරන්න බැරි වුණා');
        }

        return res.status(200).json({ 
            success: true, 
            message: 'Project එක සාර්ථකව Publish වුණා මචන්! 🚀', 
            file: filePath 
        });

    } catch (error) {
        console.error('API Error:', error);
        return res.status(500).json({ error: 'Server Error: ' + error.message });
    }
}
