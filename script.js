function showPage(name) {
    const pages = document.querySelectorAll(".page");
    for (let i = 0; i < pages.length; i++) {
        pages[i].classList.remove("active");
    }
    document.getElementById(name).classList.add("active");
    const btns = document.querySelectorAll(".menu button");
    for (let i = 0; i < btns.length; i++) {
        btns[i].classList.remove("active");
    }
    document.getElementById("btn-" + name).classList.add("active");
}
function getOption(id) {
    const sel = document.getElementById(id);
    return sel.options[sel.selectedIndex];
}
function updateTotal() {
    const ids = ["cpu", "motherboard", "gpu", "ram", "ssd", "psu", "case", "cooler"];
    let total = 0;
    let html = "";
    for (let i = 0; i < ids.length; i++) {
        const id = ids[i];
        const opt = getOption(id);
        const priceBox = document.getElementById("price-" + id);
        if (opt && opt.value) {
            const price = Number(opt.dataset.price);
            total += price;
            priceBox.textContent = price.toLocaleString("ru-RU") + " ₽";
            html += '<div class="summary-row">' + opt.textContent.split(" — ")[0] + "</div>";
        } else {
            priceBox.textContent = "";
        }
    }
    document.getElementById("summary").innerHTML = html;
    document.getElementById("total").textContent = total.toLocaleString("ru-RU") + " ₽";
    checkCompatibility();
}
function checkCompatibility() {
    const cpu = getOption("cpu");
    const motherboard = getOption("motherboard");
    const ram = getOption("ram");
    const warn = document.getElementById("warning");
    if (cpu.value && motherboard.value && cpu.dataset.socket !== motherboard.dataset.socket) {
        warn.textContent = "Сокет процессора и платы не совпадает!";
        warn.className = "warning";
    } else if (ram.value && motherboard.value && ram.dataset.ram !== motherboard.dataset.ram) {
        warn.textContent = "Тип памяти не подходит к материнской плате!";
        warn.className = "warning";
    } else if (cpu.value && ram.value && !motherboard.value && cpu.dataset.ram !== ram.dataset.ram) {
        warn.textContent = "Процессор работает с другим типом памяти!";
        warn.className = "warning";
    } else if (cpu.value && motherboard.value && ram.value) {
        warn.textContent = "Совместимость в порядке";
        warn.className = "warning ok";
    } else {
        warn.textContent = "";
    }
}
function resetConfig() {
    const ids = ["cpu", "motherboard", "gpu", "ram", "ssd", "psu", "case", "cooler"];
    for (let i = 0; i < ids.length; i++) {
        document.getElementById(ids[i]).value = "";
    }
    updateTotal();
}
function loadPreset(index) {
    const presets = [
        { cpu: "cpu1", motherboard: "motherboard1", gpu: "gpu1", ram: "ram1", ssd: "ssd2", psu: "psu2", case: "case1", cooler: "cooler1" },
        { cpu: "cpu5", motherboard: "motherboard3", gpu: "gpu2", ram: "ram1", ssd: "ssd2", psu: "psu2", case: "case2", cooler: "cooler2" },
        { cpu: "cpu4", motherboard: "motherboard2", gpu: "gpu5", ram: "ram3", ssd: "ssd3", psu: "psu4", case: "case4", cooler: "cooler4" }
    ];
    const preset = presets[index];
    for (const key in preset) {
        document.getElementById(key).value = preset[key];
    }
    updateTotal();
    showPage("config");
}
const games = {
    cs2: 2.6,
    dota2: 2.3,
    gta5: 1.4,
    cyberpunk: 0.7,
    minecraft: 2.8
};
const resFactor = { "1080": 1, "1440": 0.65, "2160": 0.4 };
const qualFactor = { low: 1.4, medium: 1.15, high: 1, ultra: 0.8 };
function calcFps() {
    const cpu = getOption("fps-cpu");
    const gpu = getOption("fps-gpu");
    const gameKey = document.getElementById("fps-game").value;
    const res = document.getElementById("fps-res").value;
    const quality = document.getElementById("fps-quality").value;
    const result = document.getElementById("fps-result");
    const warn = document.getElementById("fps-warning");
    warn.textContent = "";
    warn.className = "warning";
    if (!cpu.value || !gpu.value || !gameKey) {
        result.textContent = "— FPS";
        if (gpu.value && gameKey && !cpu.value) {
            warn.textContent = "Выберите процессор";
        }
        return;
    }
    const cpuPower = Number(cpu.dataset.power);
    const gpuPower = Number(gpu.dataset.power);
    const game = games[gameKey];
    const cpuFps = cpuPower * game * qualFactor[quality] * 1.5;
    const gpuFps = gpuPower * game * resFactor[res] * qualFactor[quality];
    const fps = Math.round(Math.min(cpuFps, gpuFps));
    result.textContent = fps + " FPS";
    if (cpuFps < gpuFps * 0.6) {
        warn.textContent = "Процессор ограничивает видеокарту";
    } else if (gpuFps < cpuFps * 0.6) {
        warn.textContent = "Видеокарта ограничивает процессор";
    }
}
updateTotal();
calcFps();
