(function () {
    function refreshHome() {
        const t = MM.totals();

        const soldeSpan         = document.getElementById('soldeDisplay');
        const depenseMontantSpan = document.getElementById('depenseMontant');
        const epargneSpan       = document.getElementById('epargneMontant');
        const revenuInfoDiv     = document.getElementById('revenuInfo');
        const statutMsg         = document.getElementById('statutMessage');
        const nameDisplay       = document.getElementById('userName');
        const welcomeName       = document.querySelector('.highlight');

        /* Nom */
        const savedName = MM.getUserName();
        if (nameDisplay) nameDisplay.innerText = savedName;
        if (welcomeName) welcomeName.innerText = savedName;

        /* Chiffres */
        if (soldeSpan)          soldeSpan.innerHTML          = `${t.gains.toLocaleString(undefined, {minimumFractionDigits:2})} <span class="currency">Ar</span>`;
        if (depenseMontantSpan) depenseMontantSpan.innerHTML = `${t.losses.toLocaleString(undefined, {minimumFractionDigits:2})} <span class="currency">Ar</span>`;
        if (epargneSpan)        epargneSpan.innerHTML        = `${t.net.toLocaleString(undefined, {minimumFractionDigits:2})} <span class="currency">Ar</span>`;

        /* Alerte */
        if (statutMsg) {
            if (t.net < 0)      { statutMsg.innerHTML = "⚠ Attention : Déficit détecté"; statutMsg.style.color = "#ff4d6d"; }
            else if (t.net > 0) { statutMsg.innerHTML = "😎 Situation stable";            statutMsg.style.color = "#00ffaa"; }
            else                  statutMsg.innerHTML = "";
        }

        /* Catégories de revenus */
        if (revenuInfoDiv) {
            const entries = MM.getAll();
            const categories = {};
            entries.filter(e => e.type === 'gain').forEach(e => {
                categories[e.label] = (categories[e.label] || 0) + e.amount;
            });

            revenuInfoDiv.innerHTML = '';
            const keys = Object.keys(categories);
            if (keys.length === 0) {
                revenuInfoDiv.innerHTML = '<p style="color:gray;font-size:0.8rem">Aucune donnée saisie dans Graphe ou Dashboard</p>';
            } else {
                keys.forEach(label => {
                    const val = categories[label];
                    const pct = t.gains > 0 ? (val / t.gains) * 100 : 0;
                    const bloc = document.createElement('div');
                    bloc.className = 'source';
                    bloc.innerHTML = `
                        <div class="source-header"><p>${label}</p><p class="after">${pct.toFixed(0)}%</p></div>
                        <p>${val.toLocaleString()} Ar</p>
                        <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
                    `;
                    revenuInfoDiv.appendChild(bloc);
                });
            }
        }
    }

    refreshHome();
    MM.onChange(refreshHome);
})();
