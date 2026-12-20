const fs = require('node:fs/promises');
const path = require('node:path');
const { spawn } = require('node:child_process');
const { setTimeout: delay } = require('node:timers/promises');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
const outputDirectory = path.join(root, 'assets', 'showcase');
const manifestPath = path.join(outputDirectory, 'samples.json');
const fontOptions = [
    'Arial, sans-serif',
    'Impact, Haettenschweiler, sans-serif',
    'Georgia, serif',
    "'Trebuchet MS', sans-serif"
];
const presets = ['sunset', 'ocean', 'mono', 'neon', 'rose', 'forest', 'midnight'];
const imageNames = ['mountain', 'night-sky', 'lake', 'sunset', 'forest'];
const palettes = [
    ['#ffb25b', '#fc5d8d'],
    ['#56d8e8', '#4477ff'],
    ['#f3eee1', '#a8a29e'],
    ['#a78bfa', '#f472b6'],
    ['#ffa3c7', '#f8d68b'],
    ['#99e3b2', '#b6d16b'],
    ['#ffd773', '#f08c62']
];

const groups = [
    {
        category: 'wallpaper',
        mode: 'behind',
        items: [
            ['Aurora Hours', 'AFTERGLOW', 'A photo-filled title with a cool dusk palette.'],
            ['Cold Front', 'ALPINE', 'Layered lettering over a deep winter photograph.'],
            ['Cloud Atlas', 'BEYOND', 'A soft gradient treatment with generous breathing room.'],
            ['Wild Bloom', 'WILDFLOWER', 'Warm split colors and a full-bleed forest photo.'],
            ['Blue Hour', 'BLUE HOUR', 'Image lettering over a transparent canvas.'],
            ['Daybreak', 'RISE', 'A vivid two-color title over the morning sky.'],
            ['Dark Matter', 'ORBIT', 'A gradient title with a subtle outline and shadow.'],
            ['Field Notes', 'GROW', 'Photo-filled letters with a solid color surround.'],
            ['Night Swim', 'AFTER DARK', 'A crisp title with a bold dark outline.'],
            ['Slow Sunday', 'PAUSE', 'A soft, centered image-mask composition.'],
            ['Sun Chaser', 'GOLDEN', 'A warm photo blended through the type.'],
            ['Driftwood', 'DRIFT', 'A split-color title over a lake at dusk.'],
            ['Moon Garden', 'NOCTURNE', 'A transparent image-fill export for layered use.'],
            ['High Tide', 'TIDELINE', 'A framed photo and high-contrast lettering.'],
            ['Still Point', 'BE HERE', 'Oversized text with precise vertical placement.'],
            ['Daydream', 'DREAM BIG', 'A bright gradient background and classic serif.'],
            ['Solo', 'FOCUS', 'A minimal photo composition with wide letter spacing.']
        ]
    },
    {
        category: 'logo',
        mode: 'logo',
        items: [
            ['Nova Studio', 'NOVA', 'Transparent gradient wordmark with a soft shadow.'],
            ['Sora Supply', 'SORA', 'Clean split-color wordmark in a square format.'],
            ['Form & Field', 'FORM', 'Minimal serif mark with generous spacing.'],
            ['Koda Works', 'KODA', 'Bold outlined lettering on a transparent canvas.'],
            ['Aura Objects', 'AURA', 'Warm gradient wordmark on a dark field.'],
            ['Beam Audio', 'BEAM', 'Bright split-color lettering with a soft shadow.'],
            ['Fable Paper', 'FABLE', 'Editorial serif lettering with a transparent PNG.'],
            ['Mint & Moss', 'MINT', 'A fresh, rounded wordmark on a light solid field.'],
            ['Alto House', 'ALTO', 'Large classic lettering with a restrained outline.'],
            ['Luma Studio', 'LUMA', 'Smooth color gradient on a transparent background.'],
            ['Coast Club', 'COAST', 'Wide, spaced lettering in an ocean palette.'],
            ['Glow Theory', 'GLOW', 'High-energy colors with a layered shadow.'],
            ['Vanta Goods', 'VANTA', 'A monochrome mark with strong contrast.'],
            ['Noir Atelier', 'NOIR', 'Classic serif lettering with a tight silhouette.'],
            ['Kindred Co.', 'KINDRED', 'Soft split colors with a delicate shadow.'],
            ['Cove Living', 'COVE', 'A simple outline-and-fill wordmark.'],
            ['Pulse Lab', 'PULSE', 'Compact gradient lettering on a saturated field.']
        ]
    },
    {
        category: 'banner',
        mode: 'banner',
        items: [
            ['Frame by Frame', 'FRAME BY FRAME', 'Filmmaking, color, and a subtitle layer.'],
            ['Sound & Vision', 'SOUND & VISION', 'An image-backed creator channel header.'],
            ['The Good Edit', 'THE GOOD EDIT', 'A bold title with a clean banner hierarchy.'],
            ['Peak Season', 'PEAK SEASON', 'Outdoor imagery and a warm color split.'],
            ['Orbit Radio', 'ORBIT RADIO', 'A moody music channel with a gradient title.'],
            ['Sunday Kitchen', 'SUNDAY KITCHEN', 'A bright editorial banner with a subtitle.'],
            ['Studio Bloom', 'STUDIO BLOOM', 'A rose-toned image with a balanced title.'],
            ['Build in Public', 'BUILD / SHIP', 'High-contrast typography and supporting copy.'],
            ['Ocean Signal', 'OCEAN SIGNAL', 'Deep blue tones with a clean image blend.'],
            ['Tiny Planet', 'TINY PLANET', 'A centered title, photo, and subtitle layer.'],
            ['Night Shift', 'NIGHT SHIFT', 'Dark imagery with an electric gradient fill.'],
            ['The Slow Craft', 'SLOW CRAFT', 'A restrained serif treatment over a landscape.'],
            ['Wild Standard', 'WILD STANDARD', 'An oversized title with outlined lettering.'],
            ['Open Roads', 'OPEN ROADS', 'A warm, cinematic image-backed banner.'],
            ['Garden State', 'GARDEN STATE', 'A calm green title with a supporting line.'],
            ['New Frequency', 'NEW FREQUENCY', 'A vivid creator banner with multiple text layers.']
        ]
    }
];

function buildSamples() {
    let sampleNumber = 0;
    return groups.flatMap((group, groupIndex) => group.items.map((item, index) => {
        const id = String(++sampleNumber).padStart(3, '0');
        const palette = group.category === 'logo' && index === 0
            ? ['#ffd773', '#f05d83']
            : palettes[(index + groupIndex * 2) % palettes.length];
        const fillModes = ['gradient', 'split', 'solid', 'gradient', 'split'];
        const useImage = group.category === 'wallpaper'
            ? index % 4 !== 2 && index % 5 !== 4
            : group.category === 'banner'
                ? index % 5 < 3
                : index % 6 === 4;
        const transparent = group.category === 'logo' && index % 3 !== 1;
        const background = group.category === 'wallpaper'
            ? (index % 4 === 2 ? 'gradient' : 'image')
            : group.category === 'logo'
                ? (transparent ? 'transparent' : index % 2 === 0 ? 'gradient' : useImage ? 'image' : 'solid')
                : (useImage ? 'image' : index % 2 === 0 ? 'gradient' : 'solid');
        const mask = group.category === 'wallpaper' && index % 4 !== 1;
        const outsideMode = index % 4 === 2 ? 'transparent' : index % 4 === 1 ? 'solid' : 'gradient';
        const imageIndex = index % imageNames.length;
        const fontIndex = (index + groupIndex) % fontOptions.length;
        const fillMode = group.category === 'logo' && index === 0
            ? 'gradient'
            : fillModes[(index + groupIndex) % fillModes.length];
        const strokeWidth = index % 5 === 3 ? 5 : index % 4 === 0 ? 2 : 0;
        const shadowBlur = index % 4 === 1 ? 20 : index % 3 === 0 ? 12 : 5;
        const subtitle = group.category === 'banner' && index % 2 === 0
            ? ['CREATIVE STORIES • NEW EPISODES', 'DESIGN, MAKE, REPEAT', 'FRESH IDEAS EVERY WEEK'][index % 3]
            : '';
        const extraText = group.category === 'logo' && index % 6 === 2
            ? 'EST. 2026'
            : group.category === 'banner' && index % 5 === 3
                ? 'NEW VIDEOS EVERY WEEK'
                : '';
        const features = new Set([
            fillMode === 'split' ? 'Two-color split' : fillMode === 'gradient' ? 'Gradient text' : 'Solid text',
            fontIndex === 2 ? 'Serif type' : fontIndex === 1 ? 'Display type' : fontIndex === 3 ? 'Rounded type' : 'Sans type',
            strokeWidth > 0 ? 'Text outline' : 'Soft shadow',
            mask
                ? `${outsideMode} outside text`
                : background === 'image'
                    ? `${imageNames[imageIndex]} photo`
                    : background === 'gradient'
                        ? 'Gradient canvas'
                        : background === 'transparent'
                            ? 'Transparent PNG'
                            : 'Solid canvas'
        ]);
        if (group.category === 'wallpaper' && mask) {
            features.add('Image-filled text');
            features.add('Image opacity control');
        }
        if (group.category === 'wallpaper' && !mask) {
            features.add(`${['Normal', 'Screen', 'Overlay', 'Multiply', 'Hard Light'][index % 5]} photo blend`);
        }
        if (group.category === 'banner') {
            features.add('2560 × 1440 banner');
            features.add(subtitle ? 'Title + subtitle layers' : 'Safe-area-ready layout');
        }
        if (group.category === 'logo') {
            features.add('1024 × 1024 wordmark');
            if (background === 'transparent') {
                features.add('Transparent background');
            }
        }
        if (extraText) {
            features.add('Multiple text layers');
        }
        if (index % 3 === 1) {
            features.add('Custom image framing');
        }
        if (index % 4 === 2) {
            features.add('Precise text placement');
        }
        if (index % 5 === 0) {
            features.add('Letter spacing');
        }
        if (sampleNumber % 7 === 0) {
            features.add('Text opacity');
        }
        if (group.category === 'wallpaper' && mask && outsideMode === 'transparent') {
            features.add('Transparent PNG');
        }

        const transparentMask = group.category === 'wallpaper' && mask && outsideMode === 'transparent';
        const exportFormat = transparent || transparentMask ? 'image/png' : 'image/jpeg';
        return {
            id,
            name: item[0],
            text: item[1],
            description: item[2],
            category: group.category,
            mode: group.mode,
            preset: presets[(index + groupIndex) % presets.length],
            font: fontOptions[fontIndex],
            imageIndex,
            background,
            backgroundColor: ['#0a1426', '#132033', '#1b1234', '#10271f', '#29132b', '#112535'][index % 6],
            colorOne: palette[0],
            colorTwo: palette[1],
            fillMode,
            textOpacity: [100, 92, 86, 96, 100][index % 5],
            imageBlend: (index % 5) + 1,
            imageX: [50, 42, 63, 55, 37][index % 5],
            imageY: [48, 36, 58, 68, 44][index % 5],
            imageZoom: [1, 1.2, 1.5, 1.1, 1.35][index % 5],
            imageMask: mask,
            maskBackground: outsideMode,
            maskBackgroundColor: '#101a32',
            maskOpacity: [100, 78, 92, 65, 88][index % 5],
            strokeWidth,
            strokeColor: '#08111f',
            shadow: true,
            shadowBlur,
            letterSpacing: [-2, 1, 5, -4, 8][index % 5],
            positionX: [50, 48, 52, 50, 46][index % 5],
            positionY: group.category === 'wallpaper' ? [50, 43, 55, 48, 59][index % 5] : 50,
            subtitle,
            extraText,
            exportFormat,
            features: Array.from(features),
            alt: `${group.category === 'banner' ? 'YouTube banner' : group.category === 'logo' ? 'Text logo' : 'Wallpaper'} sample "${item[1]}" with ${Array.from(features).slice(0, 3).join(', ').toLowerCase()}.`,
            file: group.category === 'logo' && index === 0
                ? 'examples/textbi-logo-nova.png'
                : `showcase/sample-${id}.${exportFormat === 'image/png' ? 'png' : 'jpg'}`
        };
    }));
}

async function setRange(page, selector, value) {
    await page.locator(selector).evaluate((element, nextValue) => {
        element.value = String(nextValue);
        element.dispatchEvent(new Event('input', { bubbles: true }));
    }, value);
}

async function setColor(page, selector, value) {
    await page.locator(selector).evaluate((element, nextValue) => {
        element.value = nextValue;
        element.dispatchEvent(new Event('input', { bubbles: true }));
        element.dispatchEvent(new Event('change', { bubbles: true }));
    }, value);
}

async function configureSample(page, sample) {
    await page.locator(`#mode${sample.category === 'wallpaper' ? 'Behind' : sample.category === 'logo' ? 'Logo' : 'Banner'}`).click();
    if (sample.category !== 'wallpaper') {
        await page.locator(`.design-preset[data-preset="${sample.preset}"]`).click();
    }
    const sampleImage = page.locator('.sample-images .sample-img').nth(sample.imageIndex);
    await sampleImage.click();
    await page.waitForFunction(() => {
        const status = document.querySelector('#editorStatus').textContent;
        return status === 'Background image ready.' || status.includes('This sample image cannot be exported');
    }, null, { timeout: 30000 });
    const imageStatus = await page.locator('#editorStatus').textContent();
    const imageReady = await page.locator('#uploadedImage').evaluate((image) => image.complete && image.naturalWidth > 0);
    if (imageStatus !== 'Background image ready.' || !imageReady) {
        throw new Error(`Could not load sample image ${sample.imageIndex + 1}: ${imageStatus}`);
    }

    await page.locator('#textInput').fill(sample.text);
    await page.locator('#applyText').click();
    await page.locator('#fontFamily').selectOption({ label: sample.font === fontOptions[0] ? 'Modern sans' : sample.font === fontOptions[1] ? 'Heavy display' : sample.font === fontOptions[2] ? 'Classic serif' : 'Rounded sans' });
    await page.locator('#color1Hex').fill(sample.colorOne);
    await page.locator('#color1Hex').dispatchEvent('change');
    await page.locator('#color2Hex').fill(sample.colorTwo);
    await page.locator('#color2Hex').dispatchEvent('change');
    await page.locator('#layerFillMode').selectOption(sample.fillMode);
    await setColor(page, '#layerFillColor', sample.colorOne);
    await setColor(page, '#layerGradientEnd', sample.colorTwo);
    await page.locator('#layerFillMode').selectOption(sample.fillMode);
    const canvasTextWidth = sample.category === 'banner' ? 410 : 420;
    const adaptiveTextSize = Math.min(150, Math.floor(canvasTextWidth / (sample.text.length * 0.64)));
    await setRange(page, '#textSize', Math.max(28, adaptiveTextSize));
    await setRange(page, '#textOpacity', sample.textOpacity);
    await setRange(page, '#layerStrokeWidth', sample.strokeWidth);
    await setColor(page, '#layerStrokeColor', sample.strokeColor);
    await setRange(page, '#layerShadowBlur', sample.shadowBlur);
    await setRange(page, '#layerLetterSpacing', sample.letterSpacing);
    await setRange(page, '#layerPositionXSlider', sample.positionX);
    await setRange(page, '#layerPositionYSlider', sample.positionY);
    await setRange(page, '#blendMode', sample.imageBlend);
    await setRange(page, '#imagePositionX', sample.imageX);
    await setRange(page, '#imagePositionY', sample.imageY);
    await setRange(page, '#imageZoom', sample.imageZoom);

    if (sample.category === 'wallpaper') {
        const maskControl = page.locator('#wallpaperImageTextMask');
        if (sample.imageMask) {
            await maskControl.check();
            await page.locator('#wallpaperMaskBackgroundMode').selectOption(sample.maskBackground);
            await setRange(page, '#wallpaperMaskImageOpacity', sample.maskOpacity);
            await setColor(page, '#wallpaperMaskBackgroundColor', sample.maskBackgroundColor);
        } else {
            await maskControl.uncheck();
        }
    } else {
        await page.locator('#backgroundMode').selectOption(sample.background);
    }
    await setColor(page, '#backgroundColor', sample.backgroundColor);

    if (sample.subtitle || sample.extraText) {
        const label = sample.subtitle || sample.extraText;
        const addButton = sample.subtitle ? '#addSubtitleLayerBtn' : '#addTextLayerBtn';
        await page.locator(addButton).click();
        await page.locator('#textInput').fill(label);
        await page.locator('#applyText').click();
        await page.locator('#fontFamily').selectOption({ label: sample.category === 'banner' ? 'Modern sans' : 'Classic serif' });
        const supportTextSize = Math.max(20, Math.min(42, Math.floor(340 / (label.length * 0.62))));
        await setRange(page, '#textSize', supportTextSize);
        await setRange(page, '#layerPositionXSlider', 50);
        await setRange(page, '#layerPositionYSlider', sample.subtitle ? 70 : 82);
        await setRange(page, '#layerShadowBlur', 10);
    }

    await page.locator('#downloadBtn').click();
    await page.waitForFunction(() => {
        const image = document.querySelector('#exportPreview');
        return image && image.complete && image.naturalWidth > 0;
    }, null, { timeout: 30000 });
    if (sample.exportFormat === 'image/jpeg') {
        await page.locator('#exportFormat').selectOption(sample.exportFormat);
        await page.waitForFunction(() => document.querySelector('#editorStatus').textContent.startsWith('JPEG preview ready'));
    }
    const exported = await page.locator('#exportPreview').evaluate(async (image, format) => {
        let blob = await fetch(image.src).then((response) => response.blob());
        if (format === 'image/jpeg') {
            const bitmap = await createImageBitmap(blob);
            const canvas = document.createElement('canvas');
            canvas.width = bitmap.width;
            canvas.height = bitmap.height;
            canvas.getContext('2d').drawImage(bitmap, 0, 0);
            blob = await new Promise((resolve, reject) => {
                canvas.toBlob((result) => result ? resolve(result) : reject(new Error('Could not optimize JPEG sample.')), 'image/jpeg', 0.84);
            });
            bitmap.close();
        }
        const buffer = await blob.arrayBuffer();
        let binary = '';
        const bytes = new Uint8Array(buffer);
        for (let offset = 0; offset < bytes.length; offset += 0x8000) {
            binary += String.fromCharCode(...bytes.subarray(offset, Math.min(offset + 0x8000, bytes.length)));
        }
        return {
            mime: blob.type,
            width: image.naturalWidth,
            height: image.naturalHeight,
            base64: btoa(binary)
        };
    }, sample.exportFormat);
    if (exported.mime !== sample.exportFormat) {
        throw new Error(`${sample.id} exported ${exported.mime}; expected ${sample.exportFormat}`);
    }
    return exported;
}

async function main() {
    const samples = buildSamples();
    const limitArgument = process.argv.find((argument) => argument.startsWith('--limit='));
    const limit = limitArgument ? Number(limitArgument.slice('--limit='.length)) : samples.length;
    const startArgument = process.argv.find((argument) => argument.startsWith('--start='));
    const start = startArgument ? Number(startArgument.slice('--start='.length)) - 1 : 0;
    const server = spawn(process.execPath, ['tests/server.cjs'], {
        cwd: root,
        env: { ...process.env, PORT: '43174' },
        stdio: 'ignore'
    });

    let browser;
    try {
        let serverReady = false;
        for (let attempt = 0; attempt < 80; attempt += 1) {
            try {
                const response = await fetch('http://127.0.0.1:43174/');
                if (response.ok) {
                    serverReady = true;
                    break;
                }
            } catch {
                await delay(250);
            }
        }
        if (!serverReady) {
            throw new Error('The local TextBI server did not start on port 43174.');
        }

        browser = await chromium.launch({ headless: true });
        const context = await browser.newContext({
            viewport: { width: 1440, height: 1100 },
            deviceScaleFactor: 1
        });
        await context.addInitScript(() => {
            Object.defineProperty(window.screen, 'width', { configurable: true, value: 720 });
            Object.defineProperty(window.screen, 'height', { configurable: true, value: 1280 });
        });
        const page = await context.newPage();
        page.on('dialog', (dialog) => dialog.accept());
        await page.goto('http://127.0.0.1:43174/?mode=wallpaper', { waitUntil: 'domcontentloaded' });
        await page.locator('#uploadedImage').waitFor({ state: 'visible' });

        await fs.mkdir(outputDirectory, { recursive: true });
        await fs.writeFile(manifestPath, `${JSON.stringify(samples, null, 2)}\n`);
        for (const sample of samples.slice(start, start + limit)) {
            if (sample.file.startsWith('examples/')) {
                sample.width = 1024;
                sample.height = 1024;
                console.log(`${sample.id}/50 logo: ${sample.name} (using the featured TextBI gradient export)`);
                continue;
            }
            await page.locator('#newProjectBtn').click();
            await page.waitForFunction(() => !document.querySelector('#newProjectBtn').disabled);
            const exported = await configureSample(page, sample);
            const target = path.join(root, 'assets', sample.file);
            await fs.writeFile(target, Buffer.from(exported.base64, 'base64'));
            sample.width = exported.width;
            sample.height = exported.height;
            console.log(`${sample.id}/50 ${sample.category}: ${sample.name} (${exported.width}×${exported.height}, ${Math.round(Buffer.from(exported.base64, 'base64').length / 1024)} KB)`);
            await page.locator('#cancelExportBtn').click();
        }

        await fs.writeFile(manifestPath, `${JSON.stringify(samples, null, 2)}\n`);
        await context.close();
    } finally {
        if (browser) {
            await browser.close();
        }
        server.kill();
    }
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
