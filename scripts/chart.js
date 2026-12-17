"use strict";

const globalConfigs = {
    game: null,
    gameCharacters: null,
    selectedDifficulty: null,
    englishName: null,
    overallWRCharacter: null,
    defaultGame: "th13",
    isPc98: false,
    pc98Games: ["th01", "th02", "th03", "th04", "th05"],
    allGames: ['th01', 'th02', 'th03', 'th04', 'th05', 'th06', 'th07', 'th08', 'th09', 'th10', 'th11', 'th12', 'th128', 'th13', 'th14', 'th15', 'th16', 'th17', 'th18', 'th20'],
    baseJsonPath: "https://raw.githubusercontent.com/Nylilsa/wr-replays/refs/heads/main/json"
}

const gameColors = {
    th01: '#B6423C',
    th02: '#7D3884',
    th03: '#FFD700',
    th04: '#90EE90',
    th05: '#AE11D5',
    th06: '#FF0000',
    th07: '#FF8ED2',
    th08: '#333399',
    th09: '#058060',
    th95: '#009973',
    th10: '#96B300',
    th11: '#591400',
    th12: '#4169E1',
    th125: '#7D3884',
    th128: '#00C8C8',
    th13: '#4A808C',
    th14: '#AA7777',
    th143: '#B6423C',
    th15: '#6A47BE',
    th16: '#176E0E',
    th165: '#AE11D5',
    th17: '#190E0E',
    th18: '#1DD294',
    th185: '#F58225',
    th19: '#4CD810',
    th20: '#123456', // temporary clr
};

const names1 = {
    "th01": { "game_number": "1", "abbreviation": "HRtP", "jp": "靈異伝", "en": "Highly Responsive to Prayers" },
    "th02": { "game_number": "2", "abbreviation": "SoEW", "jp": "封魔録", "en": "The Story of Eastern Wonderland" },
    "th03": { "game_number": "3", "abbreviation": "PoDD", "jp": "夢時空", "en": "Phantasmagoria of Dim. Dream" },
    "th04": { "game_number": "4", "abbreviation": "LLS", "jp": "幻想郷", "en": "Lotus Land Story" },
    "th05": { "game_number": "5", "abbreviation": "MS", "jp": "怪綺談", "en": "Mystic Square" },
    "th06": { "game_number": "6", "abbreviation": "EoSD", "jp": "紅魔郷", "en": "The Embodiment of Scarlet Devil" },
    "th07": { "game_number": "7", "abbreviation": "PCB", "jp": "妖々夢", "en": "Perfect Cherry Blossom" },
    "th08": { "game_number": "8", "abbreviation": "IN", "jp": "永夜抄", "en": "Imperishable Night" },
    "th09": { "game_number": "9", "abbreviation": "PoFV", "jp": "花映塚", "en": "Phantasmagoria of Flower View" },
    "th95": { "game_number": "9.5", "abbreviation": "StB", "jp": "文花帖", "en": "Shoot the Bullet" },
    "th10": { "game_number": "10", "abbreviation": "MoF", "jp": "風神録", "en": "Mountain of Faith" },
    "th11": { "game_number": "11", "abbreviation": "SA", "jp": "地霊殿", "en": "Subterranean Animism" },
    "th12": { "game_number": "12", "abbreviation": "UFO", "jp": "星蓮船", "en": "Undefined Fantastic Object" },
    "th125": { "game_number": "12.5", "abbreviation": "DS", "jp": "ダブルスポイラー", "en": "Double Spoiler" },
    "th128": { "game_number": "12.8", "abbreviation": "GFW", "jp": "妖精大戦争", "en": "Great Fairy Wars" },
    "th13": { "game_number": "13", "abbreviation": "TD", "jp": "神霊廟", "en": "Ten Desires" },
    "th14": { "game_number": "14", "abbreviation": "DDC", "jp": "輝針城", "en": "Double Dealing Character" },
    "th143": { "game_number": "14.3", "abbreviation": "ISC", "jp": "弾幕アマノジャク", "en": "Impossible Spell Card" },
    "th15": { "game_number": "15", "abbreviation": "LoLK", "jp": "紺珠伝", "en": "Legacy of Lunatic Kingdom" },
    "th16": { "game_number": "16", "abbreviation": "HSiFS", "jp": "天空璋", "en": "Hidden Star in Four Seasons" },
    "th165": { "game_number": "16.5", "abbreviation": "VD", "jp": "秘封ナイトメアダイアリー", "en": "Violet Detector" },
    "th17": { "game_number": "17", "abbreviation": "WBaWC", "jp": "鬼形獣", "en": "Wily Beast and Weakest Creature" },
    "th18": { "game_number": "18", "abbreviation": "UM", "jp": "虹龍洞", "en": "Unconnected Marketeers" },
    "th185": { "game_number": "18.5", "abbreviation": "100BM", "jp": "バレットフィリア達の闇市場", "en": "100th Black Market" },
    "th19": { "game_number": "19", "abbreviation": "UDoALG", "jp": "獣王園", "en": "Unfinished Dream of All Living Ghost" },
    "th20": { "game_number": "20", "abbreviation": "FW", "jp": "錦上京", "en": "Fossilized Wonders" },
}

const colorsForChart = {
    th01: { "colors": ['#36a2eb', '#ff6384'] },
    th02: { "colors": ['#36a2eb', '#ff6384', '#ff9f40'] },
    th03: { "colors": ['#36a2eb', '#ff6384', '#4bc0c0', '#ff9f40', '#9966ff', '#ffcd56', '#c9cbcf', '#287233', '#6C3B2A'] },
    th04: { "colors": ['#dc241f', 'd0#e69a9a', '#afae17', 'd0#348bd1'] },
    th05: { "colors": ['#dc241f', '#afae17', '#36a2eb', '#ff6384'] },
    th06: { "colors": ['#dc241f', 'd0#e69a9a', '#afae17', 'd0#348bd1'] },
    th07: { "colors": ['#dc241f', 'd0#e69a9a', '#afae17', 'd0#348bd1', '#BEBEBE', 'd0#BEBEBE'] },
    th08: { "colors": ['#ff0081', '#a4e810', '#bd6c5e', '#ff9f40', 'd0#dc241f', 'd1#A020F0', 'd0#FFFF00', 'd1#32CD32', 'd0#888888', 'd1#e34234', 'd0#BBBBBB', 'd1#FF00FF'] },
    th09: { "colors": ['#36a2eb', '#ff6384', '#4bc0c0', '#ff9f40', '#9966ff', '#ffcd56', '#c9cbcf', '#287233', '#6C3B2A', '#ff0000', '#32CD32', '#777777', '#AE11D5', '#1DD294'] },
    th10: { "colors": ['#dc241f', 'd0#EF806F', 'd1#F3B5A5', '#2877C7', 'd0#7650C9', 'd1#35A9B5'] },
    th11: { "colors": ['#dc241f', 'd0#EF806F', 'd1#F3B5A5', '#2877C7', 'd0#7650C9', 'd1#35A9B5'] },
    th12: { "colors": ['#dc241f', 'd0#e69a9a', '#afae17', 'd0#348bd1', '#287D43', 'd0#83C95B'] },
    th128: { "colors": ['#00C8C8'] },
    th128other: { "colors": ['#36a2eb', '#ff6384', '#4bc0c0', '#ff9f40', '#9966ff', '#ffcd56'] },
    th13: { "colors": ['#dc241f', '#afae17', '#29A34A', '#BBBBBB'] },
    th14: { "colors": ['#dc241f', 'd0#e69a9a', '#afae17', 'd0#348bd1', '#676767', 'd0#B8B8B8'] },
    th15: { "colors": ['#dc241f', '#afae17', '#29A34A', '#6A47BE'] },
    th16: { "colors": ['#dc241f', '#00C8C8', '#ff9f40', '#afae17'] },
    th16other: { "colors": ['#FF9FC9', '#50D030', '#FF8800', '#465CF0', 'd0#FF9FC9', 'd0#50D030', 'd0#FF8800', 'd0#465CF0', 'd1#FF9FC9', 'd1#50D030', 'd1#FF8800', 'd1#465CF0', 'd2#FF9FC9', 'd2#50D030', 'd2#FF8800', 'd2#465CF0'] },
    th17: { "colors": ['#FF4F51', '#8DFB78', '#7E59D9', 'd0#FF4F51', 'd0#8DFB78', 'd0#7E59D9', 'd1#FF4F51', 'd1#8DFB78', 'd1#7E59D9'] },
    th18: { "colors": ['#dc241f', '#afae17', '#888888', '#29A34A'] },
    th20: { "colors": ['#dc241f', 'd0#dc241f', '#348BD1', 'd0#348BD1', '#E6C52A', 'd0#E6C52A', '#29A34A', 'd0#29A34A', 'd1#DC241F', 'd2#DC241F', 'd1#348BD1', 'd2#348BD1', 'd1#E6C52A', 'd2#E6C52A', 'd1#29A34A', 'd2#29A34A'] },
}


class Points {
    constructor(date, score, player) {
        this.x = date;
        this.y = score;
        this.player = player;
    }
}

class Data {
    constructor(data, label, color, colorsWithOpacity) {
        let length;
        this.radius = 3.5;
        if (color[0] == 'd') {
            const dashedLength = [3, 6, 12, 18];
            const point = ['rect', 'triangle', 'rectRot', 'star'];
            const r = [4.5, 4.5, 4, 6];
            length = dashedLength[color[1]];
            this.pointStyle = point[color[1]];
            this.borderDash = [length, length];
            this.radius = r[color[1]];
            color = color.slice(2);
        }
        this.borderWidth = 1.5;
        this.label = label;
        this.data = data;
        this.stepped = true;
        this.pointBackgroundColor = colorsWithOpacity;
        this.pointBorderColor = colorsWithOpacity;
        this.borderColor = color;
    }
}

function callChartJS(fetchedData, time, func) {
    const cond = (globalConfigs.game != "th16" && globalConfigs.game != "th128") || globalConfigs.selectedDifficulty == 'Extra';
    const colors = cond ? colorsForChart[globalConfigs.game]['colors'] : colorsForChart[`${globalConfigs.game}other`]['colors'];
    const colorsWithOpacity = colors.map(color => {
        if (color[0] == 'd') {
            color = color.slice(2);
        }
        return `${color}80`;
    });
    const wrapper = document.getElementById("wr-chart-wrapper");
    const ctx = document.createElement("canvas");
    ctx.setAttribute("class", 'wr-chart');
    wrapper.appendChild(ctx);
    const chartChecker = document.getElementsByClassName('wr-chart');
    if (chartChecker.length != 1) { // removes old and allows for new to be generated
        chartChecker[0].parentNode.removeChild(chartChecker[0])
    }
    let dataset = [];
    for (let i = 0; i < fetchedData.length; i++) {
        const arr = [];
        fetchedData[i].forEach(subelement => {
            const dateObject = subelement.date.replaceAll("/", "-");
            arr.push(new Points(dateObject, subelement.score, subelement.name))
        });
        const character = globalConfigs.gameCharacters[fetchedData.indexOf(fetchedData[i])];
        const playerData = new Data(arr, character, colors[i], colorsWithOpacity[i]);
        dataset.push(playerData);
    }
    new Chart(ctx, {
        maintainAspectRatio: true,
        type: 'line',
        data: {
            labels: [],
            datasets: dataset,
        },
        plugins: [{
            id: 'htmlLegend',
            afterUpdate(chart, args, options) {
                createLegend(chart, args, options, colors, func);
            }
        }
        ],
        options: {
            animation: {
                duration: 0
            },
            maintainAspectRatio: false,
            scales: {
                x: {
                    type: 'time',
                    time: {
                        unit: time,
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)',
                    },
                    title: {
                        display: true,
                        text: 'Date'
                    }
                },
                y: {
                    beginAtZero: false,
                    ticks: {
                        callback: function (value) {
                            return roundedTicks(value);
                        }
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.05)',
                    },
                    title: {
                        display: true,
                        text: 'Score'
                    }
                }
            },
            plugins: {
                colors: {
                    enabled: true,
                },
                legend: {
                    display: false,
                    position: 'bottom',
                    reverse: false,
                    rtl: false,
                    labels: {
                        boxWidth: 40,
                    },
                },
                htmlLegend: {
                    // ID of the container to put the legend in
                    containerID: 'legend-container',
                },
                title: {
                    display: true,
                    text: `${globalConfigs.englishName} WR History ${globalConfigs.selectedDifficulty}`,
                },
                subtitle: {
                    display: true,
                    text: 'Click on a category in the legend to toggle its visibility'
                },
                tooltip: {
                    callbacks: {
                        title: function (context) {
                            const char = context[0]['dataset']['label'];
                            return "Category: " + char;
                        },
                        beforeLabel: function (context) {
                            const score = context['formattedValue'];
                            return "Score: " + score;
                        },
                        label: function (context) {
                            const player = context['raw']['player'];
                            return "Player: " + player;
                        },
                        afterLabel: function (context) {
                            const date = context['label'].split(",", 2).join(",");
                            return "Date: " + date;
                        }
                    }
                }
            }
        },
    });
}

function toggleLegend(chart, items) {
    const top = document.getElementById("legend-toggle-all");
    const li = document.createElement('li');
    const flag = top.classList.contains("show-function");
    while (top.firstChild) {
        top.firstChild.remove();
    }
    const textContainer = document.createElement('p');
    textContainer.classList.add("legend-item");
    let text;
    if (flag) {
        text = document.createTextNode("Show all categories");
    } else {
        text = document.createTextNode("Hide all categories");
    }
    li.style.display = 'flex';
    li.style.justifyContent = 'center';
    li.style.gridColumn = '1/-1';
    li.onclick = () => {
        const arrayOfLength = (length) => { return Array.from({ length }, (_, i) => i) }
        const arr1 = arrayOfLength(items.length);
        sessionStorage.selected = flag ? "[]" : JSON.stringify(arr1);
        for (let i = 0; i < items.length; i++) {
            const item = items[i];
            if (flag) {
                top.classList.remove("show-function");
                if (item.hidden) {
                    chart.setDatasetVisibility(item.datasetIndex, !chart.isDatasetVisible(item.datasetIndex));
                }
            } else {
                top.classList.add("show-function");
                if (!item.hidden) {
                    chart.setDatasetVisibility(item.datasetIndex, !chart.isDatasetVisible(item.datasetIndex));
                }
            }
        }
        chart.update();
    };
    textContainer.appendChild(text);
    li.appendChild(textContainer);
    top.appendChild(li);
    //write stuff that allows toggle Season/Animal button
    if (globalConfigs.game == "th17" || (globalConfigs.game == "th16" && globalConfigs.selectedDifficulty != "Extra")) {
        extraLegendButtons(top, items, chart);
    }
}

function extraLegendButtons(top, items, chart) {
    let sub;
    let n;
    let colors;
    if (globalConfigs.game == "th17") {
        sub = ["Wolf", "Otter", "Eagle"];
        colors = colorsForChart[globalConfigs.game]['colors'];
        top.style.gridTemplateColumns = `repeat(auto-fill, 33%)`;
        n = 3;
    }
    if (globalConfigs.game == "th16") {
        sub = ["Spring", "Summer", "Autumn", "Winter"];
        colors = colorsForChart[`${globalConfigs.game}other`]['colors'];
        top.style.gridTemplateColumns = `repeat(auto-fill, 25%)`;
        n = 4;
    }
    for (let i = 0; i < sub.length; i++) {
        const boxSpan = document.createElement('span');
        const flag = top.classList.contains(`show-${sub[i].toLocaleLowerCase()}`);
        const text = flag ? document.createTextNode(`Show all ${sub[i]}s`) : document.createTextNode(`Hide all ${sub[i]}s`);
        const li = document.createElement("li");
        li.style.paddingTop = '8px';
        li.style.display = 'flex';
        li.style.justifyContent = 'center';
        li.style.alignItems = 'center';
        li.onclick = () => {
            const flag = top.classList.contains(`show-${sub[i].toLocaleLowerCase()}`);
            let indexes = [i, i + n, i + 2 * n];
            if (globalConfigs.game == "th16") {
                indexes = [i, i + n, i + 2 * n, i + 3 * n];
            }
            for (let j = 0; j < indexes.length; j++) {
                const storedSelected = JSON.parse(sessionStorage.selected);
                const index = storedSelected.indexOf(indexes[j]);
                if (index > -1) {
                    storedSelected.splice(index, 1);
                } else {
                    storedSelected.push(indexes[j]);
                }
                sessionStorage.selected = JSON.stringify(storedSelected);
            }
            const selectedCharacters = indexes.map(j => {
                return items[j];
            })
            for (let j = 0; j < selectedCharacters.length; j++) {
                const item = selectedCharacters[j];
                if (flag) {
                    top.classList.remove(`show-${sub[i].toLocaleLowerCase()}`);
                    if (item.hidden) {
                        chart.setDatasetVisibility(item.datasetIndex, !chart.isDatasetVisible(item.datasetIndex));
                    }
                } else {
                    top.classList.add(`show-${sub[i].toLocaleLowerCase()}`);
                    if (!item.hidden) {
                        chart.setDatasetVisibility(item.datasetIndex, !chart.isDatasetVisible(item.datasetIndex));
                    }
                }
            }
            chart.update();
        };
        boxSpan.style.backgroundColor = `${colors[i]}80`;
        boxSpan.style.borderColor = colors[i];
        boxSpan.classList.add("toggle-buttons-large");
        const textContainer = document.createElement('p');
        textContainer.classList.add("legend-item");
        textContainer.style.color = "#666";
        textContainer.style.margin = 0;
        textContainer.style.padding = 0;
        textContainer.appendChild(text);
        li.appendChild(boxSpan);
        top.appendChild(li);
        li.appendChild(textContainer);
    }
}

function runOnce() {
    let hasRun = false;
    return function (func) {
        if (!hasRun) {
            hasRun = true;
            func();
        }
    };
}

function createLegend(chart, args, options, colors, runOnlyOnce) {
    const deselected = JSON.parse(sessionStorage.selected)
    const ul = getOrCreateLegendList(options.containerID);
    while (ul.firstChild) {
        ul.firstChild.remove();
    }
    const items = chart.options.plugins.legend.labels.generateLabels(chart);
    toggleLegend(chart, items);
    runOnlyOnce(toggleBetweenDiffs);
    function toggleBetweenDiffs() {
        for (let j = 0; j < deselected.length; j++) {
            const index = deselected[j];
            chart.setDatasetVisibility(index, !chart.isDatasetVisible(index));
        }
        chart.update();
    }
    for (let i = 0; i < items.length; i++) {
        const item = items[i];
        const li = document.createElement('li');
        li.style.alignItems = 'center';
        li.style.cursor = 'pointer';
        li.style.justifyContent = 'center';
        li.style.display = 'flex';
        li.style.flexDirection = 'row';
        li.style.marginLeft = '0px';
        li.onclick = () => {
            const storedSelected = JSON.parse(sessionStorage.selected);
            const index = storedSelected.indexOf(item.datasetIndex);
            if (index > -1) {
                storedSelected.splice(index, 1);
            } else {
                storedSelected.push(item.datasetIndex);
            }
            sessionStorage.selected = JSON.stringify(storedSelected);
            chart.setDatasetVisibility(item.datasetIndex, !chart.isDatasetVisible(item.datasetIndex));
            chart.update();
        };
        // Color box
        const boxSpan = document.createElement('span');
        boxSpan.style.background = item.fillStyle;
        boxSpan.style.borderColor = item.strokeStyle;
        boxSpan.style.borderWidth = item.lineWidth + 'px';
        boxSpan.style.borderStyle = "solid";
        boxSpan.style.display = 'inline-block';
        boxSpan.style.height = '12px';
        boxSpan.style.marginRight = '10px';
        boxSpan.style.width = '40px';
        if (colors[i].length == 7) {
            boxSpan.style.background = `${colors[i]}80`;
        } else {
            const dashedLength = [2, 4, 8, 12];
            const bgLineWidth = dashedLength[Number(colors[i][1])];
            const c = `${colors[i].slice(2)}80`;
            boxSpan.style.background = `repeating-linear-gradient(135deg, ${c}, ${c} ${bgLineWidth}px, #0000 ${bgLineWidth}px, #0000 ${2 * bgLineWidth}px)`;
        }
        // Text
        const textContainer = document.createElement('p');
        textContainer.classList.add("legend-item");
        textContainer.style.color = item.fontColor;
        textContainer.style.margin = 0;
        textContainer.style.padding = 0;
        textContainer.style.textDecoration = item.hidden ? 'line-through' : '';
        const text = document.createTextNode(item.text);
        textContainer.appendChild(text);
        li.appendChild(boxSpan);
        li.appendChild(textContainer);
        if (ul.children.length < items.length) {
            ul.appendChild(li);
        }
    }
}

function getOrCreateLegendList(id) {
    const legendContainer = document.getElementById(id);
    let listContainer = legendContainer.querySelector('ul');
    let computedCharacters = (100 / globalConfigs.gameCharacters.length) + '%';
    if (!listContainer) {
        listContainer = document.createElement('ul');
        if (globalConfigs.gameCharacters.length > 4) {
            computedCharacters = '16.6666%';
        }
        if (globalConfigs.game == 'th16' || globalConfigs.game == 'th08' || globalConfigs.game == 'th20') {
            computedCharacters = '25%';
        }
        if (globalConfigs.game == 'th17') {
            computedCharacters = '33.333%';
        }
        gridLegend(listContainer, computedCharacters);
        legendContainer.appendChild(listContainer);
    }
    return listContainer;
}

function gridLegend(element, value) {
    element.style.display = 'grid';
    element.style.justifyItems = 'stretch';
    element.style.justifyContent = 'center';
    element.style.gridTemplateColumns = `repeat(auto-fill, minmax(max(${value}, 200px), 1fr))`;
    element.style.padding = `0`;
}

function roundedTicks(value) {
    const largeNumbers = {
        "Millions": {
            "number": 1e6,
            "suffix": 'm'
        },
        "Billions": {
            "number": 1e9,
            "suffix": 'b'
        },
    }
    let decimals = 2;
    let selector = "Billions";
    if (globalConfigs.game == "th01") { selector = "Millions" }
    else if (globalConfigs.game == "th02") { selector = "Millions" }
    else if (globalConfigs.game == "th03") { selector = "Millions"; decimals = 0 }
    else if (globalConfigs.game == "th04") { selector = "Millions"; decimals = 0 }
    else if (globalConfigs.game == "th05") { selector = "Millions"; decimals = 0 }
    else if (globalConfigs.game == "th06") { selector = "Millions"; decimals = 0 }
    else if (globalConfigs.game == "th09") { selector = "Millions"; decimals = 0 }
    else if (globalConfigs.game == "th10") { selector = "Billions"; decimals = 3 }
    else if (globalConfigs.game == "th128") { selector = "Millions"; decimals = 0 }
    return (value / largeNumbers[selector]["number"]).toFixed(decimals) + largeNumbers[selector]["suffix"];
}

function getGame() {
    let gameId = window.location.hash.slice(1);
    if (!globalConfigs.allGames.includes(gameId)) {
        if (localStorage.selectedGame && localStorage.selectedGame !== "undefined") {
            gameId = localStorage.selectedGame;
        } else {
            gameId = globalConfigs.defaultGame;
        }
    }
    globalConfigs.isPc98 = globalConfigs.pc98Games.includes(gameId);
    return gameId;
}

function setGame() {
    const game = globalConfigs.game;
    globalConfigs.game = game;
}

export function initCanvas() {
    const func = runOnce();
    const game = getGame();
    setGame();
    if (localStorage.hideUnverified === undefined) {
        localStorage.hideUnverified = false;
    }
    globalConfigs.game = game;
    localStorage.selectedGame = game;
    sessionStorage.selected = "[]";
    loadCanvas(undefined, func);
    styleGameSelectorButtons();
    styleToggleSwitch();
    Promise.all([
        fetchData(`${globalConfigs.baseJsonPath}/gameinfo.json`),
        fetchData(`${globalConfigs.baseJsonPath}/players.json`)
    ]).then(([data, allPlayerData]) => {
        const allDifficulties = data['Difficulty'][globalConfigs.game];
        styleGameDifficultyButtons(allDifficulties);
        createDropdown(allPlayerData);
    });
}

function loadCanvas(difficulty = "Lunatic", func) {
    globalConfigs.selectedDifficulty = difficulty;
    setGame();
    const twoYears = 63072000000;
    const now = new Date().getTime();
    let fetchedData = [];
    Promise.all([
        fetchData(`${globalConfigs.baseJsonPath}/gameinfo.json`),
        fetchData(`${globalConfigs.baseJsonPath}/unverified/${globalConfigs.game}.json`),
        fetchData(`${globalConfigs.baseJsonPath}/verified/${globalConfigs.game}.json`),
        fetchData(`${globalConfigs.baseJsonPath}/players.json`)
    ]).then(([data, unverified, verified, allPlayerData]) => {
        globalConfigs.englishName = data['Names'][globalConfigs.game]['en'];
        const releaseDate = new Date(data['LatestReleaseDate'][globalConfigs.game]).getTime();
        const time = releaseDate > now - twoYears ? 'month' : 'year';
        if ((globalConfigs.game != "th16" && globalConfigs.game != "th128") || globalConfigs.selectedDifficulty == 'Extra') {
            globalConfigs.gameCharacters = data['Characters'][globalConfigs.game];
        } else {
            globalConfigs.gameCharacters = data['Characters'][`${globalConfigs.game}other`];
        }
        const maxValue = [];
        const hidesUnverified = JSON.parse(localStorage.hideUnverified);
        const wrData = hidesUnverified ? mergeEntries(verified) : mergeEntries(verified, unverified) ?? mergeEntries(verified);
        addNamesToData(wrData, allPlayerData);
        globalConfigs.gameCharacters.forEach(char => {
            const history = wrData[globalConfigs.selectedDifficulty][char];
            const maxScoreOfShot = history.length == 0 ? 0 : history[history.length - 1].score;
            maxValue.push(maxScoreOfShot);
            fetchedData.push(history);
        })
        globalConfigs.overallWRCharacter = globalConfigs.gameCharacters[maxValue.indexOf(Math.max.apply(null, maxValue))];
        generateWRButtons();
        generateWRTable(fetchedData);
        callChartJS(fetchedData, time, func);
    })
    return;
}

function addNamesToData(data, playerData) {
    const difficulties = Object.keys(data);
    difficulties.forEach((difficulty) => {
        const characters = Object.keys(data[difficulty]);
        characters.forEach((character) => {
            const entries = data[difficulty][character];
            entries.forEach(entry => {
                entry.name = createName(playerData[entry.id], true);
            })

        })
    })
}

function createName(obj, enableFormatting) {
    let en;
    const jp = obj?.name_jp;
    if (obj?.name_en === undefined) {
        en = "NO NAME";
        console.error(`The id ${obj?.id} does not exist`);
    } else {
        en = obj?.name_en;
    }
    if (enableFormatting && (jp === undefined || jp === "")) {
        return en;
    } else if (!enableFormatting && (jp === undefined || jp === "")) {
        return en.toLowerCase();
    } else if (enableFormatting) {
        return `${jp} (${en})`;
    } else {
        return `${jp}${en}`.toLowerCase(); // no spaces or () for name matching in search
    }
}

function mergeEntries(verified, unverified) {
    const output = {};
    const difficulties = Object.keys(verified);
    difficulties.forEach((difficulty) => {
        output[difficulty] = {};
        const characters = Object.keys(verified[difficulty]);
        characters.forEach((character) => {
            const verifiedEntry = verified[difficulty][character];
            const unverifiedEntry = unverified?.[difficulty]?.[character] ?? [];
            // this is to distinct unverified from verified entries when they have been merged
            unverifiedEntry.forEach(entry => {
                entry.isUnverified = true;
            })
            const total = [...verifiedEntry, ...unverifiedEntry];
            total.sort((a, b) => new Date(a.date) - new Date(b.date)); // sort by date
            reduceByScore(total);
            output[difficulty][`${character}`] = total;
        })
    })
    return removeInvalidEntries(output);
}

function reduceByScore(arr) {
    let highest = 0;
    let removedElements = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i].score > highest) {
            highest = arr[i].score;
        } else {
            removedElements.push(arr[i]);
            arr.splice(i, 1);
            i--;
        }
    }
    return removedElements;
}

function removeInvalidEntries(data) {
    Object.keys(data).forEach((difficulty) => {
        Object.keys(data[difficulty]).forEach((character) => {
            let newScore = 0;
            let newDate = 0;
            const entry = data[difficulty][character];
            let previousEntry;
            for (let i = 0; i < entry.length; i++) {
                const flagScore = (parseInt(entry[i].score) >= newScore);
                newScore = parseInt(entry[i].score);
                const flagDate = (new Date(entry[i].date).getTime() >= newDate);
                newDate = new Date(entry[i].date).getTime();
                if (!flagScore || !flagDate) {
                    console.error(`Error: Score ${previousEntry.score} from ${previousEntry.id} shot ${character} is incorrect`)
                    entry.splice(i - 1, 1); // removes entry of previousEntry from array;
                    i--; // makes sure i value is not updated
                }
                previousEntry = entry[i];
            }
        })
    })
    return data;
}



function createDropdown(allPlayerData) {
    const filterInput = document.getElementById('filterInput');
    const dropdown = document.getElementById('nameDropdown');
    const playerTotal = document.getElementById('playerTotal');
    const selectedPlayerName = document.getElementById('selectedPlayerName');

    const sortedEntries = Object.entries(allPlayerData).sort((a, b) => {
        return a[1].name_en.localeCompare(b[1].name_en);
    });

    const sortedDataArray = sortedEntries.map(entry => ({ [entry[0]]: entry[1] }));

    // Create player buttons
    for (const obj of sortedDataArray) {
        const id = Object.keys(obj)[0];
        const value = obj[id];

        const nameField = document.createElement('button');
        const name = createName(value, true);

        nameField.value = name;
        nameField.textContent = name;
        nameField.dataset.searchName = createName(value, false).toLowerCase();
        nameField.dataset.id = id;
        nameField.type = 'button';
        nameField.classList.add('wr-selectable');
        nameField.setAttribute('aria-pressed', 'false');

        dropdown.appendChild(nameField);
    }

    const playerButtons = dropdown.querySelectorAll('button[data-id]');

    // Select player
    function selectPlayer(id) {
        const button = Array.from(playerButtons).find(option => option.dataset.id === String(id));
        if (!button) return;
        dropdown.querySelectorAll('button[data-id]').forEach(option => {
            option.classList.remove('selected-full');
            option.setAttribute('aria-pressed', 'false');
        });

        button.classList.add('selected-full');
        button.setAttribute('aria-pressed', 'true');

        selectedPlayerName.textContent = button.textContent;

        localStorage.selectedWRId = id;

        makeTable(id);
    }

    // Load previous selection from localStorage
    let initialId = localStorage.selectedWRId;
    const isInitialPlayerIdValid = Array.from(playerButtons).some(button => button.dataset.id === String(initialId));
    if (!initialId || !isInitialPlayerIdValid) {
        initialId = 0; // id=0 is ME :D
    }

    selectPlayer(initialId);

    // Update when a player is clicked
    dropdown.addEventListener('click', event => {
        const button = event.target.closest('button[data-id]');

        if (!button || !dropdown.contains(button)) return;

        selectPlayer(button.dataset.id);
        dropdown.classList.add('hidden');
    });
    // Open dropdown when search input is focused
    filterInput.addEventListener('focus', () => {
        dropdown.classList.remove('hidden');
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', event => {
        if (!filterInput.contains(event.target) && !dropdown.contains(event.target)) {
            dropdown.classList.add('hidden');
        }
    });

    // Filter players when typing
    filterInput.addEventListener('input', () => {
        let matches = 0;
        const filterValue = filterInput.value.toLowerCase().trim();

        playerButtons.forEach(button => {
            const isMatch = button.dataset.searchName.includes(filterValue);

            button.classList.toggle('hidden', !isMatch);

            if (isMatch) {
                matches++;
            }
        });

        playerTotal.textContent = matches;
    });
    // Initial matching player count
    playerTotal.textContent = playerButtons.length;
    async function makeTable(id) {
        id = Number(id);
        const playerInfo = (await fetchData(`${globalConfigs.baseJsonPath}/players.json`))[id];
        const fullName = createName(playerInfo, true);
        const selectedEntries = [];
        const categories = [
            { type: 'verified', data: playerInfo.verified },
            { type: 'unverified', data: playerInfo.unverified }
        ];
        for (const { type, data } of categories) {
            if (!data) continue; // Skip if there is no verified or unverified data
            // Collect promises for fetching game data concurrently
            const gameFetchPromises = Object.entries(data).map(async ([gameId, difficulties]) => {
                const gameInfo = await fetchData(`${globalConfigs.baseJsonPath}/${type}/${gameId}.json`);
                for (const [difficulty, shottypes] of Object.entries(difficulties)) {
                    shottypes.forEach((shottype) => {
                        // console.log(gameId + difficulty + shottype);
                        const category = gameInfo[difficulty][shottype];
                        category.forEach((node) => {
                            if (node.id == id) {
                                node.game = gameId;
                                node.difficulty = difficulty;
                                node.shot = shottype;
                                node.verified = (type === 'verified');
                                selectedEntries.push(node);
                            }
                        });
                    });
                }
            });
            // Wait for all fetches and their subsequent processing to complete
            await Promise.all(gameFetchPromises);
        }
        // Sorts by descending date 
        selectedEntries.sort((entry1, entry2) => {
            const date1 = new Date(entry1.date);
            const date2 = new Date(entry2.date);
            return date2 - date1;
        });
        document.getElementById('wrCount').innerText = selectedEntries.length;

        const table = document.createElement("table");
        const tblBody = document.createElement("tbody");
        const headers = ["#", "Game", "Difficulty", "Shot/Route", "Score", "Date"];
        for (let j = 0; j < selectedEntries.length; j++) { // rows
            let row = document.createElement("tr");
            const entry = selectedEntries[j];
            let pathToSite;
            if (entry.verified) {
                if (globalConfigs.pc98Games.includes(entry.game) && entry.sources) { // is pc98 and has source
                    pathToSite = entry.sources[0]
                } else if (!globalConfigs.pc98Games.includes(entry.game)) {
                    const rpyName = `${entry.game}_${entry.difficulty}_${entry.shot}_${entry.score}.rpy`.toLowerCase();
                    pathToSite = `https://github.com/Nylilsa/wr-replays/raw/main/replays/${entry.game}/${entry.difficulty}/${entry.shot}/${rpyName}`;
                }
            }
            const dateFormatted = dateFormat(entry.date);
            const scoreWithCommas = entry.score.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
            styleUnverified(entry.verified, row);
            if (j == 0) { // header column
                for (let k = 0; k < headers.length; k++) {
                    const cell = document.createElement("th");
                    const cellText = document.createTextNode(`${headers[k]}`);
                    cell.appendChild(cellText);
                    row.appendChild(cell);
                    if (k == (headers.length - 1)) {
                        tblBody.appendChild(row);
                        row = document.createElement("tr");
                    }
                }
            }
            for (let k = 0; k < headers.length; k++) { // entry columns
                let cellText;
                const cell = document.createElement("td");
                switch (k) {
                    case 0: { cellText = document.createTextNode(j + 1); break; }
                    case 1: { cellText = document.createTextNode(`${names1[entry.game]["abbreviation"]}`); break; }
                    case 2: { cellText = document.createTextNode(`${entry.difficulty}`); break; }
                    case 3: { cellText = document.createTextNode(entry.shot); break; }
                    case 4: {
                        if (entry.verified && pathToSite) {
                            cellText = document.createElement(`a`);
                            cellText.target = '_blank';
                            cellText.rel = 'noopener noreferrer';
                            cellText.innerText = scoreWithCommas;
                            cellText.classList.add("url");
                            cellText.href = pathToSite;
                        } else {
                            cellText = document.createTextNode(`${scoreWithCommas}`);
                        }
                        break;
                    }
                    case 5: { cellText = document.createTextNode(`${dateFormatted}`); break; }
                    default: { console.error(`Oops, something went wrong.`) }
                }
                cell.appendChild(cellText);
                row.appendChild(cell);
            }
            tblBody.appendChild(row);
            table.appendChild(tblBody);
            table.classList.add("wr-player-table");
            table.style.marginInline = "auto";
            scoresTable.replaceChildren(table);
        }
    }
}

function styleUnverified(isUnverified, row) {
    if (!isUnverified) { return; }
    // row.style.color = "var(--clr-default)";
}

function styleToggleSwitch() {
    const selector = document.getElementById("wr-toggle-switch");
    const options = ["Show unverified records", "Hide unverified records"];
    const ids = ["show-unverified", "hide-unverified"];
    const state = JSON.parse(localStorage.hideUnverified);
    for (let i = 0; i < 2; i++) {
        const createButton = document.createElement("button");
        createButton.classList.add('wr-selectable');
        createButton.innerText = options[i];
        createButton.id = ids[i];
        createButton.addEventListener("click", function () {
            const func = runOnce();
            const difficulty = getDifficultyFromButtons();
            loadCanvas(difficulty, func);
            const children = selector.childNodes;
            children.forEach((element) => {
                element.classList.remove('selected-full');
            });
            createButton.setAttribute("class", "selected-full");
            if (this.id == "hide-unverified") {
                localStorage.hideUnverified = true;
            } else {
                localStorage.hideUnverified = false;
            }
        });
        selector.appendChild(createButton);
    }
    if (state) {
        selector.childNodes[1].setAttribute("class", "selected-full");
    } else {
        selector.childNodes[0].setAttribute("class", "selected-full");
    }
}

function getDifficultyFromButtons() {
    const diffSelector = document.getElementById("wr-difficulty-buttons");
    let output;
    diffSelector.childNodes.forEach((child) => {
        if (child.classList.contains("selected-full")) {
            output = child.dataset.difficulty;
        }
    })
    return output;
}

function styleGameDifficultyButtons(allDifficulties) {
    const diffSelector = document.getElementById("wr-difficulty-buttons");
    allDifficulties.forEach(difficulty => {
        const createButton = document.createElement("button");
        createButton.classList.add('wr-selectable');
        createButton.innerText = difficulty;
        createButton.dataset.difficulty = difficulty;
        createButton.addEventListener("click", selectDifficulty);
        if (difficulty === "Lunatic") {
            createButton.setAttribute("class", "selected-full");
        }
        function selectDifficulty() {
            const func = runOnce();
            loadCanvas(difficulty, func);
            const children = diffSelector.childNodes;
            children.forEach((element) => {
                element.classList.remove('selected-full');
            });
            this.setAttribute("class", "selected-full");
            const top = document.getElementById("legend-toggle-all");
            top.className = '';
        }
        diffSelector.appendChild(createButton);
    });
}

function styleGameSelectorButtons() {
    const buttons = document.querySelectorAll("#wr-game-list .card-game");

    for (let i = 0; i < buttons.length; i++) {
        const button = buttons[i];
        const btndata = button.dataset.game;

        // button.style.backgroundColor = gameColors[btndata];
        button.title = `${names1[btndata]["jp"]} 〜 ${names1[btndata]["en"]}`;

        button.innerHTML += `
            <img src="assets/thcovers/smaller/${btndata}.jpg" class="wr-game-image" alt="">
            <span class="game-names">
                <span>${names1[btndata]["en"]}</span>
                <span>${names1[btndata]["jp"]}</span>
            </span>
        `;

        button.addEventListener("click", selectGame);
    }

    function selectGame() {
        window.location.hash = `#${this.dataset.game}`;
    }

    const selector = document.getElementById("wr-game-selector");
    const trigger = document.getElementById("wr-game-trigger");
    const list = document.getElementById("wr-game-list");

    function updateSelectedGame(game) {
        const button = document.querySelector(`#wr-game-list [data-game="${game}"]`);
        if (!button) return;
        document.getElementById("wr-game-image").src = `assets/thcovers/smaller/${game}.jpg`;
        document.getElementById("wr-game-name-en").innerText = names1[game]["en"];
        document.getElementById("wr-game-name-jp").innerText = names1[game]["jp"];
        buttons.forEach(option => {
            const isSelected = option.dataset.game === game;
            option.setAttribute("aria-selected", String(isSelected));
            option.classList.toggle("selected-full", isSelected);
        });
    }

    trigger.addEventListener("click", () => {
        const isOpen = !list.hidden;
        list.hidden = isOpen;
        trigger.setAttribute("aria-expanded", String(!isOpen));
        if (!isOpen) {
            const selectedOption = list.querySelector(`[data-game="${globalConfigs.game}"]`);
            if (selectedOption) {
                list.scrollTop = selectedOption.offsetTop - 0.3 * list.offsetTop;
            }
        }
    });
    document.addEventListener("click", event => {
        if (!selector.contains(event.target)) {
            list.hidden = true;
            trigger.setAttribute("aria-expanded", "false");
        }
    });

    updateSelectedGame(globalConfigs.game);
}

function setButtonLogic(id) {
    const button = document.getElementById(id);
    button.addEventListener("click", selectGame);
    function selectGame() {
        const otherTables = document.getElementsByClassName("all-wr-tables");
        const otherButtons = document.getElementsByClassName("wr-shottype-buttons");
        Array.prototype.forEach.call(otherTables, function (child) {
            child.style.display = "none";
        });
        Array.prototype.forEach.call(otherButtons, function (child) {
            child.style.backgroundColor = "";
            child.style.color = "";
            child.style.border = "";
        });
        const selectedTable = document.getElementById(`${id}table`);
        selectedTable.style.display = "";
        this.style.color = "#ddd";
        this.style.backgroundColor = "var(--clr-background-element)"
    }
}

function generateWRButtons() {
    const section = document.getElementById("wr-table-buttons");
    while (section.children.length > 0) { // removes old and allows for new to be generated
        section.removeChild(section.children[0]);
    }
    for (let i = 0; i < globalConfigs.gameCharacters.length; i++) {
        const button = document.createElement("button");
        const id = `${globalConfigs.game}${globalConfigs.gameCharacters[i]}`;
        button.setAttribute("id", id);
        button.setAttribute("class", "wr-shottype-buttons");
        button.innerText = globalConfigs.gameCharacters[i];
        if (globalConfigs.gameCharacters[i] == globalConfigs.overallWRCharacter) {
            button.style.color = "#ddd";
            button.style.backgroundColor = "var(--clr-background-element)";
        }
        if (globalConfigs.game == "th03") {
            section.style.gridTemplateColumns = "repeat(3, 1fr)";
            section.style.gridTemplateRows = " repeat(3, 1fr)";
            section.style.gridAutoFlow = "row";
        }
        if (globalConfigs.game == "th08") {
            section.style.gridTemplateColumns = "repeat(8, 1fr)";
            section.style.gridTemplateRows = " repeat(2, 1fr)";
            section.style.gridAutoFlow = "row";
            section.classList.add("grid-th08");
            if (i < 4) {
                button.style.gridColumn = "span 2";
            }
        }
        if (globalConfigs.game == "th09") {
            section.style.gridTemplateColumns = "repeat(7, 1fr)";
            section.style.gridTemplateRows = " repeat(2, 1fr)";
            section.style.gridAutoFlow = "row";
            section.classList.add("grid-th09");
        }
        if (globalConfigs.game == "th07" || globalConfigs.game == "th12" || (globalConfigs.game == "th128" && globalConfigs.selectedDifficulty != "Extra") || globalConfigs.game == "th14") {
            section.style.gridTemplateColumns = "repeat(6, 1fr)";
            section.style.gridTemplateRows = " repeat(1, 1fr)";
            section.style.gridAutoFlow = "row";
            section.classList.add("grid-6-ab");
        }
        if (globalConfigs.game == "th10" || globalConfigs.game == "th11") {
            section.style.gridTemplateColumns = "repeat(6, 1fr)";
            section.style.gridTemplateRows = " repeat(1, 1fr)";
            section.style.gridAutoFlow = "row";
            section.classList.add("grid-6-abc");
        }
        if (globalConfigs.game == "th128" && globalConfigs.selectedDifficulty == "Extra") {
            section.style.gridTemplateColumns = "";
            section.style.gridTemplateRows = "";
            section.style.gridAutoFlow = "row";
        }
        if ((globalConfigs.game == "th16" && globalConfigs.selectedDifficulty != "Extra") || globalConfigs.game == "th20") {
            section.style.gridTemplateColumns = "repeat(4, 1fr)";
            section.style.gridTemplateRows = " repeat(4, 1fr)";
            section.style.gridAutoFlow = "row";
            section.classList.add("grid-th16");
        }
        if (globalConfigs.game == "th16" && globalConfigs.selectedDifficulty == "Extra") {
            section.style.gridTemplateColumns = "repeat(4, 1fr)";
            section.style.gridTemplateRows = "";
            section.style.gridAutoFlow = "row";
            section.classList.remove("grid-th16");
        }
        if (globalConfigs.game == "th17") {
            section.style.gridTemplateColumns = "repeat(3, 1fr)";
            section.style.gridTemplateRows = " repeat(3, 1fr)";
            section.style.gridAutoFlow = "row";
        }
        section.appendChild(button);
        setButtonLogic(id);
    }
}

function generateWRTable(data, flag = true) {
    const section = document.getElementById("wr-tables");
    const length = section.children.length;
    if (length > 0) { // removes old and allows for new to be generated
        for (let i = 0; i < length; i++) {
            section.removeChild(section.children[0]);
        }
    }
    for (let i = 0; i < data.length; i++) { // tables
        const reverse = flag ? data[i].length - 1 : 0;
        const table = document.createElement("table");
        const tblBody = document.createElement("tbody");
        const selector = (globalConfigs.game == "th01" || globalConfigs.game == "th128") ? "Route" : "Shottype";
        const headers = ["#", "Difficulty", selector, "Score", "Player", "Date", "Score gain"];
        const id = `${globalConfigs.game}${globalConfigs.gameCharacters[i]}`;
        table.setAttribute("id", `${id}table`);
        table.classList.add('all-wr-tables');
        if (i != globalConfigs.gameCharacters.indexOf(globalConfigs.overallWRCharacter)) {
            table.style.display = "none";
        }
        for (let j = 0; j < data[i].length; j++) { // rows
            let row = document.createElement("tr");
            const index = Math.abs(j - reverse);
            const { score, name, date, isUnverified, sources } = data[i][index];
            // const isUnverified = isUnverified?.["isUnverified"] ?? false;
            styleUnverified(isUnverified, row);
            const dateFormatted = dateFormat(date);
            const nextScore = data[i][index - 1]?.score ?? 0;
            const scoreDifference = (score - nextScore).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
            let scoreWithCommas = score.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
            if (j == 0) { // header column
                for (let k = 0; k < headers.length; k++) {
                    const cell = document.createElement("th");
                    const cellText = document.createTextNode(`${headers[k]}`);
                    cell.appendChild(cellText);
                    row.appendChild(cell);
                    if (k == (headers.length - 1)) {
                        tblBody.appendChild(row);
                        row = document.createElement("tr");
                    }
                }
            }
            for (let k = 0; k < headers.length; k++) { // entry columns
                let cellText;
                const cell = document.createElement("td");
                let pathToSite;
                if (!isUnverified) {
                    if (globalConfigs.isPc98) {
                        pathToSite = sources[0]
                    } else {
                        const rpyName = `${globalConfigs.game}_${globalConfigs.selectedDifficulty}_${globalConfigs.gameCharacters[i]}_${score}.rpy`.toLowerCase();
                        pathToSite = `https://github.com/Nylilsa/wr-replays/raw/main/replays/${globalConfigs.game}/${globalConfigs.selectedDifficulty}/${globalConfigs.gameCharacters[i]}/${rpyName}`;
                    }

                }
                switch (k) {
                    case 0: { cellText = document.createTextNode(j + 1); break; }
                    case 1: { cellText = document.createTextNode(`${globalConfigs.selectedDifficulty}`); break; }
                    case 2: { cellText = document.createTextNode(globalConfigs.gameCharacters[i]); break; }
                    case 3: {
                        if (!isUnverified && pathToSite) {
                            cellText = document.createElement(`a`);
                            cellText.target = '_blank';
                            cellText.rel = 'noopener noreferrer';
                            cellText.innerText = scoreWithCommas;
                            cellText.classList.add("url");
                            cellText.href = pathToSite;
                        } else {
                            cellText = document.createTextNode(`${scoreWithCommas}`);
                        }
                        break;
                    }
                    case 4: { cellText = document.createTextNode(`${name}`); break; }
                    case 5: { cellText = document.createTextNode(`${dateFormatted}`); break; }
                    case 6: { cellText = document.createTextNode(`+${scoreDifference}`); break; }
                    default: { console.error(`Oops, something went wrong.`) }
                }
                cell.appendChild(cellText);
                row.appendChild(cell);
            }
            tblBody.appendChild(row);
            table.appendChild(tblBody);
            section.appendChild(table);
        }
    }
}

const fetchData = (() => {
    const cache = new Map();
    const fetchPromises = new Map();
    return async (path) => {
        if (!cache.has(path)) {
            if (!fetchPromises.has(path)) {
                fetchPromises.set(path, fetch(path)
                    .then(response => response.json())
                    .then(data => {
                        cache.set(path, data);
                        return data;
                    }));
            }
            return fetchPromises.get(path);
        }
        return cache.get(path);
    };
})();

function colorHex(input) {
    const def = getComputedStyle(document.documentElement).getPropertyValue('--clr-default');
    return gameColors[input] || def || "#47748b";
}

function colorRGB(add, opacity, game) {
    let clrHex = colorHex(game);

    if (typeof game === 'undefined') {
        clrHex = colorHex();
    }

    clrHex = clrHex.replaceAll(" ", "");

    let rHex = "0x" + clrHex.substring(1, 3); // 0xAB
    let gHex = "0x" + clrHex.substring(3, 5); // 0xCD
    let bHex = "0x" + clrHex.substring(5, 7); // 0xEF

    let rDec = parseInt(rHex) + add;
    let gDec = parseInt(gHex) + add;
    let bDec = parseInt(bHex) + add;

    if (rDec > 255) { rDec = 255; }
    if (gDec > 255) { gDec = 255; }
    if (bDec > 255) { bDec = 255; }

    if (rDec < 0) { rDec = 0; }
    if (gDec < 0) { gDec = 0; }
    if (bDec < 0) { bDec = 0; }

    return "rgba(" + rDec + ", " + gDec + ", " + bDec + ", " + opacity + ")";
}

// function dateFormat(date) {
//     const intl = "en-US";
//     const options = { calendar: 'iso8601', year: 'numeric', month: 'long', day: 'numeric' };
//     let dateType;
//     if (date.includes('T')) {
//         dateType = new Date(date);
//     } else {
//         const [year, month, day] = date.split('-').map(Number);
//         dateType = new Date(year, month - 1, day);
//     }
//     const cond = typeof dateType == "object" && dateType == "Invalid Date";
//     return cond ? date : new Intl.DateTimeFormat(intl, options).format(dateType);
// }

function dateFormat(date) {
    let dateType;

    if (date.includes('T')) {
        dateType = new Date(date);
    } else {
        const [year, month, day] = date.split('-').map(Number);
        dateType = new Date(year, month - 1, day);
    }

    if (isNaN(dateType.getTime())) {
        return date;
    }

    return dateType.toISOString().split('T')[0];
}