/* ============================================================
   MONEYMASTER — data.js  (Module de données partagées)
   Toutes les pages lisent / écrivent via ces fonctions.
   La clé localStorage unique est  'gp_entries'.
   ============================================================ */

const MM = (() => {

    const KEY = 'gp_entries';

    /* ── CRUD ─────────────────────────────────────────── */

    function getAll() {
        return JSON.parse(localStorage.getItem(KEY) || '[]');
    }

    function save(entries) {
        localStorage.setItem(KEY, JSON.stringify(entries));
        // Notifie les autres onglets ouverts
        window.dispatchEvent(new Event('mm-update'));
    }

    function addEntry(date, label, amount, type) {
        const entries = getAll();
        entries.push({ id: Date.now(), date, label, amount: parseFloat(amount), type });
        entries.sort((a, b) => a.date.localeCompare(b.date) || a.id - b.id);
        save(entries);
    }

    function deleteEntry(id) {
        save(getAll().filter(e => e.id !== id));
    }

    function clearAll() {
        save([]);
    }

    /* ── CALCULS ──────────────────────────────────────── */

    function totals() {
        const entries = getAll();
        const gains = entries.filter(e => e.type === 'gain').reduce((s, e) => s + e.amount, 0);
        const losses = entries.filter(e => e.type === 'loss').reduce((s, e) => s + e.amount, 0);
        return { gains, losses, net: gains - losses, count: entries.length };
    }

    /* Solde cumulatif jour par jour (pour les graphes) */
    function cumulSeries() {
        const sorted = [...getAll()].sort((a, b) => a.date.localeCompare(b.date) || a.id - b.id);
        let cumul = 0;
        const pts = [{ date: sorted[0]?.date || new Date().toISOString().slice(0, 10), cumul: 0 }];
        sorted.forEach(e => {
            cumul += e.type === 'gain' ? e.amount : -e.amount;
            pts.push({ date: e.date, label: e.label, cumul });
        });
        return pts;
    }

    /* Données groupées par mois pour le dashboard */
    function byMonth() {
        const map = {};
        getAll().forEach(e => {
            const m = e.date.slice(0, 7); // "YYYY-MM"
            if (!map[m]) map[m] = { gains: 0, losses: 0 };
            if (e.type === 'gain') map[m].gains += e.amount;
            else map[m].losses += e.amount;
        });
        return map;
    }

    /* ── PROFIL UTILISATEUR ───────────────────────────── */

    function getUserName() {
        return localStorage.getItem('mm_user_name') ||
               localStorage.getItem('profile_name') ||
               'Utilisateur';
    }

    function setUserName(name) {
        localStorage.setItem('mm_user_name', name);
        localStorage.setItem('profile_name', name);
    }

    /* ── ÉCOUTE DES CHANGEMENTS ───────────────────────── */

    function onChange(callback) {
        window.addEventListener('mm-update', callback);
        window.addEventListener('storage', e => {
            if (e.key === KEY) callback();
        });
    }

    /* ── FORMAT MONNAIE ───────────────────────────────── */

    function fmt(n) {
        return n.toLocaleString('fr-FR', { minimumFractionDigits: 2 }) + ' Ar';
    }

    return { getAll, save, addEntry, deleteEntry, clearAll, totals, cumulSeries, byMonth, getUserName, setUserName, onChange, fmt };
})();
