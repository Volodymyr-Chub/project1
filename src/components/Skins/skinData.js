export const skins = [
    { taps: 0, name: 'Forest Squirrel', image: require('../Counter/squirrel.png') },
    { taps: 100, name: 'Squirrel with a Bow', image: require('../Counter/squirrel-bow.png') },
    { taps: 250, name: 'Gatherer', image: require('../Counter/squirrel-gatherer.png') },
    ...[[450, 'Sleepy Squirrel'], [700, 'Explorer'], [1000, 'Baker'], [1400, 'Miner'], [1900, 'Pirate'], [2500, 'Inventor'], [3200, 'Sorceress'], [4000, 'Golden Squirrel'], [5000, 'Acorn Knight'], [6300, 'Acorn Queen'], [8000, 'Space Squirrel'], [10000, 'Legendary Squirrel']].map(([taps, name]) => ({ taps, name })),
];
