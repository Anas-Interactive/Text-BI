(() => {
    const unsplashPhoto = (id, width, quality) =>
        `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=${quality}`;
    const licenseUrl = 'https://unsplash.com/license';
    const localPhotos = [
        ['red-rock-road.jpg', 'Canyon Road', 'travel', 'A winding road through red rock country.'],
        ['golden-hills.jpg', 'Golden Hills', 'landscapes', 'Warm light across rolling hills.'],
        ['flower-field.jpg', 'Flower Field', 'flowers', 'A bright field of flowers.'],
        ['ocean-waves.jpg', 'Ocean Waves', 'water', 'Waves rolling onto the shore.'],
        ['alpine-lake.jpg', 'Alpine Lake', 'water', 'A clear alpine lake beneath the mountains.'],
        ['forest-trail.jpg', 'Forest Trail', 'nature', 'A trail through a green forest.'],
        ['mountain-range.jpg', 'Mountain Range', 'landscapes', 'A dramatic mountain range.'],
        ['modern-studio.jpg', 'Modern Architecture', 'architecture', 'Sculptural modern architecture.'],
        ['city-night.jpg', 'City at Night', 'city', 'City lights after dark.'],
        ['star-field.jpg', 'Colorful Nebula', 'night', 'A colorful nebula in deep space.'],
        ['coffee-shop.jpg', 'Coffee Shop', 'food', 'A cozy coffee shop scene.'],
        ['sunset-hills.jpg', 'Sunset Valley', 'landscapes', 'The last light over a quiet valley.']
    ].map(([file, name, category, alt]) => ({
        name,
        category,
        alt,
        src: `assets/showcase/backgrounds/${file}`,
        thumbnail: `assets/showcase/backgrounds/${file}`,
        photographer: 'Unsplash License',
        creditUrl: licenseUrl
    }));
    const freePhotos = [
        {
            id: 'photo-1602615576820-ea14cf3e476a',
            name: 'Pink Cosmos',
            category: 'flowers',
            alt: 'Pink and white cosmos flowers under a bright sky.',
            photographer: 'TOMOKO UJI',
            creditUrl: 'https://unsplash.com/photos/pink-and-white-flowers-under-white-sky-during-daytime-kxvn1ogpTtE'
        },
        {
            id: 'photo-1771838026270-28fd7e3bef1d',
            name: 'Red Poppies',
            category: 'flowers',
            alt: 'Red poppies glowing in a field at sunset.',
            photographer: 'Agnese Rudzīte',
            creditUrl: 'https://unsplash.com/photos/field-of-red-poppies-at-sunset-kSxkjuDMY0Q'
        },
        {
            id: 'photo-1618813690183-c8a0e5de80f0',
            name: 'Yellow Wildflowers',
            category: 'flowers',
            alt: 'A yellow flower field beneath a blue sky.',
            photographer: 'Levan Badzgaradze',
            creditUrl: 'https://unsplash.com/photos/yellow-flower-field-under-blue-sky-during-daytime-xoeljsx5CD4'
        },
        {
            id: 'photo-1599696848652-f0ff23bc911f',
            name: 'Window Seat',
            category: 'architecture',
            alt: 'A soft neutral sofa beside a window.',
            photographer: 'aranprime',
            creditUrl: 'https://unsplash.com/photos/brown-and-white-couch-beside-window-KbytCpI1i5I'
        },
        {
            id: 'photo-1758800601052-37b407129be1',
            name: 'Curved Architecture',
            category: 'architecture',
            alt: 'Curved wood architectural forms inside a modern museum.',
            photographer: 'Declan Sun',
            creditUrl: 'https://unsplash.com/photos/modern-wooden-interior-with-curved-architectural-elements-v5CP2itkU-0'
        },
        {
            id: 'photo-1502005097973-6a7082348e28',
            name: 'Sunlit Kitchen',
            category: 'architecture',
            alt: 'A light wood kitchen beside glass doors.',
            photographer: 'Jason Briscoe',
            creditUrl: 'https://unsplash.com/photos/white-wooden-kitchen-island-and-cupboard-cabinets-near-glass-panel-door-AQl-J19ocWE'
        },
        {
            id: 'photo-1564327367919-cb377ea6a88f',
            name: 'Cappuccino Break',
            category: 'food',
            alt: 'A cappuccino and cheesecake on a cafe table.',
            photographer: 'Breakslow',
            creditUrl: 'https://unsplash.com/photos/cappuccino-cup-UMUCQcDdLws'
        },
        {
            id: 'photo-1564327368633-151ef1d45021',
            name: 'Coffee & Cake',
            category: 'food',
            alt: 'Coffee and dessert on a cafe table.',
            photographer: 'Breakslow',
            creditUrl: 'https://unsplash.com/photos/a-table-topped-with-a-cup-of-coffee-and-a-plate-of-food-E6RTpqvOasU'
        },
        {
            id: 'photo-1587080413959-06b859fb107d',
            name: 'Latte Moment',
            category: 'food',
            alt: 'A latte in a white ceramic cup.',
            photographer: 'Guy Basabose',
            creditUrl: 'https://unsplash.com/photos/white-ceramic-cup-with-brown-liquid-on-white-ceramic-saucer-FzdEbrA3Qj0'
        },
        {
            id: 'photo-1513061379709-ef0cd1695189',
            name: 'Shanghai Lights',
            category: 'city',
            alt: 'The illuminated Shanghai skyline and elevated roads at night.',
            photographer: 'Yiran Ding',
            creditUrl: 'https://unsplash.com/photos/shanghai-city-skyline-at-night-JQRyYCC2OIM'
        },
        {
            id: 'photo-1766034813208-84fadbd24eba',
            name: 'City Reflections',
            category: 'city',
            alt: 'Blurred city lights reflecting on water after dark.',
            photographer: 'Kevin Grieve',
            creditUrl: 'https://unsplash.com/photos/blurred-city-lights-reflecting-on-water-at-night-rV1tbvn5vLw'
        },
        {
            id: 'photo-1444723121867-7a241cacace9',
            name: 'Los Angeles at Night',
            category: 'city',
            alt: 'The Los Angeles skyline beneath a deep blue night sky.',
            photographer: 'Henning Witzel',
            creditUrl: 'https://unsplash.com/photos/los-angeles-skyline-at-night-ukvgqriuOgo'
        }
    ].map((photo) => ({
        ...photo,
        src: unsplashPhoto(photo.id, 2400, 85),
        thumbnail: unsplashPhoto(photo.id, 240, 65)
    }));
    const originalPhotos = [
        {
            id: 'photo-1506744038136-46273834b3fb',
            name: 'Yosemite Valley',
            category: 'landscapes',
            alt: 'A river winding through Yosemite Valley.',
            creditUrl: licenseUrl
        },
        {
            id: 'photo-1519681393784-d120267933ba',
            name: 'Starry Mountain',
            category: 'night',
            alt: 'A mountain beneath a star-filled night sky.',
            creditUrl: licenseUrl
        },
        {
            id: 'photo-1501785888041-af3ef285b470',
            name: 'Alpine Lake',
            category: 'water',
            alt: 'A lake surrounded by alpine mountains.',
            creditUrl: licenseUrl
        },
        {
            id: 'photo-1475924156734-496f6cac6ec1',
            name: 'Beach Sunset',
            category: 'water',
            alt: 'A warm sunset over a beach.',
            creditUrl: licenseUrl
        },
        {
            id: 'photo-1465146344425-f00d5f5c8f07',
            name: 'Forest Path',
            category: 'nature',
            alt: 'A green path through the forest.',
            creditUrl: licenseUrl
        }
    ].map((photo) => ({
        ...photo,
        src: unsplashPhoto(photo.id, 2400, 85),
        thumbnail: unsplashPhoto(photo.id, 240, 65),
        photographer: 'Unsplash License'
    }));

    window.TEXTBI_SAMPLE_LIBRARY = [...originalPhotos, ...localPhotos, ...freePhotos];
})();
