(function () {
    const soldeSpan = document.getElementById('soldeDisplay');
    const depenseMontantSpan = document.getElementById('depenseMontant');
    const epargneSpan = document.getElementById('epargneMontant');
    const revenuInfoDiv = document.getElementById('revenuInfo');
    const statutMsg = document.getElementById('statutMessage');

    function refreshHome() {
        // Récupération des données depuis le localStorage
        const entries = JSON.parse(localStorage.getItem('gp_entries') || '[]');

        // Calcul des totaux par type
        const totalGains = entries.filter(e => e.type === 'gain').reduce((s, e) => s + e.amount, 0);
        const totalLoss = entries.filter(e => e.type === 'loss').reduce((s, e) => s + e.amount, 0);
        const net = totalGains - totalLoss;

        // Mise à jour des chiffres principaux
        if (soldeSpan) soldeSpan.innerHTML = `${totalGains.toLocaleString(undefined, {minimumFractionDigits: 2})} <span class="currency">Ar</span>`;
        if (depenseMontantSpan) depenseMontantSpan.innerHTML = `${totalLoss.toLocaleString(undefined, {minimumFractionDigits: 2})} <span class="currency">Ar</span>`;
        if (epargneSpan) epargneSpan.innerHTML = `${net.toLocaleString(undefined, {minimumFractionDigits: 2})} <span class="currency">Ar</span>`;

        // Alerte visuelle
        if (statutMsg) {
            if (net < 0) {
                statutMsg.innerHTML = "⚠ Attention : Déficit détecté";
                statutMsg.style.color = "#ff4d6d";
            } else if (net > 0) {
                statutMsg.innerHTML = "😎 Situation stable";
                statutMsg.style.color = "#00ffaa";
            } else {
                statutMsg.innerHTML = "";
            }
        }

        // Affichage des catégories de revenus (fusion des mêmes noms)
        if (revenuInfoDiv) {
            const categories = {};
            entries.filter(e => e.type === 'gain').forEach(e => {
                categories[e.label] = (categories[e.label] || 0) + e.amount;
            });

            revenuInfoDiv.innerHTML = '';
            const keys = Object.keys(categories);
            if (keys.length === 0) {
                revenuInfoDiv.innerHTML = '<p style="color:gray;font-size:0.8rem">Aucune donnée saisie dans Graphe</p>';
            } else {
                keys.forEach(label => {
                    const val = categories[label];
                    const pct = totalGains > 0 ? (val / totalGains) * 100 : 0;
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

    // Initialisation
    refreshHome();
    // Ecouter les changements faits dans l'autre page sans recharger
    window.addEventListener('storage', refreshHome);
})();


// AJOUTE CECI AU DÉBUT DE TA FONCTION refreshHome DANS p.JS
const savedName = localStorage.getItem('mm_user_name') || "Utilisateur";
const nameDisplay = document.getElementById('userName'); 
const welcomeName = document.querySelector('.highlight');

if(nameDisplay) nameDisplay.innerText = savedName;
if(welcomeName) welcomeName.innerText = savedName;



