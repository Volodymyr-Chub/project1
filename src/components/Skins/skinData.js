export const skins = [
    { taps: 0, name: 'Forest Squirrel', image: require('../Counter/squirrel.png'), tapImage: require('../Counter/squirrel-tap.png') },
    { taps: 100, name: 'Squirrel with a Bow', image: require('../Counter/squirrel-bow.png'), tapImage: require('../Counter/squirrel-bow-tap.png'), size: 'square' },
    { taps: 250, name: 'Gatherer', image: require('../Counter/squirrel-gatherer.png'), tapImage: require('../Counter/squirrel-gatherer-tap.png'), size: 'compact' },
    { taps: 450, name: 'Sleepy Squirrel', image: require('../Counter/squirrel-sleepy.png'), tapImage: require('../Counter/squirrel-sleepy-tap.png'), size: 'compact' },
    { taps: 700, name: 'Explorer', image: require('../Counter/squirrel-explorer.png'), tapImage: require('../Counter/squirrel-explorer-tap.png'), size: 'compact' },
    { taps: 1000, name: 'Baker', image: require('../Counter/squirrel-baker.png'), tapImage: require('../Counter/squirrel-baker-tap.png'), size: 'compact' },
    ...[[1400, 'Miner'], [1900, 'Pirate'], [2500, 'Inventor'], [3200, 'Sorceress'], [4000, 'Golden Squirrel'], [5000, 'Acorn Knight'], [6300, 'Acorn Queen'], [8000, 'Space Squirrel'], [10000, 'Legendary Squirrel']].map(([taps, name]) => ({ taps, name })),
];
