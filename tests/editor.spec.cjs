const { test, expect } = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');

test('favorite styles persist and their shortcut applies the preset', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('tab', { name: 'Logo' }).click();

    const favoriteButton = page.getByRole('button', { name: 'Add Sunset Glow to favorites' });
    await favoriteButton.focus();
    await page.keyboard.press('Space');
    await expect(page.getByRole('button', { name: 'Remove Sunset Glow from favorites' })).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByRole('button', { name: 'Apply favorite style Sunset Glow' })).toBeVisible();

    await page.reload();
    await page.getByRole('tab', { name: 'Logo' }).click();
    await expect(page.getByRole('button', { name: 'Remove Sunset Glow from favorites' })).toHaveAttribute('aria-pressed', 'true');
    await page.getByRole('button', { name: 'Apply favorite style Sunset Glow' }).click();
    await expect(page.locator('.design-preset[data-preset="sunset"]')).toHaveClass(/active/);
});

test('logo PNG transparency and JPEG background match their previews', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('tab', { name: 'Logo' }).click();
    await page.locator('#backgroundMode').selectOption('transparent');
    await page.getByRole('button', { name: 'Export Image', exact: true }).click();
    await expect(page.locator('#exportDescription')).toContainText('PNG · 1,024 × 1,024 px · transparent background');

    const png = await page.locator('#exportPreview').evaluate(async (image) => {
        const blob = await fetch(image.src).then((response) => response.blob());
        const bitmap = await createImageBitmap(blob);
        const canvas = document.createElement('canvas');
        canvas.width = 1;
        canvas.height = 1;
        const context = canvas.getContext('2d');
        context.drawImage(bitmap, 0, 0);
        return {
            mime: blob.type,
            width: bitmap.width,
            height: bitmap.height,
            cornerAlpha: context.getImageData(0, 0, 1, 1).data[3]
        };
    });
    expect(png).toEqual({ mime: 'image/png', width: 1024, height: 1024, cornerAlpha: 0 });

    await page.locator('#exportFormat').selectOption('image/jpeg');
    await expect(page.locator('#exportDescription')).toContainText('JPEG · 1,024 × 1,024 px · white background for JPEG');
    await page.waitForFunction(() => !document.querySelector('#finalDownloadBtn').disabled);
    const jpeg = await page.locator('#exportPreview').evaluate(async (image) => {
        const blob = await fetch(image.src).then((response) => response.blob());
        const bitmap = await createImageBitmap(blob);
        const canvas = document.createElement('canvas');
        canvas.width = 1;
        canvas.height = 1;
        const context = canvas.getContext('2d');
        context.drawImage(bitmap, 0, 0);
        return {
            mime: blob.type,
            width: bitmap.width,
            height: bitmap.height,
            cornerAlpha: context.getImageData(0, 0, 1, 1).data[3]
        };
    });
    expect(jpeg).toEqual({ mime: 'image/jpeg', width: 1024, height: 1024, cornerAlpha: 255 });
});

test('wallpaper dimensions are device-based and banner dimensions stay fixed', async ({ page }) => {
    await page.goto('/?mode=wallpaper');
    const wallpaperLabel = await page.evaluate(() => {
        const ratio = Math.max(1, Number(window.devicePixelRatio) || 1);
        let width = Math.round(window.screen.width * ratio);
        let height = Math.round(window.screen.height * ratio);
        const longestEdge = Math.max(width, height);
        if (longestEdge > 8192) {
            const scale = 8192 / longestEdge;
            width = Math.round(width * scale);
            height = Math.round(height * scale);
        }
        return `${width.toLocaleString()} × ${height.toLocaleString()} px · Device`;
    });
    await expect(page.locator('#canvasDimensions')).toHaveText(wallpaperLabel);

    await page.getByRole('tab', { name: 'YouTube Banner' }).click();
    await expect(page.locator('#canvasDimensions')).toHaveText('2560 × 1440 px');
});

test('full-size banner PNG export stays within the 15 second smoke threshold', async ({ page }) => {
    await page.goto('/?mode=banner');
    await page.locator('#backgroundMode').selectOption('solid');
    const startedAt = await page.evaluate(() => performance.now());
    await page.locator('#downloadBtn').click();
    await expect(page.locator('#exportDescription')).toContainText('PNG · 2,560 × 1,440 px');
    const elapsed = await page.evaluate((start) => Math.round(performance.now() - start), startedAt);
    console.log(`2560 × 1440 PNG preview generated in ${elapsed} ms.`);
    expect(elapsed).toBeLessThan(15000);
});

test('all published pages and local example images load', async ({ page }) => {
    const paths = [
        '/',
        '/youtube-banner-maker/',
        '/logo-maker/',
        '/text-behind-image/',
        '/guides/',
        '/guides/youtube-banner-size/',
        '/guides/transparent-logo/',
        '/guides/text-behind-image/',
        '/guides/wallpaper-with-text/',
        '/guides/image-filled-text/',
        '/showcase/'
    ];

    for (const route of paths) {
        const response = await page.goto(route);
        expect(response && response.ok(), `${route} should load`).toBeTruthy();
        await expect(page.locator('h1')).toBeVisible();
        await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /^https:/);
        await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.+/);
        const structuredData = page.locator('script[type="application/ld+json"]');
        for (let index = 0; index < await structuredData.count(); index += 1) {
            await structuredData.nth(index).evaluate((script) => JSON.parse(script.textContent));
        }
        const examples = page.locator('.seo-example img, .showcase-preview-card img, .seo-copy-example img');
        for (let index = 0; index < await examples.count(); index += 1) {
            const example = examples.nth(index);
            await example.scrollIntoViewIfNeeded();
            await expect.poll(() => example.evaluate((image) => image.naturalWidth)).toBeGreaterThan(0);
            await expect(example).toHaveAttribute('alt', /.+/);
        }
        const internalLinks = await page.locator('a[href]').evaluateAll((anchors) => Array.from(new Set(
            anchors
                .filter((anchor) => !anchor.hasAttribute('download'))
                .map((anchor) => anchor.href)
                .filter((href) => new URL(href).origin === window.location.origin)
        )));
        for (const href of internalLinks) {
            const linkedPage = await page.request.get(href);
            expect(linkedPage.ok(), `${route} link ${href} should load`).toBeTruthy();
        }
    }
});

test('favorite controls remain usable without horizontal overflow on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.getByRole('tab', { name: 'Logo' }).click();
    await page.getByRole('button', { name: 'Add Forest Light to favorites' }).click();
    const dimensions = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        content: document.documentElement.scrollWidth
    }));
    expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport);
});

test('sample photo library is searchable, filterable, credited, and selectable', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await expect(page.locator('.sample-img')).toHaveCount(29);
    await expect(page.locator('.sample-photo-credit')).toHaveCount(29);
    await expect(page.locator('#sampleImageCount')).toHaveText('29 of 29 photos');
    const unavailableRemotePhotos = await page.evaluate(async () => {
        const remotePhotos = window.TEXTBI_SAMPLE_LIBRARY.filter((photo) => photo.src.startsWith('https://'));
        const results = await Promise.all(remotePhotos.map((photo) => new Promise((resolve) => {
            const image = new Image();
            image.crossOrigin = 'anonymous';
            const timeout = window.setTimeout(() => resolve(photo.name), 15000);
            image.onload = () => {
                window.clearTimeout(timeout);
                resolve(null);
            };
            image.onerror = () => {
                window.clearTimeout(timeout);
                resolve(photo.name);
            };
            image.src = photo.thumbnail;
        })));
        return results.filter(Boolean);
    });
    expect(unavailableRemotePhotos).toEqual([]);
    const libraryBounds = await page.locator('.sample-images').evaluate((grid) => ({
        width: grid.clientWidth,
        contentWidth: grid.scrollWidth
    }));
    expect(libraryBounds.contentWidth).toBeLessThanOrEqual(libraryBounds.width);

    await page.getByLabel('Category').selectOption('flowers');
    await expect(page.locator('#sampleImageCount')).toHaveText('4 of 29 photos');
    await page.getByLabel('Search photos').fill('Pink Cosmos');
    await expect(page.locator('#sampleImageCount')).toHaveText('1 of 29 photos');
    await expect(page.locator('.sample-photo-card:visible')).toHaveCount(1);
    await expect(page.getByRole('link', { name: /Pink Cosmos/ })).toHaveAttribute(
        'href',
        'https://unsplash.com/photos/pink-and-white-flowers-under-white-sky-during-daytime-kxvn1ogpTtE'
    );
    const pinkCosmos = page.locator('.sample-img[aria-label="Use Pink Cosmos as the background"]');
    await expect.poll(() => pinkCosmos.evaluate((image) => image.naturalWidth)).toBeGreaterThan(0);
    await pinkCosmos.click();
    await expect(page.locator('#editorStatus')).toHaveText('Background image ready.');
    await expect(page.locator('#uploadedImage')).toHaveAttribute('src', /photo-1602615576820-ea14cf3e476a/);
    await page.locator('#downloadBtn').click();
    await page.waitForFunction(() => document.querySelector('#editorStatus').textContent.startsWith('PNG preview ready'));
    await page.locator('#cancelExportBtn').click();

    await page.getByLabel('Search photos').fill('');
    await page.getByLabel('Category').selectOption('travel');
    const canyonRoad = page.locator('.sample-img[aria-label="Use Canyon Road as the background"]');
    await canyonRoad.click();
    await expect(page.locator('#editorStatus')).toHaveText('Background image ready.');
    await expect(page.locator('#uploadedImage')).toHaveAttribute(
        'src',
        /assets\/showcase\/backgrounds\/red-rock-road\.jpg$/
    );
    await expect(canyonRoad).toHaveAttribute('aria-pressed', 'true');
});

test('showcase presents 60 real exports with working category and effect filters', async ({ page }) => {
    const samples = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'assets', 'showcase', 'samples.json'), 'utf8'));
    expect(samples).toHaveLength(60);
    expect(samples.reduce((counts, sample) => {
        counts[sample.category] = (counts[sample.category] || 0) + 1;
        return counts;
    }, {})).toEqual({ wallpaper: 20, logo: 20, banner: 20 });
    expect(samples.find((sample) => sample.category === 'wallpaper')).toMatchObject({
        text: 'TEXTBI',
        imageMask: false,
        colorOne: '#FFD700',
        colorTwo: '#00BFFF',
        textOpacity: 90,
        imageBlend: 4,
        background: 'image',
        imageSource: 'TextBI sample image'
    });
    expect(new Set(samples.filter((sample) => sample.preset).map((sample) => sample.preset))).toEqual(new Set([
        'sunset', 'ocean', 'mono', 'neon', 'rose', 'forest', 'midnight'
    ]));
    expect(new Set(samples.map((sample) => `${sample.colorOne}|${sample.colorTwo}`)).size).toBeGreaterThan(10);
    expect(samples.every((sample) => sample.textOpacity === (sample.id === '001' ? 90 : 100))).toBe(true);
    expect(samples.filter((sample) => sample.exportFormat === 'image/png')).toHaveLength(4);
    const photoBackedSamples = samples.filter((sample) => sample.backgroundPhoto);
    expect(photoBackedSamples).toHaveLength(31);
    expect(new Set(photoBackedSamples.map((sample) => sample.backgroundPhoto)).size).toBe(12);
    expect(samples.filter((sample) => sample.imageSource === 'TextBI sample image')).toHaveLength(5);
    expect(photoBackedSamples.some((sample) => sample.category === 'wallpaper')).toBe(true);
    expect(photoBackedSamples.some((sample) => sample.category === 'logo')).toBe(true);
    expect(photoBackedSamples.some((sample) => sample.category === 'banner')).toBe(true);
    for (const sample of samples) {
        const file = path.join(__dirname, '..', 'assets', sample.file);
        expect(fs.existsSync(file), sample.file).toBeTruthy();
        const bytes = fs.readFileSync(file);
        expect(sample.width).toBeGreaterThan(0);
        expect(sample.height).toBeGreaterThan(0);
        if (sample.exportFormat === 'image/png') {
            expect(bytes.subarray(0, 8).toString('hex')).toBe('89504e470d0a1a0a');
        } else {
            expect(bytes.subarray(0, 2).toString('hex')).toBe('ffd8');
        }
        if (sample.backgroundPhoto) {
            const photoPath = path.join(__dirname, '..', 'assets', 'showcase', 'backgrounds', sample.backgroundPhoto);
            expect(fs.existsSync(photoPath), sample.backgroundPhoto).toBeTruthy();
            expect(fs.readFileSync(photoPath).subarray(0, 2).toString('hex')).toBe('ffd8');
            expect(sample.imageSource).toBe('Unsplash');
        }
    }
    const transparentMask = samples.find((sample) =>
        sample.category === 'wallpaper' && sample.imageMask && sample.maskBackground === 'transparent'
    );
    expect(transparentMask).toBeTruthy();

    await page.goto('/showcase/');
    await expect(page.getByRole('heading', { name: 'Ideas look better in full color.' })).toBeVisible();
    await expect(page.locator('.sample-card')).toHaveCount(60);
    await expect(page.locator('.hero-art img')).toHaveCount(3);

    for (const image of await page.locator('.hero-art img, .sample-card img').all().then((items) => items.slice(0, 4))) {
        await expect.poll(() => image.evaluate((element) => element.naturalWidth)).toBeGreaterThan(0);
    }
    const previewFramesFit = await page.locator('.hero-art img, .sample-card img').evaluateAll((images) =>
        images.slice(0, 11).every((image) => {
            const imageRect = image.getBoundingClientRect();
            const frameRect = image.parentElement.getBoundingClientRect();
            return imageRect.left >= frameRect.left &&
                imageRect.top >= frameRect.top &&
                imageRect.right <= frameRect.right &&
                imageRect.bottom <= frameRect.bottom;
        })
    );
    expect(previewFramesFit).toBe(true);
    const firstRowActions = await page.locator('.sample-card-actions').evaluateAll((actions) =>
        actions.slice(0, 4).map((action) => action.getBoundingClientRect().top)
    );
    expect(Math.max(...firstRowActions) - Math.min(...firstRowActions)).toBeLessThan(1);
    const transparency = await page.evaluate(async (file) => {
        const response = await fetch(`../assets/${file}`);
        const bitmap = await createImageBitmap(await response.blob());
        const canvas = document.createElement('canvas');
        canvas.width = bitmap.width;
        canvas.height = bitmap.height;
        const context = canvas.getContext('2d');
        context.drawImage(bitmap, 0, 0);
        const pixels = context.getImageData(0, 0, bitmap.width, bitmap.height).data;
        let visiblePixels = 0;
        for (let index = 3; index < pixels.length; index += 4) {
            if (pixels[index] > 0) {
                visiblePixels += 1;
            }
        }
        return {
            cornerAlpha: pixels[3],
            visiblePixels,
            width: bitmap.width,
            height: bitmap.height
        };
    }, transparentMask.file);
    expect(transparency.cornerAlpha).toBe(0);
    expect(transparency.visiblePixels).toBeGreaterThan(0);
    expect(transparency).toMatchObject({ width: 720, height: 1280 });

    await page.getByRole('button', { name: /Wallpapers/ }).click();
    await expect(page.locator('.sample-card')).toHaveCount(20);
    await page.getByRole('button', { name: /Logos/ }).click();
    await expect(page.locator('.sample-card')).toHaveCount(20);
    await page.getByRole('button', { name: /YouTube banners/ }).click();
    await expect(page.locator('.sample-card')).toHaveCount(20);
    await page.getByRole('button', { name: /^All/ }).click();
    await page.getByRole('searchbox', { name: 'Search samples by name or effect' }).fill('TextBI Starter');
    await expect(page.locator('.sample-card')).toHaveCount(1);
    await expect(page.locator('.sample-card h3')).toContainText('TextBI Starter');
    await page.getByRole('searchbox', { name: 'Search samples by name or effect' }).clear();
    await page.getByRole('combobox', { name: 'Filter samples by file format' }).selectOption('image/png');
    const pngCount = samples.filter((sample) => sample.exportFormat === 'image/png').length;
    await expect(page.locator('.sample-card')).toHaveCount(pngCount);
});

test('showcase layout fits small mobile screens', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto('/showcase/');
    await expect(page.locator('.sample-card')).toHaveCount(60);
    const dimensions = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        content: document.documentElement.scrollWidth
    }));
    expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport);
});
