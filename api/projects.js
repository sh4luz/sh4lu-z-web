export default async function handler(req, res) {
    // 1. මේකට දත්ත එවන්න පුළුවන් 'POST' ක්‍රමයෙන් විතරයි
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method Not Allowed' });
    }

    // 2. Frontend එකෙන් එවන දත්ත ටික වෙන් කරගැනීම
    const { password, name, image, tech, link, content } = req.body;

    // 3. Password එක හරියටම හරිද කියලා බලනවා (Vercel Environment Variables වලින්)
    if (password !== process.env.ADMIN_PASSWORD) {
        return res.status(401).json({ error: 'වැරදි Password එකක්! ඔයාට මේක කරන්න අවසර නෑ.' });
    }

    // 4. Project එකේ නමින් ෆයිල් එකේ නම හදාගන්නවා 
    // (උදා: "My New App" -> "my-new-app.md" විදිහට හිඩැස් වෙනුවට ඉරි කෑලි දාලා හැදෙනවා)
    const filename = name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.md';
    const filePath = `projects/md/${filename}`; // සේව් වෙන්න ඕන තැන

    // 5. Tech Stack එක Array එකක් විදිහට හදාගන්නවා
    const techString = JSON.stringify(tech || []);

    // 6. .md ෆයිල් එක ඇතුළට ලියවෙන්න ඕන Front-matter එක සහ අන්තර්ගතය එකතු කරනවා
    const markdownContent = `---
name: "${name}"
image: "${image}"
tech: ${techString}
link: "${link || ''}"
---

${content}`;

    // 7. GitHub API එකට යවන්න කලින් Content එක Base64 විදිහට Encode කරන්න ඕනෙ (ඒක GitHub නීතියක්)
    const base64Content = Buffer.from(markdownContent).toString('base64');

    // 8. GitHub ගිණුමේ විස්තර
    const githubToken = process.env.GITHUB_TOKEN; // Vercel එකේ සේව් කරපු Token එක
    const owner = 'sh4lu-z';
    const repo = 'sh4lu-z-web';

    try {
        // 9. GitHub API එක හරහා අලුත් ෆයිල් එක Push කිරීම
        const githubRes = await fetch(`https://api.github.com/repos/${owner}/${repo}/contents/${filePath}`, {
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${githubToken}`,
                'Content-Type': 'application/json',
                'Accept': 'application/vnd.github.v3+json'
            },
            body: JSON.stringify({
                message: `Auto-published project: ${name}`, // GitHub Commits වල පෙන්වන මැසේජ් එක
                content: base64Content,
                branch: 'main' // ඔයාගේ ප්‍රධාන බ්‍රාන්ච් එක
            })
        });

        const githubData = await githubRes.json();

        // ගිට්හබ් එකෙන් එරර් එකක් ආවොත් අල්ලගන්නවා
        if (!githubRes.ok) {
            throw new Error(githubData.message || 'GitHub එකට Push කරන්න බැරි වුණා!');
        }

        // 10. වැඩේ සාර්ථක නම් Frontend එකට "Success" කියලා යවනවා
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
