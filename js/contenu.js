// ==========================================================
// CONTENU — ⭐ le seul fichier à modifier pour mettre à jour le site
// Pour ajouter un projet, une expérience ou une certification :
// copie un bloc { ... }, colle-le à la suite et change les valeurs.
// Attention : chaque texte doit être entre guillemets "..." et
// chaque bloc doit se terminer par }, (accolade + virgule).
// ==========================================================

/* ---------------- PROJETS ----------------
   categorie : "data-science" | "data-eng" | "ia" | "dev"
   statut    : "prod" (en production) | "cours" (en cours) | "prix" (primé) | "fini"
   image     : chemin d'une capture (ex. "assets/img/projets/veille.webp") ou "" pour l'emoji
*/
export const projets = [
  {
    titre: "Moteur de recommandation e-commerce",
    categorie: "data-science",
    statut: "fini",
    statutTexte: "Terminé",
    emoji: "🛒",
    couleur: "#3DFF8A",
    image: "assets/img/projets/recommandation.webp",
    resume:
      "Recommandation des 10 produits qu'un client a le plus de chances d'acheter, à partir de 541 909 lignes d'achats réels (Online Retail, UCI). Cinq approches comparées (popularité, item-CF, co-achat, contenu TF-IDF, hybride), évaluées sur des données futures, avec gestion du démarrage à froid (cold start), puis servies par une API FastAPI conteneurisée avec une page de démonstration.",
    resultat: "+113 % de NDCG face à la référence « popularité », et un catalogue 20 fois mieux couvert (49 % contre 2 %)",
    technos: ["Python", "scikit-learn", "SciPy", "Pandas", "FastAPI", "Docker", "TF-IDF"],
    github: "https://github.com/Meite76/ecommerce-recommender",
    demo: "",
  },
  {
    titre: "Pipeline Data Engineering e-commerce",
    categorie: "data-eng",
    statut: "fini",
    statutTexte: "Terminé",
    emoji: "🏗️",
    couleur: "#FEBC2E",
    image: "",
    resume:
      "Pipeline complet réalisé dans le cadre d'un challenge technique : les données brutes sont extraites d'un stockage objet MinIO, transformées en Python jusqu'à la 3NF et la DKNF, puis chargées de façon idempotente dans un entrepôt PostgreSQL. L'orchestration est assurée par Apache Airflow, avec des connexions sécurisées, des variables dynamiques et des contrôles qualité.",
    resultat: "Un pipeline de bout en bout conteneurisé, rejouable sans doublons, avec monitoring et tests unitaires",
    technos: ["Apache Airflow", "PostgreSQL", "MinIO", "Modélisation 3NF / DKNF", "Docker Compose", "Python", "Pandas", "Pytest"],
    github: "https://github.com/Meite76/data-eng-artefact-ecommerce",
    demo: "",
  },
  {
    titre: "Analyse intelligente des appels du support client",
    categorie: "ia",
    statut: "fini",
    statutTexte: "Terminé",
    emoji: "📞",
    couleur: "#22C55E",
    image: "",
    resume:
      "Pipeline NLP qui transforme un enregistrement audio en informations exploitables : transcription automatique avec Whisper, analyse de sentiment avec BERT, extraction d'entités avec spaCy et recherche sémantique par embeddings, le tout restitué dans un tableau de bord Streamlit.",
    resultat: "De l'appel audio au tableau de bord en un seul pipeline : transcription, sentiment, entités et recherche",
    technos: ["Whisper", "BERT", "Transformers", "spaCy", "Sentence-Transformers", "PyTorch", "Streamlit"],
    github: "https://github.com/Meite76/analyse-support-client_NLP",
    demo: "",
  },
  {
    titre: "12 projets de Machine Learning",
    categorie: "data-science",
    statut: "cours",
    statutTexte: "En cours",
    emoji: "🧠",
    couleur: "#6E8BFF",
    image: "",
    resume:
      "Une série de 12 projets, de la régression linéaire à l'IA explicable : prix immobiliers, production d'or, prévision des ventes, défaut de crédit, détection de fraude, pannes d'équipements miniers, risques miniers et SHAP. Chaque projet suit la même structure professionnelle : configuration, données, variables, entraînement, évaluation.",
    resultat: "Une structure reproductible commune à tous les projets, des notebooks d'exploration au code stable",
    technos: ["Python", "scikit-learn", "Pandas", "SHAP", "Régression", "Classification"],
    github: "https://github.com/Meite76/meite-machine-learning-projects",
    demo: "",
  },
  {
    titre: "Paris IA",
    categorie: "ia",
    statut: "cours",
    statutTexte: "SaaS en développement",
    emoji: "🎯",
    couleur: "#3DFF8A",
    image: "",
    resume:
      "Un SaaS d'intelligence artificielle que je conçois et développe de A à Z, de l'idée au déploiement. Le point de départ : la conviction que la data science et l'IA peuvent aider les parieurs sportifs à décider sur la base d'analyses rigoureuses plutôt que de l'intuition. Des modèles de machine learning analysent les matchs et restituent des analyses claires et argumentées.",
    resultat: "Une aide à la décision fondée sur les données, réservée à un public majeur (18 ans et plus)",
    technos: ["Machine Learning", "Data Science", "Python", "SaaS"],   // TODO : ajoute les technologies exactes
    github: "",     // dépôt privé : pas de lien vers le code
    demo: "",
  },
  {
    titre: "Gnorgordaimai — plateforme de cours en ligne",
    categorie: "dev",
    statut: "cours",
    statutTexte: "Lancement en janvier 2027",
    emoji: "🎓",
    couleur: "#22C55E",
    image: "",
    resume:
      "Gnorgordaimai signifie « on s'aide » en malinké. Né de ma passion pour l'enseignement, ce SaaS de cours en ligne a pour but de partager mes connaissances en IA, en data, en algèbre, en probabilités et en statistiques, avec des projets concrets suivis de bout en bout. Son développement démarre en janvier 2027.",
    resultat: "Rendre l'apprentissage de l'IA et de la data accessible au plus grand nombre",
    technos: ["SaaS", "EdTech", "IA", "Data"],   // TODO : technologies utilisées
    github: "",
    demo: "",
  },
  {
    titre: "Pipeline de veille médias automatisée",
    categorie: "data-eng",
    statut: "prod",
    statutTexte: "En production",
    emoji: "📡",
    couleur: "#3DFF8A",
    image: "",
    resume:
      "Collecte automatique des retombées presse, qualification par règles (niveau de gravité, 5 étiquettes métier, suivi des tendances) et génération d'une note de synthèse quotidienne.",
    resultat: "6 clients institutionnels suivis chaque jour, avec une note PDF livrée à l'équipe",
    technos: ["Google Alerts", "Power Automate", "Excel", "OneDrive", "Automatisation"],
    github: "",
    demo: "",
  },
  {
    titre: "Green IA — efficacité énergétique des réseaux télécoms",
    categorie: "ia",
    statut: "prix",
    statutTexte: "1er prix",
    emoji: "⚡",
    couleur: "#22C55E",
    image: "",
    resume:
      "Comment réduire la consommation énergétique des infrastructures réseau tout en maintenant la qualité de service ? Notre réponse, Green IA, repose sur un modèle d'apprentissage par renforcement : à chaque décision prise sur les pylônes, l'agent gagne un point lorsqu'il a raison et en perd un lorsqu'il se trompe, et apprend ainsi la stratégie optimale. Projet présenté au Orange Think Tank Challenge (décembre 2025, Orange Côte d'Ivoire).",
    resultat: "Premier prix du Orange Think Tank Challenge 2025, remporté en équipe de quatre",
    technos: ["Python", "Apprentissage par renforcement", "IA", "Data Science", "Efficacité énergétique"],
    github: "",
    demo: "",
  },
  {
    titre: "Serveur web conteneurisé avec Docker",
    categorie: "dev",
    statut: "fini",
    statutTexte: "Stage CodeAlpha",
    emoji: "🐳",
    couleur: "#6E8BFF",
    image: "assets/img/projets/webserver-docker.webp",
    resume:
      "Déploiement d'un site HTML/CSS servi par Nginx dans un conteneur Docker, géré avec Docker Compose. Configuration Nginx personnalisée, endpoint /health surveillé par un health check, inspection des logs et de la consommation des ressources.",
    resultat: "Un service conteneurisé dont Docker vérifie lui-même l'état de santé",
    technos: ["Docker", "Docker Compose", "Nginx", "HTML", "CSS"],
    github: "https://github.com/Meite76/CodeAlpha_WebServer_Docker",
    demo: "",
  },
  {
    titre: "Jenkins Remoting avec Docker",
    categorie: "dev",
    statut: "fini",
    statutTexte: "Stage CodeAlpha",
    emoji: "⚙️",
    couleur: "#FEBC2E",
    image: "assets/img/projets/jenkins.webp",
    resume:
      "Mise en place d'un contrôleur Jenkins et d'un agent distant dans deux conteneurs reliés par un réseau Docker privé et communiquant par WebSocket. Les jobs de build s'exécutent sur l'agent, et le secret de l'agent reste hors du code grâce à un fichier .env.",
    resultat: "Des builds exécutés à distance sur un agent dédié, sans aucun secret dans le dépôt",
    technos: ["Jenkins", "Docker Compose", "WebSocket", "Java 21", "CI/CD"],
    github: "https://github.com/Meite76/CodeAlpha_Jenkins_Remoting",
    demo: "",
  },
  {
    titre: "Dashboard de pilotage et assistant IA pour LADILI",
    categorie: "data-science",
    statut: "prod",
    statutTexte: "En production",
    emoji: "📊",
    couleur: "#6E8BFF",
    image: "",
    resume:
      "Tableau de bord interne pour suivre la performance globale de l'entreprise, alimenté par des formulaires conçus pour chaque pôle afin de collecter et de structurer les informations sur les différents travaux. J'y ai intégré un LLM Mistral, téléchargé depuis Hugging Face et configuré comme un expert en communication événementielle, qui guide l'équipe dans les différentes tâches à réaliser.",
    resultat: "En production auprès des équipes : un suivi centralisé de l'activité et un assistant IA métier",
    technos: ["Python", "Streamlit", "Mistral", "Hugging Face", "LLM", "Nettoyage de données"],
    github: "",
    demo: "",
  },
];

/* ---------------- EXPÉRIENCES ---------------- */
export const experiences = [
  {
    poste: "Stagiaire Data & IA",
    entreprise: "LADILI Consulting",
    lieu: "Abidjan",
    date: "2026 — Aujourd'hui",   // TODO : mois de début, ex. "05/2026 — Aujourd'hui"
    realisations: [
      "Conception et développement de solutions Data et Business Intelligence pour les différents départements de l'entreprise",
      "Participation à la conception d'une plateforme de valorisation des données pour les secteurs pétrolier et énergétique",
      "Mise en place d'une veille stratégique et de tableaux de bord pour 6 grands clients : centralisation, nettoyage et analyse de données issues de sources multiples (médias, réseaux sociaux, Google Alerts)",
      "Développement d'un système de détection et de comptage de l'affluence par Computer Vision et IA, dans le cadre des 30 ans de la BRVM et des 50 ans de CODIVAL",
    ],
    technos: ["Power Automate", "Excel", "Data Viz", "Computer Vision", "Claude", "ChatGPT", "Prompt Engineering", "Automatisation"],
  },
  {
    poste: "Stagiaire",   // TODO : intitulé exact du stage
    entreprise: "InAmigos Foundation",
    lieu: "À distance",
    date: "TODO",         // TODO : dates
    realisations: [
      "Exploration et utilisation d'outils d'intelligence artificielle pour répondre aux besoins concrets d'une organisation à but non lucratif",
      "Réalisation de tâches pratiques autour de l'IA, de l'analyse et de la production de contenus",
      "Participation à des projets visant à appliquer l'IA à des problématiques de communication et d'impact social",
    ],
    technos: ["ChatGPT", "IA générative", "Prompt Engineering", "Outils IA"],
  },
  {
    poste: "Stagiaire DevOps",
    entreprise: "CodeAlpha",
    lieu: "À distance",
    date: "TODO",         // TODO : dates, ex. "09/2026 — 10/2026"
    realisations: [
      "Conteneurisation d'un serveur web Nginx avec Docker et Docker Compose, avec health check et suivi des logs",
      "Mise en place de Jenkins Remoting : contrôleur et agent distant reliés par WebSocket dans un réseau Docker",
      "Gestion des secrets hors du dépôt Git (fichiers .env) et documentation complète des projets",
    ],
    technos: ["Docker", "Docker Compose", "Nginx", "Jenkins", "Git"],
  },
];

/* ---------------- COMPÉTENCES (bento) ----------------
   taille : "large" (moitié de la largeur) | "moyenne" (un tiers)
   Astuce : sur une même ligne, 2 "large" ou 3 "moyenne".
*/
export const competences = [
  { titre: "Mathématiques & statistiques", sous: "Fondements", icone: "📐", taille: "large",
    outils: ["Probabilités", "Lois discrètes et continues", "Statistique descriptive", "Statistique inférentielle", "Algèbre", "Optimisation", "Analyse numérique"] },
  { titre: "Développement web", sous: "Sites web de A à Z", icone: "🌐", taille: "large",
    outils: ["HTML", "CSS", "JavaScript", "Django", "PHP", "Algorithmique"] },
  { titre: "Data Engineering", sous: "Pipelines & Big Data", icone: "🛠️", taille: "large",
    outils: ["Airflow", "dbt", "Spark", "Hadoop", "Kafka", "SQL", "Docker"] },
  { titre: "IA & Machine Learning", sous: "Modèles & production", icone: "🤖", taille: "large",
    outils: ["Supervisé", "Non supervisé", "Deep Learning", "NLP", "Computer Vision", "GNN"] },
  { titre: "Langages", sous: "Programmation", icone: "💻", taille: "moyenne",
    outils: ["Python", "R", "SQL", "Java", "PHP", "VBA"] },
  { titre: "Bases de données", sous: "Relationnel & NoSQL", icone: "🗄️", taille: "moyenne",
    outils: ["PostgreSQL", "MongoDB", "Neo4j", "SQL"] },
  { titre: "Data Visualisation", sous: "BI & décision", icone: "📊", taille: "moyenne",
    outils: ["Power BI", "Tableau", "Superset", "Kibana", "Streamlit", "Excel"] },
  { titre: "Cloud & DevOps", sous: "Déploiement", icone: "☁️", taille: "large",
    outils: ["AWS", "Azure", "Docker", "Kubernetes", "Jenkins", "Git", "GitHub"] },
  { titre: "IA générative", sous: "Outils & usages", icone: "✨", taille: "large",
    outils: ["Claude", "ChatGPT", "Gemini", "Mistral", "Hugging Face", "Prompt Engineering"] },
  { titre: "Communication & événementiel", sous: "Outils métier", icone: "📣", taille: "moyenne",
    outils: ["Eventdrive", "Odoo", "Communication"] },
  { titre: "Méthodes", sous: "Façon de travailler", icone: "🧭", taille: "moyenne",
    outils: ["Analyse du besoin", "Automatisation", "Documentation", "Travail en équipe", "Travail sous pression", "Adaptabilité"] },
  { titre: "Créativité & transmission", sous: "Ce qui m'anime", icone: "💡", taille: "moyenne",
    outils: ["Solutions à impact", "IA au service du quotidien", "Goût de l'enseignement"] },
];

/* Technologies du bandeau qui défile */
export const bandeau = [
  "Python", "SQL", "Apache Spark", "Airflow", "dbt", "Kafka", "Docker", "Kubernetes",
  "AWS", "Power BI", "PostgreSQL", "MongoDB", "Neo4j", "Deep Learning", "NLP", "LLM", "Computer Vision",
];

/* ---------------- CERTIFICATIONS ----------------
   date  : date d'obtention · id : numéro du certificat
   image : capture du certificat (cliquable sur le site) ou "" si tu n'en as pas encore
   type  : "certification" ou "cours" (attestation de réussite d'un cours)
*/
export const certifications = [
  { nom: "Data Engineer", organisme: "DataCamp", logo: "datacamp", type: "certification",
    date: "21/12/2025", id: "DE0012326816486", image: "assets/img/certifs/data-engineer.webp", lien: "" },
  { nom: "Associate Data Engineer", organisme: "DataCamp", logo: "datacamp", type: "certification",
    date: "15/11/2025", id: "DEA0018830137517", image: "assets/img/certifs/associate-data-engineer.webp", lien: "" },
  { nom: "AI Engineer for Data Scientists Associate", organisme: "DataCamp", logo: "datacamp", type: "certification",
    date: "25/09/2025", id: "AEDS0019240978764", image: "assets/img/certifs/ai-engineer-data-scientists.webp", lien: "" },
  { nom: "Understanding ChatGPT", organisme: "DataCamp", logo: "datacamp", type: "cours",
    date: "24/09/2025", id: "UCG0018676048004", image: "assets/img/certifs/understanding-chatgpt.webp", lien: "" },
  // TODO : envoie les certificats suivants pour ajouter date, numéro et image
  { nom: "Data Scientist", organisme: "DataCamp", logo: "datacamp", type: "certification",
    date: "", id: "", image: "", lien: "" },
  { nom: "SQL Associate", organisme: "DataCamp", logo: "datacamp", type: "certification",
    date: "", id: "", image: "", lien: "" },
  { nom: "Cloud Practitioner (CLF-C02)", organisme: "Amazon Web Services", logo: "aws", type: "certification",
    date: "", id: "", image: "", lien: "" },
];
