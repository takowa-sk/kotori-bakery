/* eslint-disable */
const fs = require('fs');
const path = require('path');
const https = require('https');

const images = {
    'menu-croissant.jpg': 'PyI2jkhEkcw',
    'menu-chocolat.jpg': 'XDS-YmjUUvY',
    'menu-baguette.jpg': 'KQLmXMyu8Sw',
    'menu-campagne.jpg': 'NPYmhef4kX4',
    'menu-epi.jpg': 'kU7TkW9FIJY',
    'menu-mentai.jpg': 'fT5EYbmJlMU',
    'menu-quiche.jpg': 'Jw4rKiZFiSM',
    'menu-raisin.jpg': 'iAR6BklhOw0',
    'menu-brioche.jpg': 'co6DpsQwxBA',
    'menu-danish.jpg': 'M5XHo05kO78',
    'menu-rustic.jpg': 'H_PXix_4Bwc',
    'menu-espresso.jpg': 'Va27HzSM_Ik',
    'menu-latte.jpg': 'vomfPXp10gU',
    'menu-drip.jpg': '5UTIupnXzfQ',
    'story-wheat.jpg': 'AlYVeeetWug',
    'story-paris-detail.jpg': 'snEAdng3WUQ',
};

const outputDir = path.join(__dirname, '..', 'public', 'images');

if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

function download(url, filePath, maxRedirects = 5) {
    return new Promise((resolve, reject) => {
        if (maxRedirects < 0) return reject(new Error('Too many redirects'));
        const opts = {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36',
                'Accept': 'image/jpeg,image/webp,image/*,*/*;q=0.8',
            },
        };
        https.get(url, opts, (response) => {
            if ([301, 302, 303, 307, 308].includes(response.statusCode)) {
                response.resume();
                const next = response.headers.location;
                if (!next) return reject(new Error('Redirect with no Location'));
                return resolve(download(next, filePath, maxRedirects - 1));
            }
            if (response.statusCode !== 200) {
                response.resume();
                return reject(new Error(`HTTP ${response.statusCode}`));
            }
            const file = fs.createWriteStream(filePath);
            response.pipe(file);
            file.on('finish', () => { file.close(); resolve(); });
            file.on('error', reject);
        }).on('error', reject);
    });
}

(async () => {
    const entries = Object.entries(images);
    let ok = 0, fail = 0;
    for (const [name, id] of entries) {
        const url = `https://unsplash.com/photos/${id}/download?w=1600`;
        const filePath = path.join(outputDir, name);
        try {
            await download(url, filePath);
            const sz = fs.statSync(filePath).size;
            console.log(`OK  ${name} (${(sz/1024).toFixed(0)} KB)`);
            ok++;
        } catch (e) {
            console.error(`FAIL ${name} (id=${id}): ${e.message}`);
            try { fs.unlinkSync(filePath); } catch {}
            fail++;
        }
    }
    console.log(`\nSummary: ${ok} ok, ${fail} fail / ${entries.length} total`);
})();
