const fs = require('fs');
const path = require('path');

const videoDir = 'c:\\Users\\animp\\OneDrive\\Documentos\\progracacion\\diccionario_lsc\\LSC_videos';
const files = fs.readdirSync(videoDir);

const data = files
    .filter(file => file.endsWith('.mp4'))
    .map(file => {
        // Extract word: everything before " - Lengua de señas colombiana"
        const wordMatch = file.match(/^(.*?) - Lengua de señas colombiana/);
        const word = wordMatch ? wordMatch[1] : file.replace('.mp4', '');
        return { word, file };
    });

const content = `export const dictionaryData = ${JSON.stringify(data, null, 4)};`;
fs.writeFileSync('c:\\Users\\animp\\OneDrive\\Documentos\\progracacion\\diccionario_lsc\\data.js', content);
console.log(`Generated data.js with ${data.length} entries.`);
