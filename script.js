const cpus = [
    {id: 'cpu1', name: 'AMD Ryzen 5 5600', price: 10899, socket: 'AM4', ramType: 'DDR4'},
    {id: 'cpu2', name: 'AMD Ryzen 5 5600 OEM', price: 11420, socket: 'AM4', ramType: 'DDR4'},
    {id: 'cpu3', name: 'AMD Ryzen 7 5700X', price: 15120, socket: 'AM4', ramType: 'DDR4'},
    {id: 'cpu4', name: 'AMD Ryzen 5 9600X', price: 28999, socket: 'AM5', ramType: 'DDR5'},
    {id: 'cpu5', name: 'AMD Ryzen 7 9800X3D', price: 42000, socket: 'AM5', ramType: 'DDR5'},
    {id: 'cpu9', name: 'AMD Ryzen 5 7600', price: 18999, socket: 'AM5', ramType: 'DDR5'},
    {id: 'cpu10', name: 'AMD Ryzen 7 7800X3D', price: 32999, socket: 'AM5', ramType: 'DDR5'},
    {id: 'cpu6', name: 'Intel Core i5-12400F', price: 12500, socket: 'LGA1700', ramType: 'DDR4'},
    {id: 'cpu7', name: 'Intel Core i5-14600K', price: 26000, socket: 'LGA1700', ramType: 'DDR4'},
    {id: 'cpu8', name: 'Intel Core Ultra 7 265', price: 38999, socket: 'LGA1851', ramType: 'DDR5'},
    {id: 'cpu11', name: 'Intel Core i7-13700KF', price: 31999, socket: 'LGA1700', ramType: 'DDR4'},
    {id: 'cpu12', name: 'Intel Core i3-12100F', price: 7800, socket: 'LGA1700', ramType: 'DDR4'},
    {id: 'cpu13', name: 'AMD Ryzen 9 7950X3D', price: 65000, socket: 'AM5', ramType: 'DDR5'},
    {id: 'cpu14', name: 'AMD Ryzen 5 8400F', price: 13900, socket: 'AM5', ramType: 'DDR5'},
    {id: 'cpu15', name: 'Intel Core i9-14900K', price: 58900, socket: 'LGA1700', ramType: 'DDR4'},
    {id: 'cpu16', name: 'Intel Core Ultra 9 285K', price: 69999, socket: 'LGA1851', ramType: 'DDR5'},
    {id: 'cpu17', name: 'Intel Core i3-14100F', price: 9900, socket: 'LGA1700', ramType: 'DDR4'},
    {id: 'cpu18', name: 'Ryzen 7 5800X3D', price: 43449, socket: 'AM4', ramType: 'DDR4'},
];

const mobos = [
    {id: 'mobo1', name: 'Gigabyte B550 GAMING X V2', price: 9500, socket: 'AM4', ramType: 'DDR4'},
    {id: 'mobo2', name: 'MSI PRO B550-S', price: 11450, socket: 'AM4', ramType: 'DDR4'},
    {id: 'mobo3', name: 'ASRock B550 Phantom Gaming 4', price: 9200, socket: 'AM4', ramType: 'DDR4'},
    {id: 'mobo4', name: 'MSI B650 GAMING PLUS WIFI', price: 18500, socket: 'AM5', ramType: 'DDR5'},
    {id: 'mobo5', name: 'Gigabyte B850M AORUS ELITE', price: 24999, socket: 'AM5', ramType: 'DDR5'},
    {id: 'mobo6', name: 'MSI PRO B760M-A WIFI DDR4', price: 13999, socket: 'LGA1700', ramType: 'DDR4'},
    {id: 'mobo7', name: 'ASUS PRIME B760M-K DDR4', price: 10999, socket: 'LGA1700', ramType: 'DDR4'},
    {id: 'mobo8', name: 'MSI B860 GAMING PLUS WIFI', price: 29999, socket: 'LGA1851', ramType: 'DDR5'},
    {id: 'mobo9', name: 'MSI Z890 GAMING WIFI6E', price: 26999, socket: 'LGA1851', ramType: 'DDR5'},
    {id: 'mobo10', name: 'ASUS TUF GAMING B550-PLUS', price: 12999, socket: 'AM4', ramType: 'DDR4'},
    {id: 'mobo11', name: 'ASRock B650M-HDV/M.2', price: 14999, socket: 'AM5', ramType: 'DDR5'},
    {id: 'mobo12', name: 'Gigabyte Z790 UD AX', price: 22999, socket: 'LGA1700', ramType: 'DDR4'},
    {id: 'mobo13', name: 'ASUS ROG STRIX B650E-F GAMING', price: 32000, socket: 'AM5', ramType: 'DDR5'},
    {id: 'mobo14', name: 'ASRock X670E PRO RS', price: 38900, socket: 'AM5', ramType: 'DDR5'},
    {id: 'mobo15', name: 'ASUS TUF GAMING Z790-PLUS WIFI', price: 27999, socket: 'LGA1700', ramType: 'DDR5'},
    {id: 'mobo16', name: 'MSI PRO H610M-E DDR4', price: 6800, socket: 'LGA1700', ramType: 'DDR4'},
]

const gpus = [
    {id: 'gpu1', name: 'Gigabyte RTX 3050 Windforce OC 6G', price: 32130},
    {id: 'gpu2', name: 'MSI GeForce RTX 5060 VENTUS 2X OC 8GB', price: 64499},
    {id: 'gpu3', name: 'Palit RTX 5060 Dual 8GB', price: 68990},
    {id: 'gpu4', name: 'Gigabyte RTX 5060 WINDFORCE MAX OC 8GB', price: 62000},
    {id: 'gpu5', name: 'PowerColor RX 9060 XT Reaper 16GB', price: 84999},
    {id: 'gpu6', name: 'Sapphire Nitro+ RX 9070 XT 16GB', price: 74999},
    {id: 'gpu7', name: 'ASUS RTX 5090 ROG Astral BTF OC', price: 1054999},
    {id: 'gpu8', name: 'Intel Arc B580 12GB', price: 34999},
    {id: 'gpu9', name: 'NVIDIA RTX 4060 8GB', price: 42999},
    {id: 'gpu10', name: 'AMD RX 7600 8GB', price: 38999},
    {id: 'gpu11', name: 'NVIDIA RTX 4070 Super 12GB', price: 78999},
    {id: 'gpu12', name: 'AMD RX 7800 XT 16GB', price: 71999},
    {id: 'gpu13', name: 'NVIDIA RTX 4090 24GB', price: 250000},
    {id: 'gpu14', name: 'NVIDIA RTX 4080 Super 16GB', price: 140000},
    {id: 'gpu15', name: 'AMD RX 7900 XTX 24GB', price: 125000},
    {id: 'gpu16', name: 'NVIDIA RTX 3060 12GB', price: 34999},
    {id: 'gpu17', name: 'AMD RX 6600 8GB', price: 24999},
    {id: 'gpu18', name: 'Intel Arc A750 8GB', price: 27999},
    {id: 'gpu19',name: 'Palit GeForce RTX 5070 GamingPro', price: 154999},
];

const rams = [
    {id: 'ram1', name: 'Patriot Signature 16GB (2×8) DDR4 3200', price: 14399, ramType: 'DDR4'},
    {id: 'ram2', name: 'Kingston Fury Beast 16GB (2×8) DDR4 3600', price: 15999, ramType: 'DDR4'},
    {id: 'ram3', name: 'Patriot Viper Steel 16GB (2×8) DDR4 3200', price: 15320, ramType: 'DDR4'},
    {id: 'ram4', name: 'Netac DDR4 32GB (2×16) 3200', price: 24999, ramType: 'DDR4'},
    {id: 'ram5', name: 'Kingston Fury Beast 32GB (2×16) DDR5 6000', price: 48999, ramType: 'DDR5'},
    {id: 'ram6', name: 'DDR5 32GB (2×16) 6000', price: 52000, ramType: 'DDR5'},
    {id: 'ram7', name: 'DDR4 16GB (2×8) 3200', price: 13700, ramType: 'DDR4'},
    {id: 'ram8', name: 'G.Skill Trident Z5 32GB (2×16) DDR5 6400', price: 56999, ramType: 'DDR5'},
    {id: 'ram9', name: 'Crucial 16GB (2×8) DDR4 3200', price: 13999, ramType: 'DDR4'},
    {id: 'ram10', name: 'ADATA XPG Lancer 32GB (2×16) DDR5 5600', price: 46999, ramType: 'DDR5'},
    {id: 'ram11', name: 'Corsair Vengeance 32GB (2×16) DDR5 6000', price: 49999, ramType: 'DDR5'},
    {id: 'ram12', name: 'G.Skill Ripjaws V 16GB (2×8) DDR4 3600', price: 14999, ramType: 'DDR4'},
    {id: 'ram13', name: 'TeamGroup T-Force Delta 64GB (2×32) DDR5 6400', price: 95000, ramType: 'DDR5'},
];

const ssds = [
    {id: 'ssd1', name: 'MSI SPATIUM M461 500GB PCI-E 4.0', price: 9850 },
    {id: 'ssd2', name: 'SanDisk Optimus 5100 500GB PCI-E 4.0', price: 10500 },
    {id: 'ssd3', name: 'Kingston NV3 1TB NVMe', price: 14999 },
    {id: 'ssd4', name: 'Samsung 990 EVO Plus 1TB NVMe', price: 16999 },
    {id: 'ssd5', name: '1TB NVMe SSD', price: 12999 },
    {id: 'ssd6', name: 'WD Black SN850X 2TB NVMe', price: 28999 },
    {id: 'ssd7', name: 'Crucial P3 Plus 2TB NVMe', price: 22999 },
    {id: 'ssd8', name: 'Samsung 870 EVO 1TB SATA', price: 13999 },
    {id: 'ssd9', name: 'Samsung 990 PRO 2TB NVMe', price: 31999 },
    {id: 'ssd10', name: 'Kingston KC3000 1TB NVMe', price: 17999 },
    {id: 'ssd11', name: 'WD Blue SN580 1TB NVMe', price: 13999 },
    {id: 'ssd12', name: 'Seagate BarraCuda 4TB HDD', price: 11500 },
];

const psus = [
    {id: 'psu1', name: 'DeepCool PF500 500W', price: 3680 },
    {id: 'psu2', name: 'DeepCool PF750 750W', price: 4340 },
    {id: 'psu3', name: 'GamerStorm PF650X 650W', price: 4430 },
    {id: 'psu4', name: '1STPLAYER NGDP Gold 850W', price: 7990 },
    {id: 'psu5', name: 'DeepCool PN850D 850W Gold', price: 9999 },
    {id: 'psu6', name: 'be quiet! System Power 10 650W', price: 7490 },
    {id: 'psu7', name: 'Corsair RM850e 850W Gold', price: 14999 },
    {id: 'psu8', name: 'Chieftec Proton 600W', price: 3990 },
    {id: 'psu9', name: 'Seasonic Focus GX-750 750W Gold', price: 12900 },
    {id: 'psu10', name: 'be quiet! Straight Power 12 1000W', price: 24900 },
    {id: 'psu11', name: 'MSI MAG A750GL PCIE5 750W', price: 8900 },
    {id: 'psu12', name: 'AeroCool VX PLUS 500W', price: 2900 },
]

const cases = [
    {id: 'case1', name: 'Ginzzu A400', price: 1650 },
    {id: 'case2', name: 'Zalman ZM-T6 Black', price: 3300 },
    {id: 'case3', name: 'ID-COOLING Ware 310', price: 2720 },
    {id: 'case4', name: '1STPLAYER CV6 ARGB', price: 4500 },
    {id: 'case5', name: 'Lian Li Vector V100RX', price: 8900 },
    {id: 'case6', name: 'Fractal Design Pop Air', price: 7990 },
    {id: 'case7', name: 'NZXT H5 Flow', price: 9490 },
    {id: 'case8', name: 'Aerocool Trinity Mini', price: 2990 },
    {id: 'case9', name: 'Corsair 4000D Airflow', price: 10900 },
    {id: 'case10', name: 'Montech AIR 903 MAX', price: 7500 },
    {id: 'case11', name: 'Lian Li O11 Dynamic EVO', price: 18500 },
    {id: 'case12', name: 'DeepCool CH510', price: 6900 },
];

const coolers = [
    {id: 'cooler1', name: 'ID-COOLING SE-903-SD V3', price: 1200 },
    {id: 'cooler2', name: 'DeepCool AG400', price: 1810 },
    {id: 'cooler3', name: 'ID-COOLING SE-224-XTS Black', price: 2090 },
    {id: 'cooler4', name: 'Thermalright Peerless Assassin 120 SE', price: 3500 },
    {id: 'cooler5', name: 'Lian Li Galahad II Trinity 360 (СЖО)', price: 12999 },
    {id: 'cooler6', name: 'Noctua NH-U12S redux', price: 6990 },
    {id: 'cooler7', name: 'DeepCool AK620', price: 5490 },
    {id: 'cooler8', name: 'Arctic Liquid Freezer III 240', price: 9990 },
    {id: 'cooler9', name: 'Noctua NH-D15 chromax.black', price: 13990 },
    {id: 'cooler10', name: 'DeepCool LS520 SE (СЖО)', price: 6990 },
    {id: 'cooler11', name: 'Thermalright Assassin X 120 Refined', price: 1900 },
    {id: 'cooler12', name: 'NZXT Kraken 360 (СЖО)', price: 24990 },
];

const selections = {
    cpu: null, mobo: null, gpu: null, ram: null,
    ssd: null, psu: null, case: null, cooler: null,
};

const componentData = {
    cpu: cpus, mobo: mobos, gpu: gpus, ram: rams,
    ssd: ssds, psu: psus, case: cases, cooler: coolers,
};

function formatPrice(p) {
    return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(p);
}

function populateSelect(selectId, items) {
    const select = document.getElementById(selectId);
    if (!select) return;
    select.innerHTML = '<option value="">Выбор</option>';
    items.forEach(item => {
        const opt = document.createElement('option');
        opt.value = item.id;
        opt.textContent = `${item.name} - ${formatPrice(item.price)}`;
        select.appendChild(opt);
    });
}

Object.keys(componentData).forEach(key => populateSelect(key, componentData[key]));

function findItem(list, id) {
    return list.find(item => item.id === id) || null;
}

function updateSummary() {
    let total = 0;
    Object.keys(selections).forEach(key => {
        const row = document.getElementById(`row-${key}`);
        if (!row) return;
        
        const item = selections[key];
        const priceEl = document.getElementById(`price-${key}`);
        const nameEl = row.querySelector('.summary-name');

        if (item) {
            total += item.price;
            row.classList.remove('empty');
            nameEl.textContent = item.name;
            row.querySelector('.summary-price').textContent = formatPrice(item.price);
            if (priceEl) priceEl.textContent = `Цена: ${formatPrice(item.price)}`;
        } else {
            row.classList.add('empty');
            nameEl.textContent = nameEl.getAttribute('data-default');
            row.querySelector('.summary-price').textContent = '—';
            if (priceEl) priceEl.textContent = '';
        }
    });

    const totalEl = document.getElementById('total');
    if (totalEl) {
        totalEl.textContent = formatPrice(total);
        totalEl.classList.toggle('zero', total === 0);
    }
    checkCompatibility();
}

function checkCompatibility() {
    const msgEl = document.getElementById('compatibility-msg');
    if (!msgEl) return;
    
    const warnings = [];
    const cpu = selections.cpu;
    const mobo = selections.mobo;
    const ram = selections.ram;

    if (cpu && mobo && cpu.socket !== mobo.socket) {
        warnings.push(`Сокет процессора ${cpu.socket} не совпадает с сокетом платы ${mobo.socket}.`);
    }
    if (ram && mobo && ram.ramType !== mobo.ramType) {
        warnings.push(`Память ${ram.ramType} не подходит к плате с ${mobo.ramType}.`);
    }
    if (cpu && ram && !mobo && cpu.ramType !== ram.ramType) {
        warnings.push(`Процессор работает с ${cpu.ramType}, выбрана ${ram.ramType}.`);
    }

    ['cpu', 'mobo', 'ram'].forEach(k => {
        const el = document.getElementById(`card-${k}`);
        if (el) el.classList.remove('incompatible');
    });

    if (warnings.length > 0) {
        msgEl.style.display = 'block';
        msgEl.className = 'warning';
        msgEl.innerHTML = warnings.join('<br>');
        if (cpu && mobo && cpu.socket !== mobo.socket) {
            const c1 = document.getElementById('card-cpu');
            const c2 = document.getElementById('card-mobo');
            if (c1) c1.classList.add('incompatible');
            if (c2) c2.classList.add('incompatible');
        }
        if (ram && mobo && ram.ramType !== mobo.ramType) {
            const c1 = document.getElementById('card-ram');
            const c2 = document.getElementById('card-mobo');
            if (c1) c1.classList.add('incompatible');
            if (c2) c2.classList.add('incompatible');
        }
    } else if (cpu && mobo && ram) {
        msgEl.style.display = 'block';
        msgEl.className = 'warning ok';
        msgEl.textContent = 'Совместимость в норме';
    } else {
        msgEl.style.display = 'none';
    }
}

Object.keys(componentData).forEach(key => {
    const el = document.getElementById(key);
    if (el) {
        el.addEventListener('change', (e) => {
            const id = e.target.value;
            selections[key] = id ? findItem(componentData[key], id) : null;
            updateSummary();
        });
    }
});

const resetBtn = document.getElementById('reset');
if (resetBtn) {
    resetBtn.addEventListener('click', () => {
        Object.keys(selections).forEach(key => {
            selections[key] = null;
            const el = document.getElementById(key);
            if (el) el.value = '';
        });
        updateSummary();
    });
}

document.querySelectorAll('.summary-name').forEach(el => {
    el.setAttribute('data-default', el.textContent);
});

function showPage(name) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));

    const page = document.getElementById(`page-${name}`);
    const btn = document.querySelector(`.nav-btn[data-page="${name}"]`);
    if (page) page.classList.add('active');
    if (btn) btn.classList.add('active');
    
    if (name === 'fps') renderFps();
}

document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => showPage(btn.dataset.page));
});

document.querySelectorAll('.home-card[data-goto]').forEach(card => {
    card.addEventListener('click', () => showPage(card.dataset.goto));
});

const cpuPower = {
    'cpu1': 100, 'cpu2': 100, 'cpu3': 110, 'cpu4': 140, 'cpu5': 180,
    'cpu6': 105, 'cpu7': 135, 'cpu8': 160, 'cpu9': 130, 'cpu10': 160,
    'cpu11': 145, 'cpu12': 80,
    'cpu13': 190,
    'cpu14': 110,
    'cpu15': 195,
    'cpu16': 200,
    'cpu17': 90,
    'cpu18': 138
};

const gpuPower = {
    'gpu1': 55, 'gpu2': 100, 'gpu3': 105, 'gpu4': 102, 'gpu5': 120, 'gpu6': 145,
    'gpu7': 260, 'gpu8': 85, 'gpu9': 90, 'gpu10': 80, 'gpu11': 130, 'gpu12': 125,
    'gpu13': 230,
    'gpu14': 190,
    'gpu15': 185,
    'gpu16': 70,
    'gpu17': 55,
    'gpu18': 65,
    'gpu19': 138 
};

const games = {
    'cs2': { name: 'CS2', factor: 2.6 },
    'dota2': { name: 'Dota 2', factor: 2.3 },
    'gta5': { name: 'GTA V', factor: 1.4 },
    'cyberpunk': { name: 'Cyberpunk 2077', factor: 0.7 },
    'witcher3': { name: 'The Witcher 3', factor: 1.0 },
    'fortnite': { name: 'Fortnite', factor: 1.6 },
    'minecraft': { name: 'Minecraft', factor: 2.8 },
    'rdr2': { name: 'Red Dead Redemption 2', factor: 0.8 },
};

const resFactor  = { '1080': 1.0, '1440': 0.65, '2160': 0.4 };
const qualityFactor = { low: 1.4, medium: 1.15, high: 1.0, ultra: 0.8 };

const fpsCpuSelect = document.getElementById('fps-cpu');
if (fpsCpuSelect) {
    cpus.forEach(c => {
        const opt = document.createElement('option');
        opt.value = c.id;
        opt.textContent = c.name;
        fpsCpuSelect.appendChild(opt);
    });
}

const fpsGpuSelect = document.getElementById('fps-gpu');
if (fpsGpuSelect) {
    gpus.forEach(g => {
        const opt = document.createElement('option');
        opt.value = g.id;
        opt.textContent = g.name;
        fpsGpuSelect.appendChild(opt);
    });
}

const fpsGameSelect = document.getElementById('fps-game');
if (fpsGameSelect) {
    Object.entries(games).forEach(([key, g]) => {
        const opt = document.createElement('option');
        opt.value = key;
        opt.textContent = g.name;
        fpsGameSelect.appendChild(opt);
    });
}

const fpsResult = document.getElementById('fps-result');
const fpsValue  = fpsResult ? fpsResult.querySelector('.fps-value') : null;
const fpsWarning = document.getElementById('fps-warning');

function renderFps() {
    if (!fpsResult || !fpsValue) return;

    const cpuId   = fpsCpuSelect ? fpsCpuSelect.value : '';
    const gpuId   = fpsGpuSelect ? fpsGpuSelect.value : '';
    const gameKey = fpsGameSelect ? fpsGameSelect.value : '';
    
    const fpsResEl = document.getElementById('fps-res');
    const fpsQualEl = document.getElementById('fps-quality');
    const res = fpsResEl ? fpsResEl.value : '1080';
    const quality = fpsQualEl ? fpsQualEl.value : 'high';

    fpsResult.classList.remove('good', 'warn', 'bad', 'empty');
    if (fpsWarning) fpsWarning.style.display = 'none';

    if (!cpuId || !gpuId || !gameKey) {
        fpsValue.textContent = '—';
        fpsResult.classList.add('empty');
        
        if (fpsWarning && gpuId && gameKey && !cpuId) {
            fpsWarning.style.display = 'block';
            fpsWarning.className = 'warning';
            fpsWarning.textContent = 'Выберите процессор для расчёта ФПС.';
        }
        return;
    }

    const cPower = cpuPower[cpuId] || 100;
    const gPower = gpuPower[gpuId] || 60;
    const game = games[gameKey];

    let cpuFpsLimit = cPower * game.factor * qualityFactor[quality] * 1.5; 
    let gpuFpsLimit = gPower * game.factor * resFactor[res] * qualityFactor[quality];

    let finalFps = Math.min(cpuFpsLimit, gpuFpsLimit);
    finalFps = Math.round(finalFps);

    fpsValue.textContent = finalFps;

    if (finalFps >= 100) fpsResult.classList.add('good');
    else if (finalFps >= 50) fpsResult.classList.add('warn');
    else fpsResult.classList.add('bad');

    const diff = Math.abs(cpuFpsLimit - gpuFpsLimit);
    const maxLimit = Math.max(cpuFpsLimit, gpuFpsLimit);

    if (diff > maxLimit * 0.4 && fpsWarning) { 
        fpsWarning.style.display = 'block';
        fpsWarning.className = 'warning'; 
        
        if (gpuFpsLimit < cpuFpsLimit) {
            fpsWarning.textContent = 'Процессор слишком мощный для этой видеокарты. Упор в GPU).';
        } else {
            fpsWarning.textContent = 'Видеокарта слишком мощная для этого процессора. Упор в CPU.';
        }
    }
}

[fpsCpuSelect, fpsGpuSelect, fpsGameSelect, document.getElementById('fps-res'), document.getElementById('fps-quality')].forEach(el => {
    if(el) el.addEventListener('change', renderFps);
});

const presets = {
    0: {
        cpu: 'cpu1', mobo: 'mobo1', gpu: 'gpu1', ram: 'ram1',
        ssd: 'ssd5', psu: 'psu1', case: 'case1', cooler: 'cooler1'
    },
    1: {
        cpu: 'cpu6', mobo: 'mobo7', gpu: 'gpu9', ram: 'ram2',
        ssd: 'ssd3', psu: 'psu2', case: 'case2', cooler: 'cooler2'
    },
    2: {
        cpu: 'cpu10', mobo: 'mobo5', gpu: 'gpu13', ram: 'ram8',
        ssd: 'ssd9', psu: 'psu10', case: 'case11', cooler: 'cooler12'
    }
};
document.querySelectorAll('.preset-card').forEach((card, index) => {
    card.addEventListener('click', () => {
        const preset = presets[index];
        if (!preset) return;
        Object.keys(preset).forEach(key => {
            const id = preset[key];
            const item = findItem(componentData[key], id);
            selections[key] = item || null;
            const selectEl = document.getElementById(key);
            if (selectEl) selectEl.value = id;
        });

        updateSummary();
        showPage('config');
    });
});

        updateSummary();
        showPage('config');
    });
});
updateSummary();
renderFps();
