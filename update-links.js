const fs = require('fs');
const path = require('path');

const ROUTE_MAP = {
    'SCREEN_39': '/',
    'SCREEN_43': '/exercise-library', // Mapped to exercise-library as there is no workouts route
    'SCREEN_11': '/exercise-library',
    'SCREEN_5': '/ai-coach',
    'SCREEN_12': '/nutrition-hub',
    'SCREEN_7': '/advanced-analytics',
    'SCREEN_41': '/recovery-hub',
    'SCREEN_35': '/profile',
    'SCREEN_15': '/settings',
    'SCREEN_14': '/settings'
};

function walkDir(dir, callback) {
    fs.readdirSync(dir).forEach(f => {
        let dirPath = path.join(dir, f);
        let isDirectory = fs.statSync(dirPath).isDirectory();
        isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
    });
}

function updateLinks(filePath) {
    if (!filePath.endsWith('.tsx') || filePath.includes('layout.tsx')) return;
    
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Check if file has any <a> tags or SCREEN data
    if (!content.includes('<a ') && !content.includes('SCREEN_')) return;

    let hasLinkImport = content.includes('next/link');
    if (!hasLinkImport) {
        // Find the first line after imports or at the top
        content = "import Link from 'next/link';\n" + content;
    }

    // Replace hrefs
    content = content.replace(/href="\{\{DATA:SCREEN:(SCREEN_\d+)\}\}"/g, (match, screenId) => {
        return `href="${ROUTE_MAP[screenId] || '/'}"`;
    });

    // Replace any empty hrefs or href="#"
    content = content.replace(/href=""/g, 'href="/"');
    content = content.replace(/href="#"/g, 'href="/"');

    // Replace <a ...> and </a> with <Link ...> and </Link>
    content = content.replace(/<a\b/g, '<Link');
    content = content.replace(/<\/a>/g, '</Link>');

    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated ${filePath}`);
}

walkDir(path.join(__dirname, 'app'), updateLinks);
