(() => {
    const grid = document.getElementById('samplesGrid');
    const count = document.getElementById('resultsCount');
    const emptyState = document.getElementById('emptyState');
    const search = document.getElementById('sampleSearch');
    const formatFilter = document.getElementById('sampleFormatFilter');
    const filterButtons = Array.from(document.querySelectorAll('.filter-button'));
    let samples = [];
    let activeCategory = 'all';

    const categoryLabels = {
        wallpaper: 'Wallpaper',
        logo: 'Text logo',
        banner: 'YouTube banner'
    };

    const editorLinks = {
        wallpaper: '../index.html?mode=wallpaper#main-content',
        logo: '../index.html?mode=logo#main-content',
        banner: '../index.html?mode=banner#main-content'
    };

    function makeElement(tag, className, text) {
        const element = document.createElement(tag);
        if (className) {
            element.className = className;
        }
        if (text) {
            element.textContent = text;
        }
        return element;
    }

    function sampleDimensions(sample) {
        if (sample.category === 'wallpaper') {
            return `${sample.width} × ${sample.height} px`;
        }
        return sample.category === 'logo' ? '1,024 × 1,024 px' : '2,560 × 1,440 px';
    }

    function renderSample(sample, index) {
        const card = makeElement('article', 'sample-card');
        card.dataset.category = sample.category;
        card.dataset.search = [sample.name, sample.text, sample.description, ...sample.features].join(' ').toLowerCase();

        const media = makeElement('figure', 'sample-media');
        media.dataset.category = sample.category;
        media.dataset.format = sample.exportFormat === 'image/png' ? 'png' : 'jpeg';
        const image = document.createElement('img');
        image.src = `../assets/${sample.file}`;
        image.alt = sample.alt;
        image.width = sample.width;
        image.height = sample.height;
        image.loading = index < 8 ? 'eager' : 'lazy';
        image.decoding = 'async';
        media.append(image);
        media.append(makeElement('span', 'sample-index', String(index + 1).padStart(2, '0')));
        media.append(makeElement('span', 'sample-format', sample.exportFormat === 'image/png' ? 'PNG' : 'JPEG'));

        const content = makeElement('div', 'sample-card-content');
        const meta = makeElement('div', 'sample-card-meta');
        meta.append(makeElement('span', '', categoryLabels[sample.category]));
        meta.append(makeElement('span', '', sampleDimensions(sample)));
        content.append(meta);
        content.append(makeElement('h3', '', sample.name));
        content.append(makeElement('p', '', sample.description));

        const features = makeElement('ul', 'sample-tags');
        features.setAttribute('aria-label', `Features in ${sample.name}`);
        sample.features.forEach((feature) => features.append(makeElement('li', '', feature)));
        content.append(features);

        const actions = makeElement('div', 'sample-card-actions');
        const makeLink = makeElement('a', '', 'Make a version');
        makeLink.href = editorLinks[sample.category];
        const download = makeElement('a', '', 'Download sample ↓');
        download.href = `../assets/${sample.file}`;
        download.download = `textbi-${sample.id}-${sample.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.${sample.file.split('.').pop()}`;
        actions.append(makeLink, download);
        content.append(actions);
        card.append(media, content);
        return card;
    }

    function render() {
        const query = search.value.trim().toLowerCase();
        const matches = samples.filter((sample) => {
            const categoryMatches = activeCategory === 'all' || sample.category === activeCategory;
            const formatMatches = formatFilter.value === 'all' || sample.exportFormat === formatFilter.value;
            const searchable = [sample.name, sample.text, sample.description, ...sample.features].join(' ').toLowerCase();
            return categoryMatches && formatMatches && (!query || searchable.includes(query));
        });

        grid.replaceChildren(...matches.map(renderSample));
        count.textContent = `Showing ${matches.length} of ${samples.length} design samples`;
        emptyState.hidden = matches.length > 0;
        grid.hidden = matches.length === 0;
    }

    filterButtons.forEach((button) => {
        button.addEventListener('click', () => {
            activeCategory = button.dataset.category;
            filterButtons.forEach((item) => {
                const active = item === button;
                item.classList.toggle('is-active', active);
                item.setAttribute('aria-pressed', String(active));
            });
            render();
        });
    });

    search.addEventListener('input', render);
    formatFilter.addEventListener('change', render);

    fetch('../assets/showcase/samples.json')
        .then((response) => {
            if (!response.ok) {
                throw new Error(`Could not load the sample list (${response.status}).`);
            }
            return response.json();
        })
        .then((collection) => {
            if (!Array.isArray(collection) || collection.length < 50) {
                throw new Error('The sample list is incomplete.');
            }
            samples = collection;
            render();
        })
        .catch((error) => {
            count.textContent = 'The sample collection could not be loaded.';
            emptyState.textContent = error.message;
            emptyState.hidden = false;
            console.error('Showcase load failed:', error);
        });
})();
