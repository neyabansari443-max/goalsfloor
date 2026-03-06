const fs = require('fs');
const path = require('path');

function processDir(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            processDir(fullPath);
        } else if (file === 'page.jsx') {
            const content = fs.readFileSync(fullPath, 'utf8');
            if (content.includes('"use client"') && content.includes('export const metadata')) {
                const metaMatch = content.match(/export const metadata = \{[\s\S]*?\};\n?/);
                if (metaMatch) {
                    const metaBlock = metaMatch[0];
                    const newClientContent = content.replace(metaMatch[0], '');

                    const clientPath = path.join(dir, 'ClientPage.jsx');
                    fs.writeFileSync(clientPath, newClientContent);

                    const pageContent = `${metaBlock}\nimport ClientPage from './ClientPage';\n\nexport default function Page(props) {\n    return <ClientPage {...props} />;\n}\n`;
                    fs.writeFileSync(fullPath, pageContent);
                    console.log('Fixed', fullPath);
                }
            }
        }
    }
}

processDir('./app');
