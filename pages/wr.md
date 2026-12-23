[title=WR History Progression]
# WR History Progression
[hr_major]  

A comprehensive Touhou world records tracker, updated every so often. This page includes an interactive graph and a table of your selected game. For best viewing experience I recommend viewing this on [hl2]desktop[/hl2]. A few columns are [hl2]hidden[/hl2] in the table due to the small width of mobile.

[hl2]This is not a scoreboard[/hl2], but this page has [hl2]replay support[/hl2] for the WR entries ! If you are looking for more replays that are not WR entries, you could take a look at one of the following websites:
1. [a=https://www.silentselene.net/]Silent Selene[/a] - by nrook, raviddog, 32th System, and morth
2. [a=https://wikiwiki.jp/thscorekg/]東方スコア記録wiki Wiki*[/a] - by Ｋ・Ｇ
3. [a=http://replay.lunarcast.net/]LunarCast Replay Database[/a] - by Tom
4. [a=https://thscore.pndsng.com/index.php]裏スコボみたいなメモ書き[/a] - by pndsng
5. [a=https://www.puresign.tokyo/index.html]けーろだ　-K- Uploader[/a] - by Yumiya

Currently, for every replay the maximum [hl2]slowdown threshold is set at 3.00%[/hl2], that is, any replay with over 3.00% is rejected automatically and are not included. This threshold may change for each individual game in the future depending on player feedback. 

If there are any inaccuracies on this page, or if you have a missing replay, then please [jumpto=/me/contact]contact me[/jumpto] about it !!! Or if you just want to say hi and ask me things about this, I am always open for a chat !

## Dataset selection
<div class="wr-fieldset">
    <span>Game Selection</span>
    <div id="wr-game-selector" class="dropdown-toggle">
        <button id="wr-game-trigger" class="card-game" type="button" aria-haspopup="listbox" aria-expanded="false" aria-controls="wr-game-list">
            <img id="wr-game-image" class="wr-game-image" src="assets/thcovers/smaller/th13.jpg" alt="">
            <span id="wr-game-name" class="game-names"><span id="wr-game-name-en"></span><span id="wr-game-name-jp"></span></span>
        </button>
        <div id="wr-game-list" class="wr-dropdown" role="listbox" aria-label="Select game" hidden>
            <button type="button" class="card-game wr-selectable" data-game="th01" role="option"></button>
            <button type="button" class="card-game wr-selectable" data-game="th02" role="option"></button>
            <button type="button" class="card-game wr-selectable" data-game="th03" role="option"></button>
            <button type="button" class="card-game wr-selectable" data-game="th04" role="option"></button>
            <button type="button" class="card-game wr-selectable" data-game="th05" role="option"></button>
            <button type="button" class="card-game wr-selectable" data-game="th06" role="option"></button>
            <button type="button" class="card-game wr-selectable" data-game="th07" role="option"></button>
            <button type="button" class="card-game wr-selectable" data-game="th08" role="option"></button>
            <button type="button" class="card-game wr-selectable" data-game="th09" role="option"></button>
            <button type="button" class="card-game wr-selectable" data-game="th10" role="option"></button>
            <button type="button" class="card-game wr-selectable" data-game="th11" role="option"></button>
            <button type="button" class="card-game wr-selectable" data-game="th12" role="option"></button>
            <button type="button" class="card-game wr-selectable" data-game="th128" role="option"></button>
            <button type="button" class="card-game wr-selectable" data-game="th13" role="option"></button>
            <button type="button" class="card-game wr-selectable" data-game="th14" role="option"></button>
            <button type="button" class="card-game wr-selectable" data-game="th15" role="option"></button>
            <button type="button" class="card-game wr-selectable" data-game="th16" role="option"></button>
            <button type="button" class="card-game wr-selectable" data-game="th17" role="option"></button>
            <button type="button" class="card-game wr-selectable" data-game="th18" role="option"></button>
            <button type="button" class="card-game wr-selectable" data-game="th20" role="option"></button>
        </div>
    </div>
    <span>Difficulty Selection</span>
    <div id="wr-difficulty-buttons" class="toggle-buttons"></div>
    <span>Record Verification</span>
    <div id="wr-toggle-switch" class="toggle-buttons" style="margin-bottom: 1em"></div>
</div>

## Charts & Tables
<div class="wr-fieldset">
    <div id="wr-chart-wrapper"></div>
    <div id="legend-toggle-all" style="min-height:10px"></div>
    <div id="legend-container"></div>   
    [hr_major]  
    [canvas]    
    <section id='main-wr-tables' style="display: grid; justify-items: stretch; justify-content: center;">
    <div id="wr-table-buttons"></div>
    <div id="wr-tables"></div>
    </section>
</div>

## Player search
[hr_major]

<div class="wr-fieldset">
    <span>Player search (Matching players: <span id="playerTotal"></span>)</span>
    <div class="wr-player-search">
        <input type="text" id="filterInput" placeholder="Search player by name..." autocomplete="off">
    </div>
    <!--- todo: make it so japanese name (and aliases but thats for later) are shown in it too--->
    <div id="nameDropdown" class="wr-player-selector hidden"></div>
    [hr_major]
    <div id="scoreInfo">
        <div class="wr-selected-player"> <!--use this to display other info, e.g. aggregate by diff or game or first wr/last wr etc etc-->
            <span id="selectedPlayerName">No player selected...</span>
            [hr_major]
            <div class="wr-replay-count">
                <span>Replay entries</span>
                <output id="wrCount" name="result" for="scoresTable">0</output>
            </div>
            [hr_major]
            <div class="wr-selected-player-replay">
                <span style="font-size:0.8em; color:#4a4a4a; font-style:italic;">This section is a Work In Progress: in the future you will be able to select a replay and see its replay data in this section.</span>
            </div>
        </div>
        <div id="scoresTable"></div>
    </div>
</div>

## Credits
[hr_major]

A special thank you to [a=https://www.youtube.com/channel/UCVZ07KKLFIJp4bNGgjNLsIw]KirbyComment[/a], he has contributed so much that he deserves his own section. Without him, hundreds of records would not be here and so many more mistakes would have still existed in this project. His efforts have genuinely been invaluable for this project for all games, as he has helped with virtually every Touhou game.

Of course, a thank you to all these wonderful people who have also contributed data to this project !

[contributors=1]
