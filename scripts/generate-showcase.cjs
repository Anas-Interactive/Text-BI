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
const presetStyles = {
    sunset: { name: 'Sunset Glow', first: '#FF7A59', second: '#FBBF24', background: '#29132E', mode: 'gradient', font: fontOptions[1] },
    ocean: { name: 'Ocean Creator', first: '#67E8F9', second: '#A5B4FC', background: '#172554', mode: 'gradient', font: fontOptions[0] },
    mono: { name: 'Studio Mono', first: '#FFFFFF', second: '#CBD5E1', background: '#111827', mode: 'solid', font: fontOptions[2] },
    neon: { name: 'Neon Pulse', first: '#F0ABFC', second: '#67E8F9', background: '#17112E', mode: 'gradient', font: fontOptions[1] },
    rose: { name: 'Rose Quartz', first: '#F9A8D4', second: '#FDE68A', background: '#3B1832', mode: 'gradient', font: fontOptions[2] },
    forest: { name: 'Forest Light', first: '#BBF7D0', second: '#FDE68A', background: '#12352D', mode: 'gradient', font: fontOptions[3] },
    midnight: { name: 'Midnight Gold', first: '#FDE68A', second: '#FFFFFF', background: '#111827', mode: 'solid', font: fontOptions[0] }
};
const wallpaperPalettes = [
    ['#FFD700', '#00BFFF'],
    ['#FFF3B0', '#EF476F'],
    ['#F72585', '#FFFFFF'],
    ['#F28482', '#F7EDE2'],
    ['#6C3DFF', '#FF6B9E'],
    ['#A8DADC', '#457B9D'],
    ['#FFBE0B', '#FB5607'],
    ['#152238', '#FFE66D'],
    ['#F1C0E8', '#CFBFF7'],
    ['#FFD6A5', '#FDFFB6'],
    ['#E9C46A', '#2A9D8F'],
    ['#FFFFFF', '#FF6B6B'],
    ['#FF4D6D', '#F8F9FA'],
    ['#FFC6FF', '#BDE0FE'],
    ['#FCA311', '#E5E5E5'],
    ['#F4F1DE', '#E07A5F'],
    ['#CAF0F8', '#90E0EF'],
    ['#FFFFFF', '#FF4D6D'],
    ['#FFAFCC', '#A2D2FF'],
    ['#FFE66D', '#4ECDC4']
];
const customCreativePalettes = [
    ['#FF6B6B', '#FFE66D'],
    ['#A8DADC', '#F1FAEE'],
    ['#FFAFCC', '#BDE0FE'],
    ['#80ED99', '#FF9F1C'],
    ['#CDB4DB', '#FFC8DD'],
    ['#E0FBFC', '#EE6C4D'],
    ['#FFD166', '#06D6A0'],
    ['#F72585', '#B8F2E6'],
    ['#E9C46A', '#2A9D8F'],
    ['#F1FAEE', '#E63946'],
    ['#FFC6FF', '#BDE0FE'],
    ['#CAF0F8', '#FF6B6B'],
    ['#D8F3DC', '#95D5B2']
];
const imageNames = ['mountain', 'night-sky', 'lake', 'sunset', 'forest'];
const internetPhotos = {
    'red-rock-road.jpg': 'desert canyon road',
    'golden-hills.jpg': 'golden sunrise hills',
    'flower-field.jpg': 'bright flower field',
    'ocean-waves.jpg': 'ocean waves',
    'alpine-lake.jpg': 'alpine lake',
    'forest-trail.jpg': 'sunlit forest trail',
    'mountain-range.jpg': 'snowy mountain range',
    'modern-studio.jpg': 'modern architecture',
    'city-night.jpg': 'neon city street',
    'star-field.jpg': 'colorful nebula',
    'coffee-shop.jpg': 'coffee shop',
    'sunset-hills.jpg': 'sunset valley'
};
const internetPhotoSelections = {
    wallpaper: {
        5: 'sunset-hills.jpg',
        6: 'star-field.jpg',
        7: 'flower-field.jpg',
        8: 'ocean-waves.jpg',
        9: 'coffee-shop.jpg',
        10: 'golden-hills.jpg',
        11: 'ocean-waves.jpg',
        12: 'star-field.jpg',
        13: 'ocean-waves.jpg',
        14: 'mountain-range.jpg',
        15: 'alpine-lake.jpg',
        16: 'red-rock-road.jpg',
        17: 'flower-field.jpg',
        18: 'red-rock-road.jpg',
        19: 'city-night.jpg'
    },
    logo: {
        10: 'ocean-waves.jpg',
        13: 'city-night.jpg',
        17: 'flower-field.jpg'
    },
    banner: {
        7: 'modern-studio.jpg',
        8: 'ocean-waves.jpg',
        9: 'star-field.jpg',
        10: 'city-night.jpg',
        11: 'coffee-shop.jpg',
        12: 'forest-trail.jpg',
        13: 'red-rock-road.jpg',
        14: 'flower-field.jpg',
        15: 'city-night.jpg',
        16: 'modern-studio.jpg',
        17: 'ocean-waves.jpg',
        18: 'star-field.jpg',
        19: 'red-rock-road.jpg'
    }
};

const groups = [
    {
        category: 'wallpaper',
        mode: 'behind',
        items: [
            ['TextBI Starter', 'TEXTBI', "The editor's default split-color title over its starter landscape."],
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
            ['Solo', 'FOCUS', 'A minimal photo composition with wide letter spacing.'],
            ['Solar Bloom', 'SOLAR', 'A vivid two-color title with a framed lake image.'],
            ['Northbound', 'NORTHBOUND', 'A bold, photo-filled title with a transparent edge.'],
            ['Echoes', 'ECHOES', 'A calm image-mask composition with softened type.']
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
            ['Pulse Lab', 'PULSE', 'Compact gradient lettering on a saturated field.'],
            ['Petal Press', 'PETAL', 'A warm, outlined wordmark on a transparent canvas.'],
            ['Tide Room', 'TIDE ROOM', 'An ocean-colored gradient mark with a soft shadow.'],
            ['Crafted Objects', 'CRAFTED', 'Spaced serif lettering on a clean square canvas.']
        ]
    },
    {
        category: 'banner',
        mode: 'banner',
        items: [
            ['Frame by Frame', 'FRAME BY FRAME', 'A sunset style preset with a clear title and supporting line.'],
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
            ['New Frequency', 'NEW FREQUENCY', 'A vivid creator banner with multiple text layers.'],
            ['Made by Hand', 'MADE BY HAND', 'A warm maker-channel header with a supporting line.'],
            ['Calm Current', 'CALM CURRENT', 'A quiet coastal banner with layered lettering.'],
            ['Little Wonder', 'LITTLE WONDER', 'A creator banner with a soft image blend.'],
            ['Signal Fire', 'SIGNAL FIRE', 'A bold channel title with strong outlines.']
        ]
    }
];

function buildSamples() {
    let sampleNumber = 0;
    return groups.flatMap((group) => group.items.map((item, index) => {
        const id = String(++sampleNumber).padStart(3, '0');
        const creativeMode = group.category !== 'wallpaper';
        const preset = creativeMode ? presets[index % presets.length] : '';
        const style = preset ? presetStyles[preset] : null;
        const usesPresetColors = style && index < presets.length;
        const palette = style
            ? usesPresetColors
                ? [style.first, style.second]
                : customCreativePalettes[(index - presets.length) % customCreativePalettes.length]
            : wallpaperPalettes[index];
        const backgroundPhoto = internetPhotoSelections[group.category][index] || '';
        const photoDescription = backgroundPhoto ? internetPhotos[backgroundPhoto] : `${imageNames[index % imageNames.length]} editor sample`;
        const imageMask = group.category === 'wallpaper' && [4, 9, 14, 19].includes(index);
        const transparentMask = imageMask && index === 19;
        const transparentLogo = group.category === 'logo' && [9, 13, 18].includes(index);
        const textOpacity = group.category === 'wallpaper' && index === 0 ? 90 : 100;
        const background = group.category === 'wallpaper'
            ? 'image'
            : group.category === 'logo'
                ? (transparentLogo ? 'transparent' : backgroundPhoto ? 'image' : style.mode)
                : (backgroundPhoto ? 'image' : style.mode);
        const maskBackground = transparentMask ? 'transparent' : index === 9 ? 'solid' : 'gradient';
        const imageIndex = index % imageNames.length;
        const font = style ? style.font : fontOptions[0];
        const strokeWidth = index % 6 === 3 ? 2 : 0;
        const subtitle = group.category === 'banner' && index % 2 === 0
            ? ['CREATE • INSPIRE • REPEAT', 'DESIGN • MAKE • REPEAT', 'FRESH IDEAS WEEKLY'][index % 3]
            : '';
        const description = group.category === 'wallpaper'
            ? imageMask
                ? (transparentMask
                    ? `A ${photoDescription} photo clipped into the title and exported on transparency.`
                    : `A ${photoDescription} photo clipped into the title over a ${maskBackground} background.`)
                : `${index === 0 ? 'The editor starter design' : 'Split-color lettering'} over a ${photoDescription} photo.`
            : group.category === 'logo'
                ? (transparentLogo
                    ? `${style.name} preset applied to a transparent wordmark.`
                    : `${style.name} preset ${backgroundPhoto ? `over a ${photoDescription} photo` : `on a ${style.mode} canvas`}, using its built-in type style.`)
                : `${style.name} preset ${backgroundPhoto ? `over a ${photoDescription} photo` : `on a ${style.mode} canvas`}${subtitle ? ' with a short subtitle' : ''}.`;
        const features = new Set();
        if (style) {
            features.add(usesPresetColors ? style.name : `${style.name} colorway`);
            features.add(usesPresetColors ? 'Built-in preset colors' : 'Custom text colors');
            features.add(background === 'image' ? 'Photo background' : `${style.mode === 'gradient' ? 'Gradient' : 'Solid'} canvas`);
            features.add(style.font === fontOptions[1] ? 'Display type' : style.font === fontOptions[2] ? 'Serif type' : style.font === fontOptions[3] ? 'Rounded type' : 'Sans type');
        } else {
            features.add(index === 0 ? 'TextBI starter template' : 'Default split-color lettering');
            features.add(`${photoDescription} photo`);
        }
        if (imageMask) {
            features.add('Image-filled text');
            features.add(transparentMask ? 'Transparent PNG' : 'Color background outside text');
        } else if (group.category === 'wallpaper') {
            features.add(`${['Multiply', 'Screen', 'Overlay', 'Hard Light', 'Normal'][index % 5]} photo blend`);
        }
        if (group.category === 'banner') {
            features.add('2560 × 1440 banner');
            features.add(subtitle ? 'Title + subtitle layers' : 'Centered title');
            if (backgroundPhoto) {
                features.add(`${photoDescription} photo background`);
            }
        }
        if (group.category === 'logo') {
            features.add('1024 × 1024 wordmark');
            if (transparentLogo) {
                features.add('Transparent background');
            }
        }
        if (strokeWidth > 0) {
            features.add('Text outline');
        }
        if (index % 5 === 2 && group.category !== 'wallpaper') {
            features.add('Layered text');
        }
        const exportFormat = transparentLogo || transparentMask ? 'image/png' : 'image/jpeg';
        return {
            id,
            name: item[0],
            text: item[1],
            description,
            category: group.category,
            mode: group.mode,
            preset,
            font,
            imageIndex,
            backgroundPhoto: backgroundPhoto || null,
            imageSource: backgroundPhoto ? 'Unsplash' : group.category === 'wallpaper' ? 'TextBI sample image' : 'not applicable',
            background,
            backgroundColor: style ? style.background : '#172554',
            colorOne: palette[0],
            colorTwo: palette[1],
            fillMode: 'split',
            textOpacity,
            imageBlend: [4, 2, 1, 3, 5][index % 5],
            imageX: 50,
            imageY: 50,
            imageZoom: 1,
            imageMask,
            maskBackground,
            maskBackgroundColor: '#172554',
            maskOpacity: 100,
            strokeWidth,
            strokeColor: '#08111f',
            shadow: true,
            shadowBlur: 8,
            letterSpacing: -5,
            positionX: 50,
            positionY: 50,
            subtitle,
            extraText: '',
            exportFormat,
            features: Array.from(features),
            alt: `${group.category === 'banner' ? 'YouTube banner' : group.category === 'logo' ? 'Text logo' : 'Wallpaper'} sample "${item[1]}" with ${Array.from(features).slice(0, 3).join(', ').toLowerCase()}.`,
            file: `showcase/sample-${id}.${exportFormat === 'image/png' ? 'png' : 'jpg'}`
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
    if (sample.preset) {
        await page.locator(`.design-preset[data-preset="${sample.preset}"]`).click();
    }
    if (sample.backgroundPhoto) {
        const photoUrl = `http://127.0.0.1:43174/assets/showcase/backgrounds/${encodeURIComponent(sample.backgroundPhoto)}`;
        await page.evaluate((source) => setImageSource(source), photoUrl);
        await page.waitForFunction((fileName) => {
            const image = document.querySelector('#uploadedImage');
            return image.src.endsWith(`/assets/showcase/backgrounds/${fileName}`) &&
                image.complete &&
                image.naturalWidth > 0 &&
                document.querySelector('#editorStatus').textContent === 'Background image ready.';
        }, sample.backgroundPhoto, { timeout: 30000 });
    } else {
        const sampleImage = page.locator('.sample-images .sample-img').nth(sample.imageIndex);
        await sampleImage.click();
        await page.waitForFunction(() => {
            const image = document.querySelector('#uploadedImage');
            return document.querySelector('#editorStatus').textContent === 'Background image ready.' &&
                image.complete &&
                image.naturalWidth > 0;
        }, null, { timeout: 30000 });
    }
    const imageStatus = await page.locator('#editorStatus').textContent();
    const imageReady = await page.locator('#uploadedImage').evaluate((image) => image.complete && image.naturalWidth > 0);
    if (imageStatus !== 'Background image ready.' || !imageReady) {
        throw new Error(`Could not load background photo ${sample.backgroundPhoto || sample.imageIndex + 1}: ${imageStatus}`);
    }

    await page.locator('#textInput').fill(sample.text);
    await page.locator('#applyText').click();
    if (sample.id !== '001') {
        await setColor(page, '#color1Hex', sample.colorOne);
        await setColor(page, '#color2Hex', sample.colorTwo);
    }
    await setRange(page, '#textOpacity', sample.textOpacity);
    await setRange(page, '#layerStrokeWidth', sample.strokeWidth);
    await setColor(page, '#layerStrokeColor', sample.strokeColor);
    await setRange(page, '#blendMode', sample.imageBlend);

    if (sample.category === 'wallpaper') {
        const maskControl = page.locator('#wallpaperImageTextMask');
        if (sample.imageMask) {
            await maskControl.check();
            await page.locator('#wallpaperMaskBackgroundMode').selectOption(sample.maskBackground);
            await setRange(page, '#wallpaperMaskImageOpacity', sample.maskOpacity);
            if (sample.maskBackground === 'solid') {
                await setColor(page, '#wallpaperMaskBackgroundColor', sample.maskBackgroundColor);
            }
        } else {
            await maskControl.uncheck();
        }
    } else {
        await page.locator('#backgroundMode').selectOption(sample.background);
    }

    if (sample.subtitle) {
        await page.locator('#addSubtitleLayerBtn').click();
        await page.locator('#textInput').fill(sample.subtitle);
        await page.locator('#applyText').click();
        await setRange(page, '#textSize', 24);
        await setRange(page, '#layerPositionYSlider', 70);
    }

    await page.locator('#downloadBtn').click();
    await page.waitForFunction(() => {
        const image = document.querySelector('#exportPreview');
        return image && image.complete && image.naturalWidth > 0;
    }, null, { timeout: 30000 });
    await page.locator('#exportFormat').evaluate((element, format) => {
        element.value = format;
        element.dispatchEvent(new Event('change', { bubbles: true }));
    }, sample.exportFormat);
    const formatLabel = sample.exportFormat === 'image/png' ? 'PNG' : 'JPEG';
    await page.waitForFunction((label) => document.querySelector('#editorStatus').textContent.startsWith(`${label} preview ready`), formatLabel);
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
    const expectedMime = sample.exportFormat;
    if (exported.mime !== expectedMime) {
        throw new Error(`${sample.id} exported ${exported.mime}; expected ${expectedMime}`);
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
            await page.locator('#newProjectBtn').click();
            await page.waitForFunction(() => !document.querySelector('#newProjectBtn').disabled);
            const exported = await configureSample(page, sample);
            const target = path.join(root, 'assets', sample.file);
            await fs.writeFile(target, Buffer.from(exported.base64, 'base64'));
            sample.width = exported.width;
            sample.height = exported.height;
            console.log(`${sample.id}/${samples.length} ${sample.category}: ${sample.name} (${exported.width}×${exported.height}, ${Math.round(Buffer.from(exported.base64, 'base64').length / 1024)} KB)`);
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
