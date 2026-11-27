
/* ===================================
   BURTONIA - APP INDÍTÁS
   JAVÍTOTT VERZIÓ
=================================== */

// A központi alkalmazásindítást
// a database.js kezeli.

async function startBurtonia() {

    if (
        typeof startBurtoniaApp === "function"
    ) {

        return startBurtoniaApp();

    }

    console.warn(
        "BURTONIA: a központi alkalmazásindító nem található."
    );

}


/* ===================================
   INDÍTÁS
=================================== */

// Nincs külön alkalmazásindítás!
// A database.js indítja el a BURTONIA-t.
