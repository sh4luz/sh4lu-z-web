// api/get-projects.js
export default async function handler(req, res) {
    if (req.method !== 'GET') {
        return res.status(405).json({ error: 'Method Not Allowed' });
    }

    const token = process.env.GITHUB_TOKEN; 
    const owner = 'sh4lu-z';
    const repo = 'sh4lu-z-web';
    const path = 'projects/md';

    try {
    
        const response = await fetch(`https://api.github.com/repos/${owner}/${repo}/contents/${path}`, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Accept': 'application/vnd.github.v3+json'
            }
        });

        if (!response.ok) {
            throw new Error('GitHub API Error');
        }

        const data = await response.json();
        

        const mdFiles = data
            .filter(file => file.name.endsWith('.md'))
            .map(file => file.name);

        return res.status(200).json(mdFiles);

    } catch (error) {
        console.error('API Error:', error);
        return res.status(500).json({ error: 'Failed to fetch files' });
    }
}
