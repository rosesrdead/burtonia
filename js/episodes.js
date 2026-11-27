
/* BURTONIA - Évad- és epizódkövető
   Külön fájl: js/episodes.js
   A meglévő adatbázis- és szerkesztőfájlokat nem módosítja. */

(function () {
    "use strict";

    const modal = document.getElementById("modal");
    const typeInput = document.getElementById("itemType");
    const saveButton = document.getElementById("saveItem");
    const yearInput = document.getElementById("itemYear");

    if (!modal || !typeInput || !saveButton || !yearInput) {
        console.error("Epizódkövető: a szükséges HTML-elemek nem találhatók.");
        return;
    }

    const style = document.createElement("style");
    style.textContent = `
        #episodeTracker {
            display: none;
            width: 100%;
            box-sizing: border-box;
            margin-top: 18px;
            padding: 16px;
            border: 1px solid rgba(255,255,255,.16);
            border-radius: 14px;
            background: rgba(0,0,0,.20);
        }
        #episodeTracker h3 { margin: 0 0 12px; color: #fff; }
        #episodeSeasonRows { display: grid; gap: 12px; }
        .episodeSeasonRow {
            display: grid;
            grid-template-columns: minmax(55px,.7fr) minmax(85px,1fr) minmax(85px,1fr) auto;
            gap: 8px;
            align-items: end;
            padding: 10px;
            border-radius: 10px;
            background: rgba(255,255,255,.055);
        }
        .episodeSeasonField { min-width: 0; }
        .episodeSeasonField label {
            display: block; margin-bottom: 5px; color: #fff; font-size: 12px;
        }
        .episodeSeasonField input {
            width: 100%; min-width: 0; box-sizing: border-box;
        }
        .episodeRemoveSeason { min-height: 38px; padding: 6px 11px; }
        #episodeAddSeason { margin-top: 12px; }
        #episodeEditorSummary {
            margin-top: 12px; padding: 10px; border-radius: 9px;
            background: rgba(54,184,120,.13); color: #fff;
            text-align: center; font-size: 13px;
        }
        .episodeCardInfo {
            margin: 10px 10px 6px; color: #fff;
            font-size: 12px; text-align: center;
        }
        .episodeCardProgress {
            height: 6px; margin: 0 10px 12px; overflow: hidden;
            border-radius: 20px; background: rgba(255,255,255,.16);
        }
        .episodeCardProgress span {
            display: block; height: 100%; border-radius: inherit;
            background: #36b878;
        }
        @media (max-width: 520px) {
            .episodeSeasonRow { grid-template-columns: 1fr 1fr; }
            .episodeRemoveSeason { grid-column: 2; justify-self: end; }
        }
    `;
    document.head.appendChild(style);

    const tracker = document.createElement("section");
    tracker.id = "episodeTracker";
    tracker.innerHTML = `
        <h3>📺 Évadok és epizódok</h3>
        <div id="episodeSeasonRows"></div>
        <button type="button" id="episodeAddSeason">＋ Évad hozzáadása</button>
        <div id="episodeEditorSummary">Add meg az évadok adatait.</div>
    `;

    yearInput.insertAdjacentElement("afterend", tracker);

    const rows = tracker.querySelector("#episodeSeasonRows");
    const summary = tracker.querySelector("#episodeEditorSummary");

    function trackedType() {
        return ["series", "anime"].includes(
            String(typeInput.value || "").toLowerCase()
        );
    }

    function getNumber(input) {
        return Math.max(0, Math.floor(Number(input.value) || 0));
    }

    function readSeasons() {
        return [...rows.querySelectorAll(".episodeSeasonRow")]
            .map(row => {
                const season = Math.max(
                    1, getNumber(row.querySelector('[data-field="season"]'))
                );
                const total = getNumber(
                    row.querySelector('[data-field="total"]')
                );
                const watched = Math.min(
                    total, getNumber(row.querySelector('[data-field="watched"]'))
                );
                return { season, total, watched };
            })
            .filter(item => item.total > 0 || item.watched > 0)
            .sort((a, b) => a.season - b.season);
    }

    function updateSummary() {
        const seasons = readSeasons();
        const total = seasons.reduce((sum, item) => sum + item.total, 0);
        const watched = seasons.reduce((sum, item) => sum + item.watched, 0);
        summary.textContent = total
            ? `Összesen: ${total} rész · Megnézve: ${watched} / ${total} rész`
            : "Add meg az évadok teljes és már látott epizódszámát.";
    }

    function addSeason(data = {}) {
        const row = document.createElement("div");
        row.className = "episodeSeasonRow";
        row.innerHTML = `
            <div class="episodeSeasonField">
                <label>Évad száma</label>
                <input data-field="season" type="number" min="1" step="1">
            </div>
            <div class="episodeSeasonField">
                <label>Összes rész</label>
                <input data-field="total" type="number" min="0" step="1">
            </div>
            <div class="episodeSeasonField">
                <label>Látott rész</label>
                <input data-field="watched" type="number" min="0" step="1">
            </div>
            <button type="button" class="episodeRemoveSeason" title="Évad törlése">✕</button>
        `;
        row.querySelector('[data-field="season"]').value =
            data.season ?? (rows.children.length + 1);
        row.querySelector('[data-field="total"]').value = data.total ?? "";
        row.querySelector('[data-field="watched"]').value = data.watched ?? "";
        rows.appendChild(row);
        updateSummary();
    }

    function showTracker(item) {
        if (!trackedType()) {
            tracker.style.display = "none";
            return;
        }

        tracker.style.display = "block";
        rows.innerHTML = "";

        const seasons = Array.isArray(item?.seasons) ? item.seasons : [];
        if (seasons.length) seasons.forEach(addSeason);
        else addSeason();

        updateSummary();
    }

    tracker.querySelector("#episodeAddSeason").addEventListener("click", () => {
        const used = readSeasons().map(item => item.season);
        let next = 1;
        while (used.includes(next)) next++;
        addSeason({ season: next });
    });

    rows.addEventListener("input", event => {
        if (!event.target.matches("input")) return;

        const row = event.target.closest(".episodeSeasonRow");
        if (event.target.dataset.field === "total") {
            const watched = row.querySelector('[data-field="watched"]');
            watched.max = event.target.value;
            if (getNumber(watched) > getNumber(event.target)) {
                watched.value = event.target.value;
            }
        }
        updateSummary();
    });

    rows.addEventListener("click", event => {
        const button = event.target.closest(".episodeRemoveSeason");
        if (!button) return;
        button.closest(".episodeSeasonRow").remove();
        updateSummary();
    });

    typeInput.addEventListener("change", () => {
        if (trackedType()) {
            if (!rows.children.length) addSeason();
            tracker.style.display = "block";
        } else {
            tracker.style.display = "none";
        }
    });

    let previousDisplay = modal.style.display;
    const observer = new MutationObserver(() => {
        const display = modal.style.display;
        if (display === previousDisplay) return;
        previousDisplay = display;

        if (display === "flex") {
            const item = typeof selectedItem !== "undefined" ? selectedItem : null;
            showTracker(item);
        } else {
            tracker.style.display = "none";
        }
    });

    observer.observe(modal, {
        attributes: true,
        attributeFilter: ["style"]
    });

    const originalSave = saveButton.onclick;

    if (typeof originalSave === "function") {
        saveButton.onclick = async function (event) {
            const shouldSave = trackedType();
            const seasons = shouldSave ? readSeasons() : null;
            const editedItem =
                typeof editMode !== "undefined" && editMode &&
                typeof selectedItem !== "undefined"
                    ? selectedItem
                    : null;

            const oldIds = new Set(
                (Array.isArray(db?.items) ? db.items : [])
                    .map(item => String(item.id))
            );

            await originalSave.call(this, event);
            if (!shouldSave) return;

            const savedItem = editedItem || (
                Array.isArray(db?.items) ? db.items : []
            ).find(item => !oldIds.has(String(item.id)));

            if (savedItem) {
                savedItem.seasons = seasons;
                if (typeof saveDB === "function") saveDB();
                if (typeof render === "function") render();
            }
        };
    } else {
        console.error("Epizódkövető: az eredeti mentési esemény nem található.");
    }

    if (typeof window.createCard === "function") {
        const originalCreateCard = window.createCard;

        window.createCard = function (item) {
            const card = originalCreateCard.call(this, item);

            if (
                item &&
                ["series", "anime"].includes(String(item.type || "").toLowerCase()) &&
                Array.isArray(item.seasons) &&
                item.seasons.length
            ) {
                const total = item.seasons.reduce(
                    (sum, season) => sum + Math.max(0, Number(season.total) || 0), 0
                );
                const watched = item.seasons.reduce(
                    (sum, season) => sum + Math.min(
                        Math.max(0, Number(season.watched) || 0),
                        Math.max(0, Number(season.total) || 0)
                    ), 0
                );

                const info = document.createElement("div");
                info.className = "episodeCardInfo";
                info.textContent =
                    `${watched} / ${total} rész · ${item.seasons.length} évad`;
                card.appendChild(info);

                const progress = document.createElement("div");
                progress.className = "episodeCardProgress";
                const bar = document.createElement("span");
                bar.style.width = `${total ? watched / total * 100 : 0}%`;
                progress.appendChild(bar);
                card.appendChild(progress);
            }

            return card;
        };
    }
})();
