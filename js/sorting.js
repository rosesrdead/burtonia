
<!DOCTYPE html>
<html lang="hu">

<head>

    <meta charset="UTF-8">

    <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0"
    >

    <title>BURTONIA</title>


    <!-- GOOGLE FONT -->

    <link
        rel="preconnect"
        href="https://fonts.googleapis.com"
    >

    <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossorigin
    >

    <link
        href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&display=swap"
        rel="stylesheet"
    >


    <!-- CSS -->

    <link
        rel="stylesheet"
        href="style.css"
    >

    <link
        rel="stylesheet"
        href="css/listCheckboxes.css"
    >

</head>


<body>


<div id="backgroundOverlay"></div>


<!-- ===================================
     HEADER
=================================== -->

<header>

    <h1>BURTONIA</h1>

    <button id="settingsButton">
        ⚙️
    </button>

</header>


<!-- ===================================
     FŐ ELRENDEZÉS
=================================== -->

<div id="layout">


    <!-- ===================================
         SIDEBAR
    =================================== -->

    <aside id="sidebar">

        <h2>Könyvtár</h2>

        <div id="sidebarItems"></div>

    </aside>


    <!-- ===================================
         FŐ TARTALOM
    =================================== -->

    <main>


        <!-- ===================================
             KEZDŐLAP
        =================================== -->

        <div id="homePage"></div>


        <!-- ===================================
             BÖNGÉSZÉS
        =================================== -->

        <div
            id="browsePage"
            style="display:none;"
        >

            <h2 class="sectionTitle">
                🎭 Böngészés
            </h2>

            <div id="genresContainer"></div>

        </div>


        <!-- ===================================
             KÖNYVTÁR
        =================================== -->

        <div id="libraryPage">


            <div class="libraryToolbar">

                <label for="sortSelect">
                    Rendezés:
                </label>

                <select id="sortSelect">

                    <option value="abc">
                        ABC
                    </option>

                    <option value="za">
                        Z-A
                    </option>

                    <option value="finished">
                        Befejezés dátuma
                    </option>

                </select>

            </div>


            <h2 class="sectionTitle">
                🎬 Filmek
            </h2>

            <div
                id="moviesGrid"
                class="grid"
            ></div>


            <h2 class="sectionTitle">
                📺 Sorozatok
            </h2>

            <div
                id="seriesGrid"
                class="grid"
            ></div>


            <h2 class="sectionTitle">
                🌸 Anime
            </h2>

            <div
                id="animeGrid"
                class="grid"
            ></div>


            <h2 class="sectionTitle">
                📖 Könyvek
            </h2>

            <div
                id="booksGrid"
                class="grid"
            ></div>

        </div>

    </main>

</div>



<!-- ===================================
     + GOMB
=================================== -->

<button id="fab">
    +
</button>


<!-- ===================================
     + MENÜ
=================================== -->

<div id="fabMenu">

    <button id="addNewItem">
        ➕ Új hozzáadása
    </button>

    <button id="addList">
        📝 Új lista
    </button>

</div>



<!-- ===================================
     ELEM SZERKESZTŐ
=================================== -->

<div id="modal">

    <div id="modalBox">


        <h2 id="modalTitle">
            Új elem
        </h2>


        <div class="editorTop">


            <!-- ===================================
                 BAL OLDAL
            =================================== -->

            <div class="editorLeft">


                <div id="coverPreview">
                    Nincs borító
                </div>


                <input
                    id="itemCover"
                    type="file"
                    accept="image/*"
                >


                <label for="itemCoverUrl">
                    vagy Borító URL
                </label>


                <input
                    id="itemCoverUrl"
                    type="url"
                    placeholder="https://..."
                >

            </div>



            <!-- ===================================
                 JOBB OLDAL
            =================================== -->

            <div class="editorRight">


                <label for="itemTitle">
                    Magyar cím
                </label>

                <input
                    id="itemTitle"
                    type="text"
                    placeholder="Magyar cím"
                >



                <label for="itemOriginalTitle">
                    Eredeti cím
                </label>

                <input
                    id="itemOriginalTitle"
                    type="text"
                    placeholder="Eredeti cím"
                >



                <label for="itemType">
                    Típus
                </label>

                <select id="itemType">

                    <option value="movie">
                        Film
                    </option>

                    <option value="series">
                        Sorozat
                    </option>

                    <option value="anime">
                        Anime
                    </option>

                    <option value="book">
                        Könyv
                    </option>

                </select>



                <label for="itemStatus">
                    Állapot
                </label>

                <select id="itemStatus"></select>



                <label for="itemYear">
                    Megjelenés éve
                </label>

                <input
                    id="itemYear"
                    type="number"
                    min="1"
                    max="2100"
                    placeholder="2024"
                >



                <!-- ===================================
                     MŰFAJOK
                =================================== -->

                <label>
                    Műfaj(ok)
                </label>


                <div id="genreContainer"></div>



                <!-- ===================================
                     LISTÁK
                =================================== -->

                <label>
                    Listák
                </label>

                <div id="listCheckboxContainer"></div>



                <!-- ===================================
                     BEFEJEZÉS
                =================================== -->

                <label for="itemFinished">
                    Befejezés dátuma
                </label>

                <input
                    id="itemFinished"
                    type="date"
                >

            </div>

        </div>



        <!-- ===================================
             MODAL GOMBOK
        =================================== -->

        <div id="modalButtons">

            <button id="deleteItem">
                🗑 Törlés
            </button>

            <button id="cancelItem">
                Mégse
            </button>

            <button id="saveItem">
                💾 Mentés
            </button>

        </div>

    </div>

</div>



<!-- ===================================
     BEÁLLÍTÁSOK
=================================== -->

<div id="settingsModal">

    <div id="settingsBox">


        <h2>
            ⚙️ Beállítások
        </h2>


        <div class="settingsGroup">

            <h3>
                📝 Betűk
            </h3>


            <label for="fontSize">
                Betűméret
            </label>

            <input
                id="fontSize"
                type="range"
                min="12"
                max="30"
                value="16"
            >


            <div id="fontSizeValue">
                16 px
            </div>


            <label for="fontWeight">
                Betűvastagság
            </label>

            <input
                id="fontWeight"
                type="range"
                min="400"
                max="700"
                step="100"
                value="500"
            >


            <div id="fontWeightValue">
                500
            </div>

        </div>



        <div class="settingsGroup">

            <h3>
                🎨 Háttér
            </h3>


            <label for="backgroundText">
                Egyedi szín
            </label>


            <input
                id="backgroundText"
                type="text"
                placeholder="#111111 vagy black"
            >


            <button id="applyBackground">
                Alkalmaz
            </button>


            <label for="backgroundPicker">
                Színválasztó
            </label>


            <input
                id="backgroundPicker"
                type="color"
                value="#111111"
            >

        </div>



        <div class="settingsGroup">

            <h3>
                🖼 Háttérkép
            </h3>


            <button id="changeWallpaper">
                Kép kiválasztása
            </button>


            <button id="removeWallpaper">
                Háttér törlése
            </button>

        </div>



        <!-- ===================================
             FELHŐ
        =================================== -->

        <div class="settingsGroup cloudSyncGroup">

            <h3>
                ☁️ Felhős szinkronizálás
            </h3>


            <div id="cloudSyncStatus">
                Nincs bejelentkezve.
            </div>


            <label for="cloudEmail">
                E-mail cím
            </label>


            <input
                id="cloudEmail"
                type="email"
                placeholder="te@email.com"
                autocomplete="email"
            >


            <button id="cloudLoginButton">
                ✉️ Belépési link küldése
            </button>


            <button
                id="cloudLogoutButton"
                style="display:none;"
            >
                Kilépés
            </button>


            <div
                id="cloudSyncActions"
                style="display:none;"
            >

                <button id="cloudUploadButton">
                    ☁️ Helyi adatok feltöltése
                </button>

                <button id="cloudDownloadButton">
                    ⬇️ Felhőből betöltés
                </button>

            </div>


            <small>
                Ugyanazzal az e-mail címmel jelentkezz be
                laptopon és telefonon.
            </small>

        </div>


        <hr>


        <button id="closeSettings">
            Bezárás
        </button>

    </div>

</div>



<!-- ===================================
     SCRIPT-EK
=================================== -->

<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>

<script src="js/config.js"></script>

<script src="js/database.js"></script>

<script src="js/cloudSync.js"></script>

<script src="js/elements.js"></script>

<script src="js/status.js"></script>

<script src="js/sorting.js"></script>

<script src="js/home.js"></script>

<script src="js/lists.js"></script>

<script src="js/notesPanel.js"></script>

<script src="js/listCheckboxes.js"></script>

<script src="js/stats.js"></script>

<script src="js/movies.js"></script>

<script src="js/browse.js"></script>

<script src="js/editor.js"></script>

<script src="js/modal.js"></script>

<!-- ÚJ: ÉVAD- ÉS EPIZÓDKÖVETŐ -->
<script src="js/episodes.js"></script>

<script src="js/fab.js"></script>

<script src="js/preview.js"></script>

<script src="js/itemLists.js"></script>

<script src="js/genresPage.js"></script>

<script src="js/settings/settings.js"></script>

<script src="js/settings/theme.js"></script>

<script src="js/settings/wallpaper.js"></script>


</body>

</html>
