// Pizza Clicker Master Engine - Building Mastery Tiers (100 -> 1K -> 50K -> 500K -> 5M) & +1 per Cheese

const MASTERY_COSTS = [100, 1000, 50000, 500000, 5000000];

const UPGRADES = [
    { id: 'extra_cheese', name: 'Extra Mozzarella', icon: '🧀', unitSprite: '🧀', type: 'click', baseCost: 35, costMult: 2.0, power: 0.1, count: 0, desc: 'Fresh shredded cheese provides a richer, creamier tap.' },
    { id: 'basil_sprinkle', name: 'Fresh Basil Leaves', icon: '🌿', unitSprite: '🌿', type: 'click', baseCost: 160, costMult: 2.0, power: 0.2, count: 0, desc: 'Aromatic garden herbs add an irresistible touch to every click.' },
    { id: 'garlic_crust', name: 'Garlic Butter Crust', icon: '🧄', unitSprite: '🧄', type: 'click', baseCost: 750, costMult: 2.0, power: 0.5, count: 0, desc: 'Crispy golden crust brushed with savory melted garlic butter.' },
    { id: 'pepperoni_layer', name: 'Zesty Pepperoni', icon: '🍕', unitSprite: '🍕', type: 'click', baseCost: 3200, costMult: 2.0, power: 1.2, count: 0, desc: 'Spicy seasoned pepperoni discs give your clicks explosive kick.' },
    { id: 'truffle_oil', name: 'Gourmet Truffle Oil', icon: '✨', unitSprite: '✨', type: 'click', baseCost: 15000, costMult: 2.0, power: 3.5, count: 0, desc: 'Luxury white truffle drizzle turns simple taps into fine dining art.' },
    { id: 'golden_spatula', name: 'Golden Chef Spatula', icon: '🥄', unitSprite: '🥄', type: 'click', baseCost: 70000, costMult: 2.0, power: 10, count: 0, desc: 'Master pizzaiolo balanced spatula for rapid-fire dough tapping.' },
    { id: 'diamond_cutter', name: 'Diamond Rolling Pin', icon: '💎', unitSprite: '💎', type: 'click', baseCost: 350000, costMult: 2.0, power: 35, count: 0, desc: 'Flawless diamond rolling pin compresses massive profit into each tap.' },
    { id: 'volcano_hearth', name: 'Volcanic Heat Infuser', icon: '🔥', unitSprite: '🔥', type: 'click', baseCost: 1800000, costMult: 2.0, power: 120, count: 0, desc: 'Heat-infused tapping bakes pizzas instantaneously at 10,000 degrees.' },
    { id: 'pizza_alchemy', name: 'Alchemical Flask', icon: '🧪', unitSprite: '🧪', type: 'click', baseCost: 9000000, costMult: 2.0, power: 450, count: 0, desc: 'Transmutes molten mozzarella straight into 24K liquid gold.' },
    { id: 'cyber_finger', name: 'Cyber Turbo Finger', icon: '🦾', unitSprite: '🦾', type: 'click', baseCost: 45000000, costMult: 2.0, power: 1800, count: 0, desc: 'High-tech titanium servo finger taps at hypersonic speeds.' },
    { id: 'celestial_beam', name: 'Celestial Pizza Beam', icon: '🌌', unitSprite: '🌌', type: 'click', baseCost: 250000000, costMult: 2.0, power: 7500, count: 0, desc: 'Harnesses cosmic starlight to deliver astronomical cash on every touch.' },
    { id: 'quantum_pinch', name: 'Quantum Singularity', icon: '🌀', unitSprite: '🌀', type: 'click', baseCost: 1500000000, costMult: 2.0, power: 35000, count: 0, desc: 'Bends the fabric of space and time to multiply manual clicks.' },
    { id: 'infinity_ring', name: 'Infinity Dough Ring', icon: '♾️', unitSprite: '♾️', type: 'click', baseCost: 8000000000, costMult: 2.0, power: 150000, count: 0, desc: 'Controls all 6 primordial pizza stones for limitless click power.' },
    { id: 'cosmic_touch', name: 'Cosmic Deity Touch', icon: '☀️', unitSprite: '☀️', type: 'click', baseCost: 45000000000, costMult: 2.0, power: 600000, count: 0, desc: 'The divine touch of the supreme Pizza Lord shakes the multiverse.' },
    { id: 'godhead_finger', name: 'Omnipotent Godhead', icon: '👑', unitSprite: '👑', type: 'click', baseCost: 250000000000, costMult: 2.0, power: 2500000, count: 0, desc: 'Transcends reality itself to generate unimaginable billions per tap.' },
    { id: 'auto_baker', name: 'Junior Assistant', icon: '🧑‍🍳', unitSprite: '🧑‍🍳', type: 'auto', baseCost: 120, costMult: 1.25, cps: 0.2, count: 0, masteryTier: 0 },
    { id: 'brick_oven', name: 'Stone Oven', icon: '🔥', unitSprite: '🔥', type: 'auto', baseCost: 750, costMult: 1.25, cps: 1.0, count: 0, masteryTier: 0 },
    { id: 'chef_luigi', name: 'Chef Luigi', icon: '👨‍🍳', unitSprite: '👨‍🍳', type: 'auto', baseCost: 3800, costMult: 1.26, cps: 4.0, count: 0, masteryTier: 0 },
    { id: 'mozzarella_waterfall', name: 'Cheese Falls', icon: '🌊', unitSprite: '🧀', type: 'auto', baseCost: 20000, costMult: 1.26, cps: 15.0, count: 0, masteryTier: 0 },
    { id: 'herb_greenhouse', name: 'Herb Greenhouse', icon: '🏡', unitSprite: '🪴', type: 'auto', baseCost: 70000, costMult: 1.27, cps: 45.0, count: 0, masteryTier: 0 },
    { id: 'pepperoni_cannon', name: 'Pepperoni Cannon', icon: '🎯', unitSprite: '🚀', type: 'auto', baseCost: 220000, costMult: 1.27, cps: 120.0, count: 0, masteryTier: 0 },
    { id: 'pizza_drone', name: 'Delivery Drone', icon: '🛸', unitSprite: '🛸', type: 'auto', baseCost: 700000, costMult: 1.28, cps: 350.0, count: 0, masteryTier: 0 },
    { id: 'volcano_foundry', name: 'Volcano Foundry', icon: '🌋', unitSprite: '🌋', type: 'auto', baseCost: 2200000, costMult: 1.28, cps: 1000.0, count: 0, masteryTier: 0 },
    { id: 'alien_abduction', name: 'Alien Pizza Beam', icon: '👽', unitSprite: '🛸', type: 'auto', baseCost: 7000000, costMult: 1.29, cps: 3000.0, count: 0, masteryTier: 0 },
    { id: 'quantum_portal', name: 'Quantum Portal', icon: '🌀', unitSprite: '🌌', type: 'auto', baseCost: 22000000, costMult: 1.29, cps: 9000.0, count: 0, masteryTier: 0 },
    { id: 'cosmic_god', name: 'Pizza Deity', icon: '👑', unitSprite: '☀️', type: 'auto', baseCost: 75000000, costMult: 1.30, cps: 28000.0, count: 0, masteryTier: 0 }
];

const ACHIEVEMENTS = [
    { id: 'first_click', title: 'First Bite', desc: 'Click the pizza 1 time', icon: '🍕', req: (g) => g.totalClicks >= 1, unlocked: false },
    { id: 'clicks_100', title: 'Click Maestro', desc: 'Click the pizza 100 times', icon: '👆', req: (g) => g.totalClicks >= 100, unlocked: false },
    { id: 'clicks_1000', title: 'Finger of Fire', desc: 'Click the pizza 1,000 times', icon: '⚡', req: (g) => g.totalClicks >= 1000, unlocked: false },
    { id: 'pizzas_100', title: 'Fresh Oven', desc: 'Bake 100 total pizzas', icon: '🍞', req: (g) => g.totalPizzas >= 100, unlocked: false },
    { id: 'pizzas_1000', title: 'Pizza Palace', desc: 'Bake 1,000 total pizzas', icon: '🏛️', req: (g) => g.totalPizzas >= 1000, unlocked: false },
    { id: 'pizzas_50000', title: 'Mozzarella Million', desc: 'Bake 50,000 total pizzas', icon: '🧀', req: (g) => g.totalPizzas >= 50000, unlocked: false },
    { id: 'pizzas_1000000', title: 'Pizza Tycoon', desc: 'Bake 1,000,000 total pizzas', icon: '💎', req: (g) => g.totalPizzas >= 1000000, unlocked: false },
    { id: 'cps_10', title: 'Baking Speed', desc: 'Reach 10 Pizzas / sec', icon: '⏱️', req: (g) => g.getCPS() >= 10, unlocked: false },
    { id: 'cps_100', title: 'Industrial Hearth', desc: 'Reach 100 Pizzas / sec', icon: '🏭', req: (g) => g.getCPS() >= 100, unlocked: false },
    { id: 'cps_1000', title: 'Galactic Factory', desc: 'Reach 1,000 Pizzas / sec', icon: '🚀', req: (g) => g.getCPS() >= 1000, unlocked: false },
    { id: 'frenzy_1', title: 'Frenzy Rookie', desc: 'Trigger Pizza Frenzy 1 time', icon: '🔥', req: (g) => g.frenzyCount >= 1, unlocked: false },
    { id: 'frenzy_5', title: 'Frenzy Fiend', desc: 'Trigger Pizza Frenzy 5 times', icon: '🌟', req: (g) => g.frenzyCount >= 5, unlocked: false },
    { id: 'golden_1', title: 'Golden Touch', desc: 'Catch 1 Golden Pizza', icon: '✨', req: (g) => g.goldenCaught >= 1, unlocked: false },
    { id: 'golden_5', title: 'Treasure Hunter', desc: 'Catch 5 Golden Pizzas', icon: '🏆', req: (g) => g.goldenCaught >= 5, unlocked: false },
    { id: 'upgrades_10', title: 'Expansion Era', desc: 'Buy 10 total upgrades', icon: '📈', req: (g) => g.getTotalUpgradesCount() >= 10, unlocked: false },
    { id: 'upgrades_50', title: 'Empire Builder', desc: 'Buy 50 total upgrades', icon: '👑', req: (g) => g.getTotalUpgradesCount() >= 50, unlocked: false }
];

const RANKS = [
    { min: 0, title: '👑 Cheesy Novice' },
    { min: 100, title: '🍕 Dough Apprentice' },
    { min: 1000, title: '🔥 Stone Hearth Baker' },
    { min: 10000, title: '👨‍🍳 Master Pizzaiolo' },
    { min: 100000, title: '🌊 Mozzarella Overlord' },
    { min: 500000, title: '🛸 Turbo Drone Mogul' },
    { min: 2500000, title: '🌋 Volcano Foundry Baron' },
    { min: 10000000, title: '🌀 Quantum Pizza Titan' },
    { min: 50000000, title: '☀️ Cosmic Pizza Deity' }
];

// 35 Pizzeria Chefs (Ranked 1★ to 5★ • 5-Star Grand Pinnacle: Up to $250B Cost / $1 Trillion/day Revenue)
const CHEFS = [
    // 1★ Star Tier (Apprentices & Kitchen Helpers)
    { id: 'chef_timmy', name: 'Chef Timmy', role: 'Clumsy Dishwasher', emoji: '🧑‍🍳', stars: 1, ratingText: '1.0★', dailyCost: 100, dailyRevenue: 250, hired: 0 },
    { id: 'pete_pan', name: 'Pete Pan', role: 'Pan Greaser', emoji: '🍳', stars: 1, ratingText: '1.2★', dailyCost: 250, dailyRevenue: 650, hired: 0 },
    { id: 'sloppy_joe', name: 'Sloppy Joe', role: 'Sauce Spiller', emoji: '👨‍🍳', stars: 1, ratingText: '1.3★', dailyCost: 600, dailyRevenue: 1500, hired: 0 },
    { id: 'franco_flour', name: 'Franco Flour', role: 'Flour Sifter', emoji: '🌾', stars: 1, ratingText: '1.5★', dailyCost: 1500, dailyRevenue: 3800, hired: 0 },
    { id: 'barnaby_dough', name: 'Barnaby Dough', role: 'Dough Dropper', emoji: '🧑‍🌾', stars: 1, ratingText: '1.7★', dailyCost: 3500, dailyRevenue: 9000, hired: 0 },
    { id: 'benny_basil', name: 'Benny Basil', role: 'Herb Plucker', emoji: '🌿', stars: 1, ratingText: '1.8★', dailyCost: 8000, dailyRevenue: 21000, hired: 0 },

    // 2★ Star Tier (Line Cooks & Prep Artisans)
    { id: 'tony_pepperoni', name: 'Tony Pepperoni', role: 'Line Cook', emoji: '🍕', stars: 2, ratingText: '2.0★', dailyCost: 20000, dailyRevenue: 55000, hired: 0 },
    { id: 'sammy_slice', name: 'Sammy Slice', role: 'Rotary Cutter', emoji: '🔪', stars: 2, ratingText: '2.2★', dailyCost: 50000, dailyRevenue: 140000, hired: 0 },
    { id: 'nico_crust', name: 'Nico Crust', role: 'Oven Watcher', emoji: '🥖', stars: 2, ratingText: '2.3★', dailyCost: 120000, dailyRevenue: 340000, hired: 0 },
    { id: 'otto_oregano', name: 'Otto Oregano', role: 'Seasoning Virtuoso', emoji: '🧂', stars: 2, ratingText: '2.5★', dailyCost: 300000, dailyRevenue: 850000, hired: 0 },
    { id: 'marco_marinara', name: 'Marco Marinara', role: 'Prep Saucier', emoji: '🥫', stars: 2, ratingText: '2.7★', dailyCost: 750000, dailyRevenue: 2200000, hired: 0 },
    { id: 'carlo_crust', name: 'Carlo Crust', role: 'Edge Crimper', emoji: '🥟', stars: 2, ratingText: '2.8★', dailyCost: 1800000, dailyRevenue: 5500000, hired: 0 },

    // 3★ Star Tier (Skilled Pizzaiolos & Gourmet Specialists)
    { id: 'chef_luigi_jr', name: 'Luigi Jr.', role: 'Junior Pizzaiolo', emoji: '👨‍🍳', stars: 3, ratingText: '3.0★', dailyCost: 4500000, dailyRevenue: 14000000, hired: 0 },
    { id: 'mario_meatball', name: 'Mario Meatball', role: 'Topping Arranger', emoji: '🧆', stars: 3, ratingText: '3.2★', dailyCost: 11000000, dailyRevenue: 35000000, hired: 0 },
    { id: 'gino_mozzarella', name: 'Gino Mozzarella', role: 'Cheese Sculptor', emoji: '🧀', stars: 3, ratingText: '3.3★', dailyCost: 28000000, dailyRevenue: 90000000, hired: 0 },
    { id: 'rosa_ricotta', name: 'Rosa Ricotta', role: 'Artisan Cheesemonger', emoji: '🥛', stars: 3, ratingText: '3.5★', dailyCost: 70000000, dailyRevenue: 230000000, hired: 0 },
    { id: 'silvio_truffle', name: 'Silvio Truffle', role: 'Gourmet Artisan', emoji: '✨', stars: 3, ratingText: '3.7★', dailyCost: 175000000, dailyRevenue: 580000000, hired: 0 },
    { id: 'paolo_prosciutto', name: 'Paolo Prosciutto', role: 'Cured Meat Maestro', emoji: '🥓', stars: 3, ratingText: '3.8★', dailyCost: 420000000, dailyRevenue: 1400000000, hired: 0 },

    // 4★ Star Tier (Executive Masters & Culinary Legends)
    { id: 'vincenzo_fire', name: 'Vincenzo Fire', role: 'Stone Hearth Master', emoji: '🔥', stars: 4, ratingText: '4.0★', dailyCost: 1000000000, dailyRevenue: 3500000000, hired: 0 },
    { id: 'nonna_teresa', name: 'Nonna Teresa', role: 'Secret Recipe Keeper', emoji: '👵', stars: 4, ratingText: '4.2★', dailyCost: 2400000000, dailyRevenue: 8500000000, hired: 0 },
    { id: 'donna_bella', name: 'Donna Bella', role: 'Senior Head Chef', emoji: '👑', stars: 4, ratingText: '4.3★', dailyCost: 5500000000, dailyRevenue: 20000000000, hired: 0 },
    { id: 'antonio_ember', name: 'Antonio Ember', role: 'Thermal Kiln Master', emoji: '🌋', stars: 4, ratingText: '4.5★', dailyCost: 12000000000, dailyRevenue: 45000000000, hired: 0 },
    { id: 'don_calzone', name: 'Don Calzone', role: 'Mafia Pizza Lord', emoji: '🕶️', stars: 4, ratingText: '4.7★', dailyCost: 25000000000, dailyRevenue: 95000000000, hired: 0 },
    { id: 'valerio_venom', name: 'Valerio Venom', role: 'Ghost Pepper Enchanter', emoji: '🌶️', stars: 4, ratingText: '4.8★', dailyCost: 45000000000, dailyRevenue: 175000000000, hired: 0 },

    // 5★ Star Tier (Molecular, Michelin, Cosmic & Mythic Legends)
    { id: 'gastro_salvatore', name: 'Gastro Salvatore', role: 'Molecular Baker', emoji: '🔬', stars: 5, ratingText: '5.0★', dailyCost: 65000000000, dailyRevenue: 260000000000, hired: 0 },
    { id: 'madame_pomodoro', name: 'Madame Pomodoro', role: 'Grand Michelin Legend', emoji: '🏆', stars: 5, ratingText: '5.0★', dailyCost: 85000000000, dailyRevenue: 350000000000, hired: 0 },
    { id: 'giovanni_godhead', name: 'Giovanni Godhead', role: 'Cosmic Pizza Deity', emoji: '☀️', stars: 5, ratingText: '5.0★', dailyCost: 110000000000, dailyRevenue: 450000000000, hired: 0 },
    { id: 'captain_calzone', name: 'Captain Calzone', role: 'Deep Dish Commander', emoji: '⚓', stars: 5, ratingText: '5.0★', dailyCost: 135000000000, dailyRevenue: 550000000000, hired: 0 },
    { id: 'dr_dough_phd', name: 'Dr. Dough Ph.D', role: 'Quantum Yeast Geneticist', emoji: '🧪', stars: 5, ratingText: '5.0★', dailyCost: 160000000000, dailyRevenue: 650000000000, hired: 0 },
    { id: 'cyborg_baker_9000', name: 'Cyborg Baker 9000', role: 'AI Dough Automaton', emoji: '🤖', stars: 5, ratingText: '5.0★', dailyCost: 185000000000, dailyRevenue: 750000000000, hired: 0 },
    { id: 'archmage_mozzarella', name: 'Archmage Mozzarella', role: 'Elemental Pizza Sorcerer', emoji: '🧙', stars: 5, ratingText: '5.0★', dailyCost: 205000000000, dailyRevenue: 830000000000, hired: 0 },
    { id: 'valkyrie_valeria', name: 'Valkyrie Valeria', role: 'Guardian of Golden Crust', emoji: '🛡️', stars: 5, ratingText: '5.0★', dailyCost: 220000000000, dailyRevenue: 890000000000, hired: 0 },
    { id: 'imperator_pepperoni', name: 'Imperator Pepperoni', role: 'Intergalactic Slice Warlord', emoji: '🪐', stars: 5, ratingText: '5.0★', dailyCost: 235000000000, dailyRevenue: 940000000000, hired: 0 },
    { id: 'seraphim_sauce', name: 'Seraphim Sauce', role: 'Angelic Marinara Oracle', emoji: '👼', stars: 5, ratingText: '5.0★', dailyCost: 245000000000, dailyRevenue: 970000000000, hired: 0 },
    { id: 'chronos_the_timeless', name: 'Chronos Timeless', role: 'Lord of Infinite Dough', emoji: '⏳', stars: 5, ratingText: '5.0★ SUPREME', dailyCost: 250000000000, dailyRevenue: 1000000000000, hired: 0 }
];

class PizzaClickerGame {
    constructor() {
        this.pizzas = 1000;
        this.totalPizzas = 1000;
        this.totalClicks = 0;
        this.frenzyCount = 0;
        this.goldenCaught = 0;
        this.rebirthCount = 0;
        this.frenzyMultiplier = 1;
        this.upgrades = JSON.parse(JSON.stringify(UPGRADES));
        this.achievements = JSON.parse(JSON.stringify(ACHIEVEMENTS));

        // Buy Multiplier: 1, 5, 10, 'max'
        this.buyMultiplier = '1';
        this.shopMode = 'buy'; // 'buy' or 'sell'

        // Combo Frenzy System
        this.feverCharge = 0;
        this.feverActive = false;
        this.feverDuration = 10.0;
        this.feverTimer = 0;
        this.comboClickCounter = 0;

        // Golden Pizza Spawner (Rare Spawn: 2 to 4 minutes)
        this.nextGoldenTime = performance.now() + 120000 + Math.random() * 120000;
        this.goldenActive = false;

        // 100x Fast World Clock
        const initialDate = new Date();
        this.fastClockSeconds = (initialDate.getHours() * 3600) + (initialDate.getMinutes() * 60) + initialDate.getSeconds();
        this.lastProcessedDay = Math.floor(this.fastClockSeconds / 86400) + 1;

        // 15 Chefs Roster System
        this.chefs = JSON.parse(JSON.stringify(CHEFS));

        // Fullscreen Computer & Subscreens
        this.computerOpen = false;
        this.hiringSubscreenOpen = false;
        this.clickUpgradesSubscreenOpen = false;

        this.initDOMElements();
        this.initCanvas();
        this.initParticles();
        this.loadGame();
        this.bindEvents();
        this.renderUpgrades();
        this.renderProductionBuildings();
        this.renderHiringRoster();
        this.renderClickUpgrades();
        this.updateRankDisplay();
        this.updateUI();

        // Game loop
        requestAnimationFrame((t) => this.gameLoop(t));

        // Autosave
        setInterval(() => this.saveGame(), 4000);
    }

    initDOMElements() {
        this.pizzaBtn = document.getElementById('pizza-btn');
        this.pizzaWrapper = document.getElementById('pizza-wrapper');
        this.pizzaAura = document.getElementById('pizza-aura');
        this.pizzaCountEl = document.getElementById('pizza-count');
        this.cpsDisplay = document.getElementById('cps-display');
        this.cpcDisplay = document.getElementById('cpc-display');
        this.rankDisplay = document.getElementById('rank-display');
        this.feverContainer = document.getElementById('fever-container');
        this.feverFill = document.getElementById('fever-fill');
        this.feverMultiplierText = document.getElementById('fever-multiplier-text');
        this.frenzyAnnouncement = document.getElementById('frenzy-announcement');
        this.goldenPizzaEl = document.getElementById('golden-pizza');
        this.frenzyRainContainer = document.getElementById('frenzy-rain-container');
        this.floatingContainer = document.getElementById('floating-container');
        this.toastContainer = document.getElementById('toast-container');
        this.achievementsBadge = document.getElementById('achievements-badge');

        // 100x Fast Clock Elements
        this.fastClockTimeEl = document.getElementById('fast-clock-time');
        this.fastClockDayEl = document.getElementById('fast-clock-day');

        // Fullscreen Screen & Widget Elements
        this.sideComputerBtn = document.getElementById('side-computer-btn');
        this.fullscreenComputer = document.getElementById('fullscreen-computer');
        this.computerCloseXBtn = document.getElementById('computer-close-x-btn');
        this.hiringCubeBtn = document.getElementById('hiring-cube-btn');
        this.hiringSubscreen = document.getElementById('hiring-subscreen');
        this.hiringSubscreenCloseBtn = document.getElementById('hiring-subscreen-close-btn');

        // Click Upgrades Cube & 15 Upgrades Subscreen Elements
        this.clickUpgradesCubeBtn = document.getElementById('click-upgrades-cube-btn');
        this.clickUpgradesSubscreen = document.getElementById('click-upgrades-subscreen');
        this.clickUpgradesSubscreenCloseBtn = document.getElementById('click-upgrades-subscreen-close-btn');
        this.clickUpgradesMoneyVal = document.getElementById('click-upgrades-money-val');
        this.storeCpcDisplay = document.getElementById('store-cpc-display');
        this.clickUpgradesGrid = document.getElementById('click-upgrades-grid');
        this.clickMultBtnGroup = document.getElementById('click-mult-btn-group');

        // 15 Chefs Roster & Capacity Elements
        this.hiringFacesGrid = document.getElementById('hiring-faces-grid');
        this.hiringCapacityPill = document.getElementById('hiring-capacity-pill');
        this.hiringCapacityCount = document.getElementById('hiring-capacity-count');
        this.hiringMoneyVal = document.getElementById('hiring-money-val');
        this.desktopMoneyVal = document.getElementById('desktop-money-val');

        // Modals & Header
        this.soundBtn = document.getElementById('sound-btn');
        this.soundIcon = document.getElementById('sound-icon');
        this.achievementsBtn = document.getElementById('achievements-btn');
        this.achievementsModal = document.getElementById('achievements-modal');
        this.achievementsCloseBtn = document.getElementById('achievements-close-btn');
        this.achievementsGrid = document.getElementById('achievements-grid');
        this.achievementBonusPct = document.getElementById('achievement-bonus-pct');

        this.statsBtn = document.getElementById('stats-btn');
        this.statsModal = document.getElementById('stats-modal');
        this.modalCloseBtn = document.getElementById('modal-close-btn');
        this.resetGameBtn = document.getElementById('reset-game-btn');
    }

    initCanvas() {
        this.canvas = document.getElementById('particle-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.resizeCanvas();
        window.addEventListener('resize', () => this.resizeCanvas());
    }

    resizeCanvas() {
        const rect = this.pizzaWrapper.getBoundingClientRect();
        this.canvas.width = rect.width;
        this.canvas.height = rect.height;
    }

    initParticles() {
        this.particles = [];
        this.steamEmbers = [];

        for (let i = 0; i < 18; i++) {
            this.steamEmbers.push({
                x: this.canvas.width * 0.5 + (Math.random() - 0.5) * 260,
                y: this.canvas.height * 0.6 + (Math.random() - 0.5) * 100,
                vx: (Math.random() - 0.5) * 0.4,
                vy: -0.5 - Math.random() * 0.7,
                size: 2.5 + Math.random() * 3,
                alpha: 0.1 + Math.random() * 0.3,
                maxAlpha: 0.35 + Math.random() * 0.3,
                life: Math.random() * 100,
                maxLife: 100 + Math.random() * 80
            });
        }
    }

    bindEvents() {
        // Single instantaneous handler for Left Click and Touch (Exact 1 Pizza per click)
        this.pizzaBtn.addEventListener('pointerdown', (e) => {
            if (e.button !== 0) return;
            e.preventDefault();
            this.onPizzaClick(e.clientX, e.clientY);
        });

        this.pizzaBtn.addEventListener('contextmenu', (e) => e.preventDefault());

        // Golden Pizza Click
        this.goldenPizzaEl.addEventListener('click', () => this.onGoldenPizzaClick());

        // Keyboard Space/Enter
        this.pizzaBtn.addEventListener('keydown', (e) => {
            if (e.code === 'Space' || e.code === 'Enter') {
                e.preventDefault();
                const rect = this.pizzaBtn.getBoundingClientRect();
                this.onPizzaClick(rect.left + rect.width / 2, rect.top + rect.height / 2);
            }
        });

        // Sound Toggle
        this.soundBtn.addEventListener('click', () => {
            const isMuted = window.soundController.toggleMute();
            this.soundIcon.textContent = isMuted ? '🔇' : '🔊';
        });

        // Achievements Modal
        this.achievementsBtn.addEventListener('click', () => this.openAchievementsModal());
        this.achievementsCloseBtn.addEventListener('click', () => this.closeAchievementsModal());
        this.achievementsModal.addEventListener('click', (e) => {
            if (e.target === this.achievementsModal) this.closeAchievementsModal();
        });

        // Stats Modal
        this.statsBtn.addEventListener('click', () => this.openStatsModal());
        this.modalCloseBtn.addEventListener('click', () => this.closeStatsModal());
        this.statsModal.addEventListener('click', (e) => {
            if (e.target === this.statsModal) this.closeStatsModal();
        });

        // Reset Data
        this.resetGameBtn.addEventListener('click', () => {
            if (confirm("Are you sure you want to reset all game data?")) {
                this.resetSave();
            }
        });

        // Small Side Computer (Click to zoom into fullscreen)
        if (this.sideComputerBtn) {
            this.sideComputerBtn.addEventListener('click', () => this.openComputer());
        }

        // Close X in Top Corner of Computer (Click to zoom out and return to clicker screen)
        if (this.computerCloseXBtn) {
            this.computerCloseXBtn.addEventListener('click', () => this.closeComputer());
        }

        // Blue 2D Hiring Cube inside the Computer
        if (this.hiringCubeBtn) {
            this.hiringCubeBtn.addEventListener('click', () => this.openHiringSubscreen());
        }

        // Close X in Top Corner of Hiring Subscreen (Returns back to computer)
        if (this.hiringSubscreenCloseBtn) {
            this.hiringSubscreenCloseBtn.addEventListener('click', () => this.closeHiringSubscreen());
        }

        // Blue 2D Click Upgrades Cube inside the Computer
        if (this.clickUpgradesCubeBtn) {
            this.clickUpgradesCubeBtn.addEventListener('click', () => this.openClickUpgradesSubscreen());
        }

        // Close X in Top Corner of Click Upgrades Blank Light Red Subscreen
        if (this.clickUpgradesSubscreenCloseBtn) {
            this.clickUpgradesSubscreenCloseBtn.addEventListener('click', () => this.closeClickUpgradesSubscreen());
        }

        // Buy Amount Multiplier buttons inside Click Upgrades
        if (this.clickMultBtnGroup) {
            this.clickMultBtnGroup.querySelectorAll('.mult-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    this.buyMultiplier = btn.getAttribute('data-mult') || '1';
                    this.clickMultBtnGroup.querySelectorAll('.mult-btn').forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    this.renderClickUpgrades();
                });
            });
        }

        // Hire Chef Timmy Button
        if (this.hireWorstChefBtn) {
            this.hireWorstChefBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.hireWorstChef();
            });
        }

        // Fire Chef Timmy Button
        if (this.fireWorstChefBtn) {
            this.fireWorstChefBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.fireWorstChef();
            });
        }

        // Global Escape Key to close subscreen, computer, or modals
        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                if (this.clickUpgradesSubscreenOpen) {
                    this.closeClickUpgradesSubscreen();
                } else if (this.hiringSubscreenOpen) {
                    this.closeHiringSubscreen();
                } else if (this.computerOpen) {
                    this.closeComputer();
                } else if (this.achievementsModal.classList.contains('open')) {
                    this.closeAchievementsModal();
                } else if (this.statsModal.classList.contains('open')) {
                    this.closeStatsModal();
                }
            }
        });
    }

    getAchievementMultiplier() {
        const unlockedCount = this.achievements.filter(a => a.unlocked).length;
        return 1 + unlockedCount * 0.01;
    }

    // Unit power calculation with Mastery Tier
    getUnitPower(u) {
        if (u.type === 'click') {
            // For Extra Cheese: base is 1, each mastery tier adds +1 (e.g. tier 0: 1, tier 1: 2, tier 2: 3, tier 3: 4...)
            if (u.id === 'extra_cheese') {
                return u.power + (u.masteryTier || 0);
            }
            return u.power * (1 + (u.masteryTier || 0));
        } else {
            return u.cps * (1 + (u.masteryTier || 0));
        }
    }

    getClickPower() {
        let power = 1;
        for (const u of this.upgrades) {
            if (u.type === 'click') {
                power += this.getUnitPower(u) * u.count;
            }
        }
        return power * this.getAchievementMultiplier();
    }

    getCPS() {
        let total = 0;
        for (const u of this.upgrades) {
            if (u.type === 'auto') {
                total += this.getUnitPower(u) * u.count;
            }
        }
        // 15 Chefs production: net daily profit generated continuously per second across the 180s day
        if (this.chefs) {
            for (const chef of this.chefs) {
                if (chef.hired > 0) {
                    const netDaily = (chef.dailyRevenue - chef.dailyCost) * chef.hired;
                    total += netDaily / 180;
                }
            }
        }
        return total * this.getAchievementMultiplier();
    }

    getTotalUpgradesCount() {
        return this.upgrades.reduce((sum, u) => sum + u.count, 0);
    }

    // Mastery Tier Upgrade (100 -> 1000 -> 50000 -> 500000 -> 5000000)
    getMasteryCost(upgrade) {
        const tier = upgrade.masteryTier || 0;
        if (tier >= MASTERY_COSTS.length) return null; // MAXED
        return MASTERY_COSTS[tier];
    }

    buyMasteryTier(upgradeId) {
        const upgrade = this.upgrades.find(u => u.id === upgradeId);
        if (!upgrade) return;

        const cost = this.getMasteryCost(upgrade);
        if (cost !== null && this.pizzas >= cost) {
            this.pizzas -= cost;
            upgrade.masteryTier = (upgrade.masteryTier || 0) + 1;

            window.soundController.playMasteryUpgrade();
            this.showToast(`⭐ ${upgrade.name} upgraded to Tier ${upgrade.masteryTier}! (+1 generation per unit)`, true);
            this.renderProductionBuildings();
            this.renderUpgrades();
            this.updateUI();
        }
    }

    // Bulk Buy Calculations
    getBulkInfo(upgrade) {
        const mult = this.buyMultiplier;
        let amount = 1;
        let totalCost = 0;

        const isClickUpgrade = upgrade.type === 'click';
        const maxCap = isClickUpgrade ? 10 : Infinity;
        const currentCount = upgrade.count || 0;
        const remainingToMax = Math.max(0, maxCap - currentCount);

        if (isClickUpgrade && remainingToMax === 0) {
            return { amount: 0, totalCost: 0, isMaxed: true };
        }

        if (mult === 'max') {
            let tempPizzas = this.pizzas;
            let tempCount = currentCount;
            let bought = 0;
            const maxBuyLimit = isClickUpgrade ? remainingToMax : 100;
            while (bought < maxBuyLimit) {
                const nextCost = Math.floor(upgrade.baseCost * Math.pow(upgrade.costMult, tempCount));
                if (tempPizzas >= nextCost) {
                    tempPizzas -= nextCost;
                    totalCost += nextCost;
                    tempCount++;
                    bought++;
                } else {
                    break;
                }
            }
            amount = Math.max(1, bought);
            if (bought === 0) {
                totalCost = Math.floor(upgrade.baseCost * Math.pow(upgrade.costMult, currentCount));
            }
        } else {
            const requested = parseInt(mult, 10) || 1;
            amount = isClickUpgrade ? Math.min(requested, remainingToMax) : requested;
            for (let i = 0; i < amount; i++) {
                totalCost += Math.floor(upgrade.baseCost * Math.pow(upgrade.costMult, currentCount + i));
            }
        }

        return { amount, totalCost, isMaxed: false };
    }

    // Bulk Sell Calculations (50% refund of purchase price)
    getBulkSellInfo(upgrade) {
        const mult = this.buyMultiplier; // '1', '5', '10', 'max'
        const REFUND_RATE = 0.50;
        let amount = 1;

        if (upgrade.count <= 0) {
            return { amount: 0, totalRefund: 0, canSell: false };
        }

        if (mult === 'max') {
            amount = upgrade.count;
        } else {
            const requested = parseInt(mult, 10) || 1;
            amount = Math.min(upgrade.count, requested);
        }

        let totalRefund = 0;
        for (let i = 0; i < amount; i++) {
            const unitLevel = upgrade.count - 1 - i;
            const originalCost = Math.floor(upgrade.baseCost * Math.pow(upgrade.costMult, unitLevel));
            totalRefund += Math.max(1, Math.floor(originalCost * REFUND_RATE));
        }

        return { amount, totalRefund, canSell: amount > 0 };
    }

    onPizzaClick(clientX, clientY) {
        const baseClick = this.getClickPower();
        const multiplier = this.feverActive ? (this.frenzyMultiplier || 3) : 1;
        const earned = baseClick * multiplier;

        this.pizzas += earned;
        this.totalPizzas += earned;
        this.totalClicks += 1;
        this.comboClickCounter = Math.min(25, this.comboClickCounter + 1);

        // Sound effect
        window.soundController.playClick(this.feverActive, this.comboClickCounter);

        // Squash and stretch
        this.squashAlternator = !this.squashAlternator;
        this.pizzaBtn.classList.remove('squash', 'squash-alt');
        void this.pizzaBtn.offsetWidth;
        this.pizzaBtn.classList.add(this.squashAlternator ? 'squash' : 'squash-alt');
        setTimeout(() => {
            this.pizzaBtn.classList.remove('squash', 'squash-alt');
        }, 100);

        // Counter bounce
        this.pizzaCountEl.classList.remove('bounce');
        void this.pizzaCountEl.offsetWidth;
        this.pizzaCountEl.classList.add('bounce');
        setTimeout(() => {
            this.pizzaCountEl.classList.remove('bounce');
        }, 80);

        // Spawn floating number
        this.spawnFloatingNumber(clientX, clientY, earned, this.feverActive);

        // Spawn click particles
        const rect = this.pizzaWrapper.getBoundingClientRect();
        const localX = clientX ? clientX - rect.left : this.canvas.width / 2;
        const localY = clientY ? clientY - rect.top : this.canvas.height / 2;
        this.spawnClickParticles(localX, localY, this.feverActive ? 26 : 12);

        // Build up Fever (+6.5% per click)
        if (!this.feverActive) {
            this.feverCharge += 6.5;
            if (this.feverCharge >= 100) {
                this.activateFever();
            }
        }

        this.checkAchievements();
        this.updateRankDisplay();
        this.updateUI();
        this.updateUpgradeAffordability();
    }

    activateFever() {
        this.frenzyMultiplier = 3;
        this.feverActive = true;
        this.feverCharge = 100;
        this.feverTimer = 10.0;
        this.frenzyCount++;

        this.feverContainer.classList.add('active');
        this.pizzaAura.classList.add('fever-glow');
        this.feverMultiplierText.textContent = 'x3 FRENZY!';

        if (this.frenzyAnnouncement) {
            this.frenzyAnnouncement.classList.remove('ultra');
            this.frenzyAnnouncement.innerHTML = `
                <span class="frenzy-text">🔥 MONEY FRENZY! 🔥</span>
                <span class="frenzy-sub">3X CASH MULTIPLIER ACTIVE!</span>
            `;
            this.frenzyAnnouncement.classList.add('active');
            setTimeout(() => {
                if (this.frenzyAnnouncement) {
                    this.frenzyAnnouncement.classList.remove('active');
                }
            }, 2800);
        }

        // Cash slices raining during regular frenzy (35 slices)
        this.triggerFrenzyRain(35, 260);
        window.soundController.playFeverStart();
        this.checkAchievements();
    }

    activateUltraFrenzy() {
        this.frenzyMultiplier = 20; // 20x Secret Pizza Multiplier!
        this.feverActive = true;
        this.feverCharge = 100;
        this.feverTimer = 15.0; // 15 seconds of 20x multiplier
        this.frenzyCount++;

        this.feverContainer.classList.add('active');
        this.pizzaAura.classList.add('fever-glow');
        this.feverMultiplierText.textContent = '🍕 x20 SECRET MULTIPLIER! 🍕';

        if (this.frenzyAnnouncement) {
            this.frenzyAnnouncement.classList.add('ultra');
            this.frenzyAnnouncement.innerHTML = `
                <span class="frenzy-text">🍕 SECRET PIZZA MULTIPLIER! 🍕</span>
                <span class="frenzy-sub">20X CASH MULTIPLIER ACTIVE!</span>
            `;
            this.frenzyAnnouncement.classList.add('active');
            setTimeout(() => {
                if (this.frenzyAnnouncement) {
                    this.frenzyAnnouncement.classList.remove('active');
                }
            }, 3200);
        }

        // Raining during Secret 20x Frenzy (200+ slices)
        this.triggerFrenzyRain(200, 50);
        window.soundController.playGoldenPizza();
        this.checkAchievements();
    }

    deactivateFever() {
        this.feverActive = false;
        this.frenzyMultiplier = 1;
        this.feverCharge = 0;
        this.feverContainer.classList.remove('active');
        this.pizzaAura.classList.remove('fever-glow');
        this.feverMultiplierText.textContent = 'x1';
        if (this.frenzyAnnouncement) {
            this.frenzyAnnouncement.classList.remove('active', 'ultra');
        }
        if (this.frenzyRainContainer) {
            this.frenzyRainContainer.innerHTML = '';
        }
    }

    triggerFrenzyRain(sliceCount = 35, intervalMs = 260) {
        const emojis = ['💵', '💰', '🍕', '🍕', '🧀', '✨', '💲'];

        for (let i = 0; i < sliceCount; i++) {
            setTimeout(() => {
                if (!this.feverActive) return;
                const slice = document.createElement('div');
                slice.className = 'rain-slice';
                slice.textContent = emojis[Math.floor(Math.random() * emojis.length)];
                slice.style.left = `${2 + Math.random() * 95}vw`;
                slice.style.fontSize = `${3.8 + Math.random() * 2.4}rem`;
                slice.style.animationDuration = `${1.6 + Math.random() * 1.8}s`;

                slice.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const bonus = Math.max(30, Math.floor(this.getClickPower() * (this.frenzyMultiplier || 20) * 2));
                    this.pizzas += bonus;
                    this.totalPizzas += bonus;
                    this.spawnFloatingNumber(e.clientX, e.clientY, bonus, true);
                    window.soundController.playClick(true, 15);
                    slice.remove();
                    this.updateUI();
                });

                this.frenzyRainContainer.appendChild(slice);
                setTimeout(() => slice.remove(), 4000);
            }, i * intervalMs);
        }
    }

    spawnGoldenPizza() {
        if (this.goldenActive) return;
        this.goldenActive = true;

        const x = 80 + Math.random() * (window.innerWidth - 180);
        const y = 90 + Math.random() * (window.innerHeight - 200);

        this.goldenPizzaEl.style.left = `${x}px`;
        this.goldenPizzaEl.style.top = `${y}px`;
        this.goldenPizzaEl.classList.add('active');

        setTimeout(() => {
            if (this.goldenActive) {
                this.despawnGoldenPizza();
            }
        }, 12000);
    }

    despawnGoldenPizza() {
        this.goldenActive = false;
        this.goldenPizzaEl.classList.remove('active');
        this.nextGoldenTime = performance.now() + 120000 + Math.random() * 120000;
    }

    onGoldenPizzaClick() {
        if (!this.goldenActive) return;
        this.goldenCaught++;

        // Capture position for the floating golden reward badge
        const goldenRect = this.goldenPizzaEl.getBoundingClientRect();
        const posX = goldenRect.left + goldenRect.width / 2;
        const posY = goldenRect.top + goldenRect.height / 2;

        this.despawnGoldenPizza();

        // Cash bonus drop + 20x Multiplier!
        const reward = Math.max(500, Math.floor(this.totalPizzas * 0.15) + 300);
        this.pizzas += reward;
        this.totalPizzas += reward;

        this.activateUltraFrenzy();
        this.spawnGoldenRewardPopup(posX, posY, `🍕 20X SECRET MULTIPLIER! +$${this.formatNumber(reward)} CASH BONUS!`);
        this.showToast(`🍕 <strong>SECRET PIZZA CAUGHT!</strong> (20X MULTIPLIER ACTIVE + $${this.formatNumber(reward)} CASH BONUS)`, 'golden', 6500);

        this.checkAchievements();
        this.updateUI();
    }

    spawnGoldenRewardPopup(x, y, rewardText) {
        const popup = document.createElement('div');
        popup.className = 'golden-reward-popup';
        popup.style.left = `${Math.min(Math.max(x, 150), window.innerWidth - 150)}px`;
        popup.style.top = `${Math.min(Math.max(y, 100), window.innerHeight - 100)}px`;

        popup.innerHTML = `
            <span class="golden-popup-title">✨ GOLDEN CASH REWARD! ✨</span>
            <span class="golden-popup-amount">${rewardText}</span>
        `;

        document.body.appendChild(popup);
        setTimeout(() => {
            if (popup.parentNode) {
                popup.parentNode.removeChild(popup);
            }
        }, 6500);
    }

    spawnFloatingNumber(clientX, clientY, value, isFever) {
        const badge = document.createElement('div');
        badge.className = 'floating-number-badge' + (isFever ? ' fever-crit' : '');
        badge.textContent = `+$${this.formatNumber(value)}`;

        const wrapperRect = this.pizzaWrapper.getBoundingClientRect();
        let x, y;

        if (clientX && clientY) {
            x = clientX - wrapperRect.left;
            y = clientY - wrapperRect.top;
        } else {
            x = wrapperRect.width / 2;
            y = wrapperRect.height * 0.45;
        }

        const dx = (Math.random() - 0.5) * 40;
        const rot = (Math.random() - 0.5) * 16;

        badge.style.left = `${x}px`;
        badge.style.top = `${y}px`;
        badge.style.setProperty('--dx', `${dx}px`);
        badge.style.setProperty('--rot', `${rot}deg`);

        this.floatingContainer.appendChild(badge);

        setTimeout(() => {
            if (badge.parentNode) {
                badge.parentNode.removeChild(badge);
            }
        }, 1100);
    }

    spawnClickParticles(x, y, count) {
        const colors = ['#22c55e', '#4ade80', '#10b981', '#facc15', '#fde047', '#ffffff'];

        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = 2.5 + Math.random() * 6;
            this.particles.push({
                x: x,
                y: y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed - 1.5,
                size: 3 + Math.random() * 4,
                color: colors[Math.floor(Math.random() * colors.length)],
                alpha: 1,
                gravity: 0.18,
                rotation: Math.random() * Math.PI,
                vRot: (Math.random() - 0.5) * 0.2,
                life: 0,
                maxLife: 30 + Math.random() * 20
            });
        }
    }

    buyUpgrade(upgradeId) {
        const upgrade = this.upgrades.find(u => u.id === upgradeId);
        if (!upgrade) return;

        const { amount, totalCost } = this.getBulkInfo(upgrade);
        if (this.pizzas >= totalCost && amount > 0) {
            this.pizzas -= totalCost;
            upgrade.count += amount;

            window.soundController.playBuy();
            this.checkAchievements();
            this.renderUpgrades();
            this.updateUI();
        }
    }

    sellUpgrade(upgradeId) {
        const upgrade = this.upgrades.find(u => u.id === upgradeId);
        if (!upgrade || upgrade.count <= 0) return;

        const { amount, totalRefund, canSell } = this.getBulkSellInfo(upgrade);
        if (canSell && amount > 0) {
            upgrade.count -= amount;
            this.pizzas += totalRefund;

            window.soundController.playSell();
            this.showToast(`💰 Sold ${amount}x ${upgrade.name} for 🍕 +${this.formatNumber(totalRefund)}!`, 'golden', 2600);
            this.renderUpgrades();
            this.updateUI();
        }
    }

    renderProductionBuildings() {
        // Production diorama boxes removed per user request
    }

    renderUpgrades() {
        // Upgrades sidebar removed per user request
    }

    updateUpgradeAffordability() {
        // Upgrades sidebar removed per user request
    }

    updateRankDisplay() {
        let currentRank = RANKS[0].title;
        for (const r of RANKS) {
            if (this.totalPizzas >= r.min) {
                currentRank = r.title;
            }
        }
        if (this.rankDisplay) {
            this.rankDisplay.textContent = currentRank;
        }
    }

    checkAchievements() {
        let newUnlocked = false;
        this.achievements.forEach(ach => {
            if (!ach.unlocked && ach.req(this)) {
                ach.unlocked = true;
                newUnlocked = true;
                window.soundController.playAchievement();
                this.showToast(`🏆 Achievement Unlocked: <strong>${ach.title}</strong>!`, true);
            }
        });

        if (newUnlocked) {
            this.updateAchievementsUI();
            this.updateUI();
        }
    }

    openAchievementsModal() {
        this.updateAchievementsUI();
        this.achievementsModal.classList.add('open');
    }

    closeAchievementsModal() {
        this.achievementsModal.classList.remove('open');
    }

    updateAchievementsUI() {
        const unlockedCount = this.achievements.filter(a => a.unlocked).length;
        if (this.achievementsBadge) {
            this.achievementsBadge.textContent = `${unlockedCount}/${this.achievements.length}`;
        }
        if (this.achievementBonusPct) {
            this.achievementBonusPct.textContent = `+${unlockedCount}% Production Multiplier`;
        }

        if (this.achievementsGrid) {
            this.achievementsGrid.innerHTML = '';
            this.achievements.forEach(ach => {
                const item = document.createElement('div');
                item.className = `achievement-item ${ach.unlocked ? 'unlocked' : 'locked'}`;
                item.innerHTML = `
                    <div class="ach-icon-box">${ach.unlocked ? ach.icon : '🔒'}</div>
                    <div class="ach-info">
                        <div class="ach-title">${ach.title} ${ach.unlocked ? '✓' : ''}</div>
                        <div class="ach-desc">${ach.desc}</div>
                    </div>
                `;
                this.achievementsGrid.appendChild(item);
            });
        }
    }

    gameLoop(timestamp) {
        const dt = (timestamp - this.lastFrameTime) / 1000;
        this.lastFrameTime = timestamp;

        // Auto generation
        const cps = this.getCPS();
        if (cps > 0 && dt > 0) {
            const earned = cps * dt;
            this.pizzas += earned;
            this.totalPizzas += earned;
        }

        // Combo Click decay
        if (this.comboClickCounter > 0) {
            this.comboClickCounter = Math.max(0, this.comboClickCounter - 4 * dt);
        }

        // Frenzy decay
        if (this.feverActive) {
            this.feverTimer -= dt;
            this.feverCharge = Math.max(0, (this.feverTimer / this.feverDuration) * 100);
            if (this.feverTimer <= 0) {
                this.deactivateFever();
            }
        } else if (this.feverCharge > 0) {
            this.feverCharge = Math.max(0, this.feverCharge - 28 * dt);
        }

        this.feverFill.style.width = `${Math.min(100, Math.max(0, this.feverCharge))}%`;

        // Golden Pizza Spawner Trigger
        if (!this.goldenActive && timestamp >= this.nextGoldenTime) {
            this.spawnGoldenPizza();
        }

        // Render Canvas Particles
        this.renderCanvas(dt);

        // Advance 100x Fast Game Clock
        if (dt > 0) {
            this.updateFastClock(dt);
        }

        // Update displays
        this.updateUI();
        this.updateUpgradeAffordability();

        requestAnimationFrame((t) => this.gameLoop(t));
    }

    updateFastClock(dt) {
        this.fastClockSeconds += dt * 480; // 1 in-game day (86,400s) in exactly 3 real minutes (180s) -> 480x speed!
        const totalSec = Math.floor(this.fastClockSeconds);
        const days = Math.floor(totalSec / 86400) + 1;
        const secInDay = totalSec % 86400;
        const hours24 = Math.floor(secInDay / 3600);
        const mins = Math.floor((secInDay % 3600) / 60);
        const secs = secInDay % 60;
        const period = hours24 >= 12 ? 'PM' : 'AM';
        const hours12 = (hours24 % 12) || 12;

        const timeStr = `${String(hours12).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')} ${period}`;
        const dayStr = `Day ${days} • ⚡ 3m Day`;

        if (this.fastClockTimeEl) {
            this.fastClockTimeEl.textContent = timeStr;
        }
        if (this.fastClockDayEl) {
            this.fastClockDayEl.textContent = dayStr;
        }

        document.querySelectorAll('.comp-clock-time').forEach(el => el.textContent = timeStr);
        document.querySelectorAll('.comp-clock-day').forEach(el => el.textContent = dayStr);

        // Daily payday financial summary when day turns over
        if (days > this.lastProcessedDay) {
            if (this.chefs) {
                let totalGross = 0;
                let totalCost = 0;
                let totalStaff = 0;
                for (const chef of this.chefs) {
                    if (chef.hired > 0) {
                        totalGross += chef.dailyRevenue * chef.hired;
                        totalCost += chef.dailyCost * chef.hired;
                        totalStaff += chef.hired;
                    }
                }
                if (totalStaff > 0) {
                    const dayNet = totalGross - totalCost;
                    this.showToast(`📅 <strong>Day ${days} Payday:</strong> ${totalStaff} Staff produced 💰 +$${this.formatNumber(totalGross)} at 💸 -$${this.formatNumber(totalCost)} wages (Daily Net: 📈 +$${this.formatNumber(dayNet)})`, 'golden', 5000);
                }
            }
            this.lastProcessedDay = days;
        }
    }

    getChefHireCost(chef) {
        if (!chef) return 0;
        const mult = (chef.hired || 0) + 1;
        return chef.dailyCost * mult;
    }

    getTotalHiredChefs() {
        if (!this.chefs) return 0;
        return this.chefs.reduce((sum, c) => sum + (c.hired || 0), 0);
    }

    hireChef(chefId) {
        const chef = this.chefs.find(c => c.id === chefId);
        if (!chef) return;

        // Strict limit: You can only hire 5 staff members completely in total!
        const totalStaff = this.getTotalHiredChefs();
        if (totalStaff >= 5) {
            this.showToast(`⚠️ <strong>Staff Limit Reached:</strong> You can only hire 5 people completely! Dismiss a staff member first to hire someone else.`, '', 3500);
            return;
        }

        if ((chef.hired || 0) >= 5) {
            this.showToast(`⚠️ <strong>Staff Limit Reached:</strong> You can only hire up to 5 of ${chef.name}!`, '', 3200);
            return;
        }

        const hireCost = this.getChefHireCost(chef);

        if (this.pizzas >= hireCost) {
            this.pizzas -= hireCost;
            chef.hired = (chef.hired || 0) + 1;
            const newTotalStaff = this.getTotalHiredChefs();
            window.soundController.playBuy();
            const netDaily = chef.dailyRevenue - chef.dailyCost;
            const multLabel = chef.hired > 1 ? ` (${chef.hired}x Cost)` : '';
            this.showToast(`👨‍🍳 <strong>Hired ${chef.name}!</strong> (Team: ${newTotalStaff}/5 Staff) • Paid 💵 $${this.formatNumber(hireCost)}${multLabel} • Generates 💰 +$${this.formatNumber(chef.dailyRevenue)}/d (Net: +$${this.formatNumber(netDaily)}/d)`, 'golden', 4200);
            this.renderHiringRoster();
            this.updateUI();
            this.checkAchievements();
        } else {
            const multLabel = (chef.hired > 0) ? ` (${chef.hired + 1}x Price)` : '';
            this.showToast(`⚠️ You need at least 💵 $${this.formatNumber(hireCost)} to hire ${chef.name}${multLabel}!`, '', 3000);
        }
    }

    fireChef(chefId) {
        const chef = this.chefs.find(c => c.id === chefId);
        if (!chef || (chef.hired || 0) <= 0) return;

        chef.hired--;
        const newTotalStaff = this.getTotalHiredChefs();
        window.soundController.playSell();
        this.showToast(`👋 Dismissed 1x ${chef.name}. (${newTotalStaff}/5 total staff hired)`, '', 2800);
        this.renderHiringRoster();
        this.updateUI();
    }

    renderHiringRoster() {
        if (!this.hiringFacesGrid || !this.chefs) return;

        const totalStaff = this.getTotalHiredChefs();
        const isTeamFull = totalStaff >= 5;
        const totalNetPerDay = this.chefs.reduce((sum, c) => sum + ((c.dailyRevenue - c.dailyCost) * (c.hired || 0)), 0);

        if (this.hiringCapacityPill) {
            this.hiringCapacityPill.classList.toggle('full', isTeamFull);
        }

        if (this.hiringCapacityCount) {
            this.hiringCapacityCount.innerHTML = `👥 Total Staff Hired: <strong style="color: ${isTeamFull ? '#ef4444' : '#0284c7'};">${totalStaff} / 5</strong> ${isTeamFull ? '(🔒 MAX 5 TEAM CAPACITY)' : '(Slots Open)'} • Daily Net Profit: <strong style="color: #10b981;">+$${this.formatNumber(totalNetPerDay)}/day</strong>`;
        }

        this.hiringFacesGrid.innerHTML = '';

        this.chefs.forEach((chef) => {
            const card = document.createElement('div');
            let tierClass = `candidate-${chef.stars}star`;
            if (chef.id === 'chef_timmy') tierClass += ' candidate-worst';

            const currentHired = chef.hired || 0;
            const isMaxForThisChef = currentHired >= 5;
            const cannotHire = isTeamFull || isMaxForThisChef;
            const nextCost = this.getChefHireCost(chef);
            card.className = `candidate-card ${tierClass} ${currentHired > 0 ? 'is-hired' : ''}`;

            const fullStars = '★'.repeat(chef.stars);
            const emptyStars = '☆'.repeat(5 - chef.stars);
            const singleNetDaily = chef.dailyRevenue - chef.dailyCost;

            let hireBtnLabel = '';
            if (isTeamFull) {
                hireBtnLabel = 'Team Full (5/5)';
            } else if (isMaxForThisChef) {
                hireBtnLabel = 'Max Hired (5/5)';
            } else if (currentHired > 0) {
                hireBtnLabel = `Hire #${currentHired + 1} (${currentHired + 1}x: $${this.formatNumber(nextCost)})`;
            } else {
                hireBtnLabel = `Hire ($${this.formatNumber(nextCost)})`;
            }

            card.innerHTML = `
                <div class="candidate-avatar-wrap">
                    <span class="candidate-face">${chef.emoji}</span>
                </div>
                <div class="candidate-name">${chef.name}</div>
                <div class="candidate-role">${chef.role}</div>
                <div class="candidate-stars">
                    <span class="stars-gold">${fullStars}</span><span class="stars-empty">${emptyStars}</span>
                    <span class="stars-score">${chef.ratingText}</span>
                </div>
                <div class="chef-economy-stats">
                    <div class="chef-stat-row cost-row">
                        <span>Base Wage:</span>
                        <strong>-$${this.formatNumber(chef.dailyCost)}/d</strong>
                    </div>
                    <div class="chef-stat-row income-row">
                        <span>Makes:</span>
                        <strong>+$${this.formatNumber(chef.dailyRevenue)}/d</strong>
                    </div>
                    <div class="chef-stat-row profit-row">
                        <span>Net Profit:</span>
                        <strong>+$${this.formatNumber(singleNetDaily)}/d</strong>
                    </div>
                </div>
                <div class="chef-hired-status">
                    ${currentHired > 0 ? `<span class="hired-badge">Hired: ${currentHired}</span>` :
                        `<span class="unhired-badge">Not Hired (0/5)</span>`}
                </div>
                <div class="chef-action-btn-group">
                    <button class="hire-chef-btn ${cannotHire ? 'full-capacity' : ''}" data-chef="${chef.id}" ${cannotHire ? 'disabled' : ''} title="${isTeamFull ? 'Maximum total team limit of 5 staff reached. Dismiss a staff member to hire someone new.' : (isMaxForThisChef ? 'Maximum limit of 5 reached for this chef' : 'Hire chef')}">
                        <span>${cannotHire ? '🔒' : '➕'}</span> ${hireBtnLabel}
                    </button>
                    ${currentHired > 0 ? `
                        <button class="fire-chef-btn" data-chef="${chef.id}">
                            <span>👋</span> Dismiss (1)
                        </button>
                    ` : ''}
                </div>
            `;

            const hireBtn = card.querySelector(`.hire-chef-btn[data-chef="${chef.id}"]`);
            if (hireBtn && !cannotHire) {
                hireBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.hireChef(chef.id);
                });
            }

            const fireBtn = card.querySelector(`.fire-chef-btn[data-chef="${chef.id}"]`);
            if (fireBtn) {
                fireBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.fireChef(chef.id);
                });
            }

            this.hiringFacesGrid.appendChild(card);
        });
    }

    openComputer() {
        this.computerOpen = true;
        if (this.fullscreenComputer) {
            this.fullscreenComputer.classList.add('active');
        }
        window.soundController.playComputerBoot();
    }

    closeComputer() {
        this.computerOpen = false;
        if (this.clickUpgradesSubscreenOpen) {
            this.closeClickUpgradesSubscreen();
        }
        if (this.hiringSubscreenOpen) {
            this.closeHiringSubscreen();
        }
        if (this.fullscreenComputer) {
            this.fullscreenComputer.classList.remove('active');
        }
        window.soundController.playComputerShutdown();
    }

    openHiringSubscreen() {
        this.hiringSubscreenOpen = true;
        if (this.hiringSubscreen) {
            this.hiringSubscreen.classList.add('active');
        }
        window.soundController.playComputerClick();
    }

    closeHiringSubscreen() {
        this.hiringSubscreenOpen = false;
        if (this.hiringSubscreen) {
            this.hiringSubscreen.classList.remove('active');
        }
        window.soundController.playComputerShutdown();
    }

    openClickUpgradesSubscreen() {
        this.clickUpgradesSubscreenOpen = true;
        if (this.clickUpgradesSubscreen) {
            this.clickUpgradesSubscreen.classList.add('active');
        }
        window.soundController.playComputerClick();
        this.renderClickUpgrades();
    }

    closeClickUpgradesSubscreen() {
        this.clickUpgradesSubscreenOpen = false;
        if (this.clickUpgradesSubscreen) {
            this.clickUpgradesSubscreen.classList.remove('active');
        }
        window.soundController.playComputerShutdown();
    }

    renderClickUpgrades() {
        if (!this.clickUpgradesGrid) return;
        this.clickUpgradesGrid.innerHTML = '';

        const clickItems = this.upgrades.filter(u => u.type === 'click');

        clickItems.forEach(item => {
            const card = document.createElement('div');
            card.setAttribute('data-card-id', item.id);
            const currentLevel = item.count || 0;
            const isMaxed = currentLevel >= 10;
            const hasLevels = currentLevel > 0;
            card.className = `click-upgrade-card ${hasLevels ? 'has-levels' : ''} ${isMaxed ? 'is-maxed' : ''}`;

            const { amount, totalCost } = this.getBulkInfo(item);
            const canAfford = !isMaxed && this.pizzas >= totalCost && amount > 0;
            const singlePower = this.getUnitPower(item);
            const totalItemPower = singlePower * currentLevel;

            let multLabel = '';
            if (isMaxed) {
                multLabel = 'MAX LEVEL (10/10)';
            } else if (this.buyMultiplier === 'max') {
                multLabel = `Buy Max (${amount}x: $${this.formatNumber(totalCost)})`;
            } else if (amount > 1) {
                multLabel = `Buy ${amount}x ($${this.formatNumber(totalCost)})`;
            } else {
                multLabel = `Buy ($${this.formatNumber(totalCost)})`;
            }

            card.innerHTML = `
                <div class="click-upgrade-avatar-wrap">
                    <span class="click-upgrade-icon">${item.icon}</span>
                </div>
                <div class="click-upgrade-name">${item.name}</div>
                <div class="click-upgrade-desc">${item.desc || `Adds +$${this.formatNumber(item.power)} per click`}</div>
                <div class="click-upgrade-stats-box">
                    <div class="click-upgrade-power-row">⚡ +$${this.formatNumber(singlePower)} / clk</div>
                    <div class="click-upgrade-level-row ${isMaxed ? 'maxed-level-text' : ''}">
                        Level: <span class="click-level-badge ${isMaxed ? 'is-maxed' : (hasLevels ? 'has-level' : '')}">${currentLevel}/10</span>${isMaxed ? ' 🌟' : ''}
                    </div>
                    <div class="click-upgrade-total-row">Total: +$${this.formatNumber(totalItemPower)} / clk</div>
                </div>
                <button class="click-upgrade-buy-btn ${isMaxed ? 'full-capacity' : ''}" data-upgrade-id="${item.id}" ${canAfford ? '' : 'disabled'} title="${isMaxed ? 'Maximum level 10 reached' : (canAfford ? 'Click to purchase upgrade' : 'Not enough money')}">
                    <span>${isMaxed ? '🔒' : '🛒'}</span> ${multLabel}
                </button>
            `;

            const buyBtn = card.querySelector('.click-upgrade-buy-btn');
            if (buyBtn) {
                buyBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.buyClickUpgrade(item.id);
                });
            }

            card.addEventListener('click', (e) => {
                if (e.target.closest('.click-upgrade-buy-btn')) return;
                this.buyClickUpgrade(item.id);
            });

            this.clickUpgradesGrid.appendChild(card);
        });

        if (this.storeCpcDisplay) {
            this.storeCpcDisplay.textContent = `+$${this.formatNumber(this.getClickPower())} / click`;
        }
    }

    buyClickUpgrade(upgradeId) {
        const upgrade = this.upgrades.find(u => u.id === upgradeId);
        if (!upgrade) return;

        if ((upgrade.count || 0) >= 10) {
            this.showToast(`🔒 <strong>${upgrade.name}</strong> is already at MAX Level 10!`, '', 2500);
            return;
        }

        const { amount, totalCost } = this.getBulkInfo(upgrade);
        if (this.pizzas >= totalCost && amount > 0) {
            this.pizzas -= totalCost;
            upgrade.count = Math.min(10, (upgrade.count || 0) + amount);

            window.soundController.playBuy();
            const reachedMax = upgrade.count >= 10;
            if (reachedMax) {
                this.showToast(`🏆 <strong>${upgrade.name}</strong> reached <strong>MAX Level 10 / 10</strong>! Tap Power: <strong>+$${this.formatNumber(this.getClickPower())}</strong> / clk`, 'golden', 3800);
            } else {
                this.showToast(`👆 Upgraded <strong>${upgrade.name}</strong> (${upgrade.count}/10)! Tap Power: <strong>+$${this.formatNumber(this.getClickPower())}</strong> / clk`, 'golden', 2800);
            }

            this.checkAchievements();
            // Immediate live in-place update for card, level badge, doubled price, and balance
            this.updateClickUpgradesAffordability();
            this.updateUI();
        } else {
            this.showToast(`⚠️ You need at least 💵 $${this.formatNumber(totalCost)} for ${upgrade.name}!`, '', 2500);
        }
    }

    updateClickUpgradesAffordability() {
        if (!this.clickUpgradesSubscreenOpen || !this.clickUpgradesGrid) return;
        const clickItems = this.upgrades.filter(u => u.type === 'click');
        clickItems.forEach(item => {
            const card = this.clickUpgradesGrid.querySelector(`.click-upgrade-card[data-card-id="${item.id}"]`);
            if (!card) return;

            const currentLevel = item.count || 0;
            const isMaxed = currentLevel >= 10;
            const hasLevels = currentLevel > 0;
            const { amount, totalCost } = this.getBulkInfo(item);
            const canAfford = !isMaxed && this.pizzas >= totalCost && amount > 0;
            const singlePower = this.getUnitPower(item);
            const totalItemPower = singlePower * currentLevel;

            // Update card classes
            card.classList.toggle('has-levels', hasLevels);
            card.classList.toggle('is-maxed', isMaxed);

            // Update level badge
            const levelRow = card.querySelector('.click-upgrade-level-row');
            if (levelRow) {
                levelRow.className = `click-upgrade-level-row ${isMaxed ? 'maxed-level-text' : ''}`;
                levelRow.innerHTML = `Level: <span class="click-level-badge ${isMaxed ? 'is-maxed' : (hasLevels ? 'has-level' : '')}">${currentLevel}/10</span>${isMaxed ? ' 🌟' : ''}`;
            }

            // Update total contribution
            const totalRow = card.querySelector('.click-upgrade-total-row');
            if (totalRow) {
                totalRow.textContent = `Total: +$${this.formatNumber(totalItemPower)} / clk`;
            }

            // Update button text and price
            const btn = card.querySelector('.click-upgrade-buy-btn');
            if (btn) {
                let multLabel = '';
                if (isMaxed) {
                    multLabel = 'MAX LEVEL (10/10)';
                    btn.disabled = true;
                    btn.classList.add('full-capacity');
                } else {
                    btn.classList.remove('full-capacity');
                    btn.disabled = !canAfford;
                    if (this.buyMultiplier === 'max') {
                        multLabel = `Buy Max (${amount}x: $${this.formatNumber(totalCost)})`;
                    } else if (amount > 1) {
                        multLabel = `Buy ${amount}x ($${this.formatNumber(totalCost)})`;
                    } else {
                        multLabel = `Buy ($${this.formatNumber(totalCost)})`;
                    }
                }
                btn.innerHTML = `<span>${isMaxed ? '🔒' : '🛒'}</span> ${multLabel}`;
            }
        });

        if (this.storeCpcDisplay) {
            this.storeCpcDisplay.textContent = `+$${this.formatNumber(this.getClickPower())} / click`;
        }
    }

    renderCanvas(dt) {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Render Steam
        for (const s of this.steamEmbers) {
            s.y += s.vy;
            s.x += s.vx + Math.sin(s.life * 0.05) * 0.3;
            s.life += 1;

            if (s.life < s.maxLife * 0.3) {
                s.alpha = (s.life / (s.maxLife * 0.3)) * s.maxAlpha;
            } else {
                s.alpha = (1 - (s.life - s.maxLife * 0.3) / (s.maxLife * 0.7)) * s.maxAlpha;
            }

            if (s.life >= s.maxLife) {
                s.x = this.canvas.width * 0.5 + (Math.random() - 0.5) * 260;
                s.y = this.canvas.height * 0.7;
                s.life = 0;
            }

            this.ctx.save();
            this.ctx.fillStyle = `rgba(255, 220, 160, ${Math.max(0, s.alpha)})`;
            this.ctx.beginPath();
            this.ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.restore();
        }

        // Render Click Sparks
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vy += p.gravity;
            p.rotation += p.vRot;
            p.life += 1;
            p.alpha = 1 - (p.life / p.maxLife);

            if (p.life >= p.maxLife) {
                this.particles.splice(i, 1);
                continue;
            }

            this.ctx.save();
            this.ctx.translate(p.x, p.y);
            this.ctx.rotate(p.rotation);
            this.ctx.fillStyle = p.color;
            this.ctx.globalAlpha = Math.max(0, p.alpha);
            this.ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
            this.ctx.restore();
        }
    }

    updateUI() {
        const formattedMoney = '$' + this.formatNumber(Math.floor(this.pizzas));
        this.pizzaCountEl.textContent = this.formatNumber(Math.floor(this.pizzas));
        this.cpsDisplay.textContent = '$' + this.formatNumber(this.getCPS(), 1);
        this.cpcDisplay.textContent = '$' + this.formatNumber(this.getClickPower() * (this.feverActive ? (this.frenzyMultiplier || 3) : 1));

        if (this.hiringMoneyVal) {
            this.hiringMoneyVal.textContent = formattedMoney;
        }
        if (this.desktopMoneyVal) {
            this.desktopMoneyVal.textContent = formattedMoney;
        }
        if (this.clickUpgradesMoneyVal) {
            this.clickUpgradesMoneyVal.textContent = formattedMoney;
        }
        if (this.storeCpcDisplay) {
            this.storeCpcDisplay.textContent = `+$${this.formatNumber(this.getClickPower())} / click`;
        }

        this.updateClickUpgradesAffordability();

        if (this.rebirthCountBadge) {
            this.rebirthCountBadge.textContent = this.rebirthCount || 0;
        }

        const unlockedCount = this.achievements.filter(a => a.unlocked).length;
        if (this.achievementsBadge) {
            this.achievementsBadge.textContent = `${unlockedCount}/${this.achievements.length}`;
        }
    }

    openStatsModal() {
        document.getElementById('stat-total-pizzas').textContent = '$' + this.formatNumber(Math.floor(this.totalPizzas));
        document.getElementById('stat-total-clicks').textContent = this.formatNumber(this.totalClicks);
        document.getElementById('stat-click-power').textContent = '$' + this.formatNumber(this.getClickPower());
        document.getElementById('stat-cps').textContent = '$' + this.formatNumber(this.getCPS(), 1);
        document.getElementById('stat-frenzy-count').textContent = this.frenzyCount;
        document.getElementById('stat-golden-caught').textContent = this.goldenCaught;
        document.getElementById('stat-upgrades-bought').textContent = this.getTotalUpgradesCount();
        const unlockedCount = this.achievements.filter(a => a.unlocked).length;
        document.getElementById('stat-achievements-count').textContent = `${unlockedCount} / ${this.achievements.length}`;

        this.statsModal.classList.add('open');
    }

    closeStatsModal() {
        this.statsModal.classList.remove('open');
    }

    showToast(message, type = '', durationMs = 3500) {
        const toast = document.createElement('div');
        let typeClass = '';
        if (type === 'achievement' || type === true) {
            typeClass = 'achievement-toast';
        } else if (type === 'golden') {
            typeClass = 'golden-toast';
        }

        toast.className = `toast-msg ${typeClass}`;
        toast.innerHTML = message;
        this.toastContainer.appendChild(toast);

        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, durationMs);
    }

    formatNumber(num, decimals = 0) {
        if (num === null || num === undefined) return '0';
        if (num < 1000) {
            if (num % 1 !== 0) {
                const dec = decimals > 0 ? decimals : (num < 10 ? 1 : 0);
                return num.toFixed(dec).replace(/\.0$/, '');
            }
            return Math.floor(num).toLocaleString();
        }
        const suffixes = ['', 'K', 'M', 'B', 'T', 'Qa', 'Qi', 'Sx'];
        const i = Math.floor(Math.log10(num) / 3);
        const formatted = (num / Math.pow(10, i * 3)).toFixed(2);
        return `${formatted} ${suffixes[i] || ''}`;
    }

    saveGame() {
        const saveState = {
            pizzas: this.pizzas,
            totalPizzas: this.totalPizzas,
            totalClicks: this.totalClicks,
            frenzyCount: this.frenzyCount,
            goldenCaught: this.goldenCaught,
            rebirthCount: this.rebirthCount || 0,
            chefs: this.chefs.map(c => ({ id: c.id, hired: c.hired || 0 })),
            upgrades: this.upgrades.map(u => ({ id: u.id, count: u.count, masteryTier: u.masteryTier || 0 })),
            achievements: this.achievements.map(a => ({ id: a.id, unlocked: a.unlocked }))
        };
        try {
            localStorage.setItem('artisan_pizza_clicker_save_v11', JSON.stringify(saveState));
        } catch (e) {
            console.error('Failed to save to localStorage', e);
        }
    }

    loadGame() {
        try {
            // Clean up all old save versions to start fresh
            localStorage.removeItem('artisan_pizza_clicker_save_v10');
            localStorage.removeItem('artisan_pizza_clicker_save_v9');
            localStorage.removeItem('artisan_pizza_clicker_save_v8');
            localStorage.removeItem('artisan_pizza_clicker_save_v7');
            localStorage.removeItem('artisan_pizza_clicker_save_v6');
            localStorage.removeItem('artisan_pizza_clicker_save_v5');

            const raw = localStorage.getItem('artisan_pizza_clicker_save_v11');
            if (raw) {
                const data = JSON.parse(raw);
                this.pizzas = data.pizzas !== undefined ? data.pizzas : 1000;
                this.totalPizzas = data.totalPizzas !== undefined ? data.totalPizzas : 1000;
                this.totalClicks = data.totalClicks || 0;
                this.frenzyCount = data.frenzyCount || 0;
                this.goldenCaught = data.goldenCaught || 0;
                this.rebirthCount = data.rebirthCount || 0;

                if (Array.isArray(data.chefs)) {
                    let totalLoaded = 0;
                    data.chefs.forEach(saved => {
                        const target = this.chefs.find(c => c.id === saved.id);
                        if (target) {
                            let count = Math.max(0, saved.hired || 0);
                            if (totalLoaded + count > 5) {
                                count = Math.max(0, 5 - totalLoaded);
                            }
                            target.hired = count;
                            totalLoaded += count;
                        }
                    });
                }

                if (Array.isArray(data.upgrades)) {
                    data.upgrades.forEach(saved => {
                        const target = this.upgrades.find(u => u.id === saved.id);
                        if (target) {
                            target.count = saved.count || 0;
                            target.masteryTier = saved.masteryTier || 0;
                        }
                    });
                }

                if (Array.isArray(data.achievements)) {
                    data.achievements.forEach(saved => {
                        const target = this.achievements.find(a => a.id === saved.id);
                        if (target) {
                            target.unlocked = saved.unlocked || false;
                        }
                    });
                }
            } else {
                this.pizzas = 1000;
                this.totalPizzas = 1000;
                this.chefs = JSON.parse(JSON.stringify(CHEFS));
            }
            this.renderHiringRoster();
        } catch (e) {
            console.warn('Failed to load save data', e);
            this.pizzas = 1000;
            this.totalPizzas = 1000;
            this.chefs = JSON.parse(JSON.stringify(CHEFS));
            this.renderHiringRoster();
        }
    }

    resetSave() {
        try {
            localStorage.removeItem('artisan_pizza_clicker_save_v11');
            localStorage.removeItem('artisan_pizza_clicker_save_v10');
            localStorage.removeItem('artisan_pizza_clicker_save_v9');
            localStorage.removeItem('artisan_pizza_clicker_save_v8');
            localStorage.removeItem('artisan_pizza_clicker_save_v7');
            localStorage.removeItem('artisan_pizza_clicker_save_v6');
            localStorage.removeItem('artisan_pizza_clicker_save_v5');
        } catch (e) { }
        this.pizzas = 1000;
        this.totalPizzas = 1000;
        this.totalClicks = 0;
        this.frenzyCount = 0;
        this.goldenCaught = 0;
        this.rebirthCount = 0;
        this.feverCharge = 0;
        this.feverActive = false;
        this.chefs = JSON.parse(JSON.stringify(CHEFS));
        this.upgrades = JSON.parse(JSON.stringify(UPGRADES));
        this.achievements = JSON.parse(JSON.stringify(ACHIEVEMENTS));
        this.closeStatsModal();
        this.renderUpgrades();
        this.renderProductionBuildings();
        this.renderHiringRoster();
        this.renderClickUpgrades();
        this.updateRankDisplay();
        this.updateUI();
        this.showToast("✨ Game restarted fresh with 🍕 $1,000 Starter Balance!", 'golden', 3500);
    }
}

// Start game
window.addEventListener('DOMContentLoaded', () => {
    window.game = new PizzaClickerGame();
});
