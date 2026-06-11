const fs = require('fs');
const https = require('https');

const screens = [
    { name: 'Dashboard', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzAwMDY1M2QwZjJmNDQzODIwNTc2MzFmMzVkM2FhMmUzEgsSBxC757nnzAwYAZIBIwoKcHJvamVjdF9pZBIVQhM4OTI3NzUyNDgzNTEzOTY3NTE5&filename=&opi=89354086' },
    { name: 'Exercise Library', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzAwMDY1M2QwZjMyZDEyNjkwN2M0ZTA0NzQ2MDU4MWUxEgsSBxC757nnzAwYAZIBIwoKcHJvamVjdF9pZBIVQhM4OTI3NzUyNDgzNTEzOTY3NTE5&filename=&opi=89354086' },
    { name: 'Advanced Analytics', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzAwMDY1M2QwZjM1Zjg4YWYwMWE2MmQyYWE2MmNmNTE4EgsSBxC757nnzAwYAZIBIwoKcHJvamVjdF9pZBIVQhM4OTI3NzUyNDgzNTEzOTY3NTE5&filename=&opi=89354086' },
    { name: 'Recovery Hub', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzAwMDY1M2QwZjMzZWM4YzIwOTM0ZjI3MDY0MjdiZWIwEgsSBxC757nnzAwYAZIBIwoKcHJvamVjdF9pZBIVQhM4OTI3NzUyNDgzNTEzOTY3NTE5&filename=&opi=89354086' },
    { name: 'Profile', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzAwMDY1M2QwZjMwNmNlZTIwMzM4NGVkM2ExMzkzYmU5EgsSBxC757nnzAwYAZIBIwoKcHJvamVjdF9pZBIVQhM4OTI3NzUyNDgzNTEzOTY3NTE5&filename=&opi=89354086' },
    { name: 'AI Coach', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzAwMDY1M2QwZjM3ZTA1ZmYwMWE2MmQwMDEwMmE1YmZiEgsSBxC757nnzAwYAZIBIwoKcHJvamVjdF9pZBIVQhM4OTI3NzUyNDgzNTEzOTY3NTE5&filename=&opi=89354086' },
    { name: 'Nutrition Hub', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzAwMDY1M2QwZjM4YzhhY2QwN2M0ZTA0NzQ2MDU4MWUxEgsSBxC757nnzAwYAZIBIwoKcHJvamVjdF9pZBIVQhM4OTI3NzUyNDgzNTEzOTY3NTE5&filename=&opi=89354086' },
    { name: 'Settings', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzAwMDY1M2NmMjUyOTE1ZGUwMzc0OTk3Y2Q0MDJiNTVlEgsSBxC757nnzAwYAZIBIwoKcHJvamVjdF9pZBIVQhM4OTI3NzUyNDgzNTEzOTY3NTE5&filename=&opi=89354086' }
];

function downloadFile(url) {
    return new Promise((resolve, reject) => {
        https.get(url, (res) => {
            let data = '';
            res.on('data', (chunk) => data += chunk);
            res.on('end', () => resolve(data));
        }).on('error', reject);
    });
}

async function run() {
    let allStyles = new Set();
    let twConfig = null;

    for (const screen of screens) {
        console.log(`Downloading ${screen.name}...`);
        const html = await downloadFile(screen.url);
        
        // Extract style block
        const styleMatch = html.match(/<style>([\s\S]*?)<\/style>/i);
        if (styleMatch) {
            allStyles.add(styleMatch[1].trim());
        }

        // Extract tailwind config properly
        if (!twConfig) {
            const twMatch = html.match(/<script id="tailwind-config">([\s\S]*?)<\/script>/i);
            if (twMatch) {
                twConfig = twMatch[1];
            }
        }
    }

    fs.writeFileSync('extracted-styles.css', Array.from(allStyles).join('\n\n/* --- Next Screen --- */\n\n'));
    fs.writeFileSync('extracted-tw-config.json', twConfig || '{}');
    console.log('Extraction complete.');
}

run().catch(console.error);
