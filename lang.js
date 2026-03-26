const translations = {
    fr: {
        // ACCUEIL
        welcome_user: "Bonjour",
        summary_text: "Résumé complet de votre situation financière",
        total_income: "Total des Revenus",
        income_details: "Détails des Entrées",
        waiting_data: "En attente de données...",
        total_expenses: "Total des Dépenses",
        real_savings: "Économies Réelles",
        // PARAMÈTRES
        config_title: "Configuration",
        profile_section: "Profil Utilisateur",
        display_name: "Nom d'affichage",
        display_desc: "Comment vous voulez être appelé",
        currency_label: "Devise",
        currency_desc: "Monnaie par défaut (Ar, €, $)",
        pref_section: "Préférences",
        notif_label: "Notifications",
        notif_desc: "Alerte en cas de budget dépassé",
        lang_label: "Langue de l'app",
        btn_save: "Sauvegarder",
        btn_login: "Se connecter / Changer de compte",
        btn_logout: "Déconnexion",
        // NAVIGATION
        nav_home: "Accueil",
        nav_graph: "Graphe",
        nav_dash: "Dashboard",
        nav_wallet: "Dépense",
        nav_settings: "Paramètres"
    },
    en: {
        // ACCUEIL
        welcome_user: "Welcome",
        summary_text: "Complete summary of your financial situation",
        total_income: "Total Income",
        income_details: "Income Details",
        waiting_data: "Waiting for data...",
        total_expenses: "Total Expenses",
        real_savings: "Real Savings",
        // PARAMÈTRES
        config_title: "Settings",
        profile_section: "User Profile",
        display_name: "Display Name",
        display_desc: "How you want to be called",
        currency_label: "Currency",
        currency_desc: "Default currency (Ar, €, $)",
        pref_section: "Preferences",
        notif_label: "Notifications",
        notif_desc: "Alert when budget is exceeded",
        lang_label: "App Language",
        btn_save: "Save Changes",
        btn_login: "Login / Switch Account",
        btn_logout: "Logout",
        // NAVIGATION
        nav_home: "Home",
        nav_graph: "Charts",
        nav_dash: "Dashboard",
        nav_wallet: "Wallet",
        nav_settings: "Settings"
    }
};

function applyLanguage() {
    const lang = localStorage.getItem('mm_lang') || 'fr';
    
    document.querySelectorAll('[data-key]').forEach(el => {
        const key = el.getAttribute('data-key');
        if (translations[lang] && translations[lang][key]) {
            const text = translations[lang][key];
            const icon = el.querySelector('i');

            if (icon) {
                // Technique sûre : on vide le texte mais on garde l'icône
                el.innerHTML = ''; 
                el.appendChild(icon);
                el.appendChild(document.createTextNode(' ' + text));
            } else {
                el.innerText = text;
            }
        }
    });
}

document.addEventListener('DOMContentLoaded', applyLanguage);