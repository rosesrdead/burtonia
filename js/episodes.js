
/* ===================================
   BURTONIA - Évad- és epizódkövető
   Külön modul: nem módosítja a meglévő adatbázis-logikát.
=================================== */

(function () {
    "use strict";

    const style = document.createElement("style");

    style.textContent = `
        #episodeTracker {
            display: none;
            margin-top: 18px;
            padding: 16px;
            border: 1px solid rgba(255,255,255,.14);
            border-radius: 14px;
            background: rgba(0,0,0,.16);
        }

        #episodeTracker h3 {
            margin: 0 0 12px;
        }

        .episodeSeasonRow {
            display: grid;
            grid-template-columns:
                minmax(65px,.8fr)
                minmax(75px,1fr)
                minmax(75px,1fr)
                auto;
            gap: 8px;
            align-items: end;
            margin: 10px 0;
        }

        .episodeSeasonRow label {
            display: block;
            font-size: 12px;
            margin-bottom: 5px;
        }

        .episodeSeasonRow input {
            width: 100%;
            min-width: 0;
            box-sizing: border-box;
        }

        .episodeRemoveSeason {
            min-height: 38px;
            padding: 6px 10px;
        }

        #episodeAddSeason {
            margin-top: 8px;
        }

        .episodeSummary {
            margin: 8px 8px 12px;
            padding: 9px;
            border-radius: 10px;
            background: rgba(54,184,120,.12);
            font-size: 12px;
            line-height: 1.5;
            text-align: center;
        }

        .episodeCardProgress {
            height: 5px;
            margin: 0 10px 12px;
            overflow: hidden;
            border-radius: 10px;
            background: rgba(255,255,255,.14);
        }

        .episodeCardProgress > span {
            display: block;
            height: 100%;
            background: #36b878;
        }

        @media(max-width:480px) {
            .episodeSeasonRow {
                grid-template-columns: 1fr 1fr;
            }

            .episodeRemoveSeason {
                grid-column: 2;
            }
        }
    `;

    document.head.appendChild(style);

    const editorRight =
        document.querySelector(".editorRight");

    if (
        !editorRight ||
        !document.getElementById("saveItem")
    ) {
        return;
    }

    /* ===================================
       EPIZÓDKÖVETŐ FELÜLET
    =================================== */

    const tracker =
        document.createElement("section");

    tracker.id = "episodeTracker";

    tracker.innerHTML = `
        <h3>📺 Évadok és epizódok</h3>

        <div id="episodeSeasonRows"></div>

        <button
            type="button"
            id="episodeAddSeason"
        >
            ＋ Évad hozzáadása
        </button>

        <div
            class="episodeSummary"
            id="episodeEditorSummary"
        >
            Add meg az évadok adatait.
        </div>
    `;

    const yearInput =
        document.getElementById("itemYear");

    if (
        yearInput &&
        yearInput.parentElement
    ) {
        yearInput.parentElement.insertAdjacentElement(
            "afterend",
            tracker
        );
    } else {
        editorRight.appendChild(tracker);
    }

    const rows =
        tracker.querySelector(
            "#episodeSeasonRows"
        );

    const summary =
        tracker.querySelector(
            "#episodeEditorSummary"
        );


    /* ===================================
       TÍPUS ELLENŐRZÉSE
    =================================== */

    function currentType() {

        return String(
            document.getElementById("itemType")?.value || ""
        ).toLowerCase();

    }


    /* ===================================
       ÖSSZESÍTÉS
    =================================== */

    function updateSummary() {

        const values = [
            ...rows.querySelectorAll(
                ".episodeSeasonRow"
            )
        ].map(row => ({

            total: Math.max(
                0,
                Number(
                    row.querySelector(
                        "[data-field='total']"
                    ).value
                ) || 0
            ),

            watched: Math.max(
                0,
                Number(
                    row.querySelector(
                        "[data-field='watched']"
                    ).value
                ) || 0
            )

        }));

        const total =
            values.reduce(
                (sum, season) =>
                    sum + season.total,
                0
            );

        const watched =
            values.reduce(
                (sum, season) =>
                    sum + Math.min(
                        season.watched,
                        season.total
                    ),
                0
            );

        summary.textContent = total

            ? `Összesen: ${total} rész • Megnézve: ${watched} / ${total} rész`

            : "Add meg az évadok teljes és már látott epizódszámát.";

    }


    /* ===================================
       ÚJ ÉVAD
    =================================== */

    function addSeason(season = {}) {

        const row =
            document.createElement("div");

        row.className =
            "episodeSeasonRow";

        row.innerHTML = `
            <div>
                <label>Évad</label>

                <input
                    data-field="season"
                    type="number"
                    min="1"
                    step="1"
                    value=""
                >
            </div>

            <div>
                <label>Összes rész</label>

                <input
                    data-field="total"
                    type="number"
                    min="0"
                    step="1"
                    value=""
                >
            </div>

            <div>
                <label>Látott rész</label>

                <input
                    data-field="watched"
                    type="number"
                    min="0"
                    step="1"
                    value=""
                >
            </div>

            <button
                type="button"
                class="episodeRemoveSeason"
                aria-label="Évad törlése"
            >
                ✕
            </button>
        `;

        row.querySelector(
            "[data-field='season']"
        ).value =
            season.season ??
            (rows.children.length + 1);

        row.querySelector(
            "[data-field='total']"
        ).value =
            season.total ?? "";

        row.querySelector(
            "[data-field='watched']"
        ).value =
            season.watched ?? "";

        rows.appendChild(row);

        updateSummary();

    }


    /* ===================================
       ÉVADADATOK KIOLVASÁSA
    =================================== */

    function readSeasons() {

        return [
            ...rows.querySelectorAll(
                ".episodeSeasonRow"
            )
        ].map(row => {

            const season = Math.max(
                1,
                Math.floor(
                    Number(
                        row.querySelector(
                            "[data-field='season']"
                        ).value
                    ) || 1
                )
            );

            const total = Math.max(
                0,
                Math.floor(
                    Number(
                        row.querySelector(
                            "[data-field='total']"
                        ).value
                    ) || 0
                )
            );

            const watched = Math.min(
                total,
                Math.max(
                    0,
                    Math.floor(
                        Number(
                            row.querySelector(
                                "[data-field='watched']"
                            ).value
                        ) || 0
                    )
                )
            );

            return {
                season,
                total,
                watched
            };

        }).filter(value =>
            value.total > 0 ||
            value.watched > 0
        ).sort(
            (a, b) =>
                a.season - b.season
        );

    }


    /* ===================================
       FELÜLET MEGJELENÍTÉSE
    =================================== */

    function showTracker(item) {

        const visible = [
            "series",
            "anime"
        ].includes(currentType());

        tracker.style.display =
            visible ? "block" : "none";

        rows.innerHTML = "";

        if (!visible) {
            return;
        }

        const seasons =
            Array.isArray(item?.seasons)
                ? item.seasons
                : [];

        if (seasons.length) {

            seasons.forEach(addSeason);

        } else {

            addSeason();

        }

        updateSummary();

    }


    /* ===================================
       GOMBOK ÉS ESEMÉNYEK
    =================================== */

    tracker.querySelector(
        "#episodeAddSeason"
    ).addEventListener(
        "click",
        () => addSeason()
    );

    rows.addEventListener(
        "input",
        updateSummary
    );

    rows.addEventListener(
        "click",
        event => {

            const remove =
                event.target.closest(
                    ".episodeRemoveSeason"
                );

            if (!remove) {
                return;
            }

            remove.closest(
                ".episodeSeasonRow"
            ).remove();

            updateSummary();

        }
    );


    /* ===================================
       SZERKESZTŐ MEGNYITÁSÁNAK BŐVÍTÉSE
    =================================== */

    const originalOpenEditor =
        window.openEditor;

    if (
        typeof originalOpenEditor === "function"
    ) {

        window.openEditor = function (item) {

            originalOpenEditor(item);

            showTracker(item);

        };

    }


    /* ===================================
       ÚJ ELEM MEGNYITÁSÁNAK BŐVÍTÉSE
    =================================== */

    const originalOpenModal =
        window.openModal;

    if (
        typeof originalOpenModal === "function"
    ) {

        window.openModal = function (type) {

            originalOpenModal(type);

            showTracker(null);

        };

    }


    /* ===================================
       TÍPUSVÁLTÁS
    =================================== */

    document.getElementById(
        "itemType"
    ).addEventListener(
        "change",
        () => {

            if (
                ["series", "anime"].includes(
                    currentType()
                )
            ) {

                if (!rows.children.length) {
                    addSeason();
                }

                tracker.style.display = "block";

            } else {

                tracker.style.display = "none";

            }

        }
    );


    /* ===================================
       MENTÉS BŐVÍTÉSE
    =================================== */

    const saveButton =
        document.getElementById("saveItem");

    const originalSave =
        saveButton.onclick;

    saveButton.onclick = async function (event) {

        const isTracked = [
            "series",
            "anime"
        ].includes(currentType());

        const seasons =
            isTracked
                ? readSeasons()
                : null;

        const existingItem =
            editMode && selectedItem
                ? selectedItem
                : null;

        const previousIds =
            new Set(
                (
                    Array.isArray(db?.items)
                        ? db.items
                        : []
                ).map(item => item.id)
            );

        if (
            typeof originalSave === "function"
        ) {

            await originalSave.call(
                this,
                event
            );

        }

        if (!isTracked) {
            return;
        }

        let savedItem =
            existingItem;

        if (!savedItem) {

            savedItem = (
                Array.isArray(db?.items)
                    ? db.items
                    : []
            ).find(
                item =>
                    !previousIds.has(item.id)
            );

        }

        if (savedItem) {

            savedItem.seasons =
                seasons;

            if (
                typeof window.saveDB === "function"
            ) {
                window.saveDB();
            }

            if (
                typeof window.render === "function"
            ) {
                window.render();
            }

        }

    };


    /* ===================================
       KÁRTYÁK BŐVÍTÉSE
    =================================== */

    const originalCreateCard =
        window.createCard;

    if (
        typeof originalCreateCard === "function"
    ) {

        window.createCard = function (item) {

            const card =
                originalCreateCard(item);

            if (
                ["series", "anime"].includes(
                    String(
                        item?.type || ""
                    ).toLowerCase()
                ) &&
                Array.isArray(item.seasons) &&
                item.seasons.length
            ) {

                const total =
                    item.seasons.reduce(
                        (sum, season) =>
                            sum +
                            (Number(season.total) || 0),
                        0
                    );

                const watched =
                    item.seasons.reduce(
                        (sum, season) =>
                            sum +
                            Math.min(
                                Number(season.watched) || 0,
                                Number(season.total) || 0
                            ),
                        0
                    );

                const info =
                    document.createElement("div");

                info.className =
                    "episodeSummary";

                info.textContent =
                    `${watched} / ${total} rész • ${item.seasons.length} évad`;

                card.appendChild(info);


                const progress =
                    document.createElement("div");

                progress.className =
                    "episodeCardProgress";

                const bar =
                    document.createElement("span");

                bar.style.width =
                    `${total ? Math.min(
                        100,
                        watched / total * 100
                    ) : 0}%`;

                progress.appendChild(bar);

                card.appendChild(progress);

            }

            return card;

        };

    }

})();
