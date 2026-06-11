const fs = require('fs');
const path = require('path');
const https = require('https');

const screens = [
    {
        name: 'Dashboard',
        route: 'app/page.tsx',
        url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzAwMDY1M2QwZjJmNDQzODIwNTc2MzFmMzVkM2FhMmUzEgsSBxC757nnzAwYAZIBIwoKcHJvamVjdF9pZBIVQhM4OTI3NzUyNDgzNTEzOTY3NTE5&filename=&opi=89354086'
    },
    {
        name: 'Exercise Library',
        route: 'app/exercise-library/page.tsx',
        url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzAwMDY1M2QwZjMyZDEyNjkwN2M0ZTA0NzQ2MDU4MWUxEgsSBxC757nnzAwYAZIBIwoKcHJvamVjdF9pZBIVQhM4OTI3NzUyNDgzNTEzOTY3NTE5&filename=&opi=89354086'
    },
    {
        name: 'Advanced Analytics',
        route: 'app/advanced-analytics/page.tsx',
        url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzAwMDY1M2QwZjM1Zjg4YWYwMWE2MmQyYWE2MmNmNTE4EgsSBxC757nnzAwYAZIBIwoKcHJvamVjdF9pZBIVQhM4OTI3NzUyNDgzNTEzOTY3NTE5&filename=&opi=89354086'
    },
    {
        name: 'Recovery Hub',
        route: 'app/recovery-hub/page.tsx',
        url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzAwMDY1M2QwZjMzZWM4YzIwOTM0ZjI3MDY0MjdiZWIwEgsSBxC757nnzAwYAZIBIwoKcHJvamVjdF9pZBIVQhM4OTI3NzUyNDgzNTEzOTY3NTE5&filename=&opi=89354086'
    },
    {
        name: 'Profile',
        route: 'app/profile/page.tsx',
        url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzAwMDY1M2QwZjMwNmNlZTIwMzM4NGVkM2ExMzkzYmU5EgsSBxC757nnzAwYAZIBIwoKcHJvamVjdF9pZBIVQhM4OTI3NzUyNDgzNTEzOTY3NTE5&filename=&opi=89354086'
    },
    {
        name: 'AI Coach',
        route: 'app/ai-coach/page.tsx',
        url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzAwMDY1M2QwZjM3ZTA1ZmYwMWE2MmQwMDEwMmE1YmZiEgsSBxC757nnzAwYAZIBIwoKcHJvamVjdF9pZBIVQhM4OTI3NzUyNDgzNTEzOTY3NTE5&filename=&opi=89354086'
    },
    {
        name: 'Nutrition Hub',
        route: 'app/nutrition-hub/page.tsx',
        url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzAwMDY1M2QwZjM4YzhhY2QwN2M0ZTA0NzQ2MDU4MWUxEgsSBxC757nnzAwYAZIBIwoKcHJvamVjdF9pZBIVQhM4OTI3NzUyNDgzNTEzOTY3NTE5&filename=&opi=89354086'
    },
    {
        name: 'Settings',
        route: 'app/settings/page.tsx',
        url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzAwMDY1M2NmMjUyOTE1ZGUwMzc0OTk3Y2Q0MDJiNTVlEgsSBxC757nnzAwYAZIBIwoKcHJvamVjdF9pZBIVQhM4OTI3NzUyNDgzNTEzOTY3NTE5&filename=&opi=89354086'
    }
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

function camelize(str) {
    return str.replace(/-([a-z])/g, function (g) { return g[1].toUpperCase(); });
}

function htmlToJsxStyle(styleString) {
    if (!styleString) return '{}';
    const styleObj = {};
    styleString.split(';').forEach(s => {
        if (!s.trim()) return;
        const [key, value] = s.split(':');
        if (key && value) {
            let camelKey = key.trim();
            if (camelKey.startsWith('--')) {
                // leave CSS variables as is
            } else {
                camelKey = camelize(camelKey);
            }
            let val = value.trim();
            if (val.includes('&quot;')) {
                val = val.replace(/&quot;/g, "'");
            }
            styleObj[camelKey] = val;
        }
    });
    return JSON.stringify(styleObj);
}

function processHtml(html, name) {
    // extract body
    const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
    let body = bodyMatch ? bodyMatch[1] : html;

    // remove script tags
    body = body.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');

    // remove HTML comments
    body = body.replace(/<!--[\s\S]*?-->/g, '');

    // replace class= with className=
    body = body.replace(/class="/g, 'className="');
    
    // self-closing tags
    const selfClosingTags = ['img', 'input', 'br', 'hr', 'path', 'rect', 'circle'];
    selfClosingTags.forEach(tag => {
        const regex = new RegExp(`<${tag}([^>]*?)(?<!/)>`, 'gi');
        body = body.replace(regex, `<${tag}$1 />`);
        // remove orphaned closing tags if they existed
        const closeRegex = new RegExp(`</${tag}>`, 'gi');
        body = body.replace(closeRegex, '');
    });

    // convert SVG attributes
    const svgAttrs = {
        'fill-opacity': 'fillOpacity',
        'stroke-width': 'strokeWidth',
        'stroke-dasharray': 'strokeDasharray',
        'stroke-linecap': 'strokeLinecap',
        'stroke-linejoin': 'strokeLinejoin'
    };
    for (const [k, v] of Object.entries(svgAttrs)) {
        body = body.replace(new RegExp(`\\s${k}=`, 'g'), ` ${v}=`);
    }

    // fix boolean attributes
    body = body.replace(/checked=""/g, 'defaultChecked');
    body = body.replace(/selected=""/g, 'defaultValue');
    body = body.replace(/required=""/g, 'required');

    // convert style="..." to style={{...}}
    body = body.replace(/style="([^"]*)"/g, (match, p1) => {
        const reactStyle = htmlToJsxStyle(p1);
        return `style={${reactStyle} as React.CSSProperties}`;
    });

    // Replace onclick
    body = body.replace(/onclick="([^"]*)"/g, '');

    // Wrap in component
    return `
export default function ${name.replace(/\s+/g, '')}Page() {
    return (
        <>
            ${body}
        </>
    );
}
`;
}

async function run() {
    for (const screen of screens) {
        console.log(`Downloading ${screen.name}...`);
        const html = await downloadFile(screen.url);
        const jsx = processHtml(html, screen.name);
        
        const dir = path.dirname(path.join(__dirname, screen.route));
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }

        fs.writeFileSync(path.join(__dirname, screen.route), jsx);
        console.log(`Saved ${screen.name} to ${screen.route}`);
    }
}

run().catch(console.error);
