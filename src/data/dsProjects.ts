// =============================================================
//  PROJETS DATA SCIENCE — contenu de la page /portfolio
//  Tout est éditable ici : textes, stacks, modèles, liens.
// =============================================================

export interface DsModel {
  name: string;
  metric: string;
  value: string;
  baseline?: boolean;
}

export interface DsProject {
  id: string;
  /** Sert aux filtres de la page : projets ML vs Data Engineering. */
  category: "ml" | "engineering";
  /** Chiffre mis en avant sur la tuile du listing. Optionnel. */
  highlight?: { value: string; label: string };
  /** Page dédiée. Si absent, la tuile ouvre une pop-up. */
  detailUrl?: string;
  index: string;
  title: string;
  short: string;      // libellé court pour le menu de navigation
  pitch: string;
  period: string;
  type: string;
  context: string;
  approach: string;
  impact: string;
  stack: string[];
  models?: DsModel[];
  keywords: string[];
  codeUrl: string;
  pdfUrl?: string;
}

export const dsProjects: DsProject[] = [
  {
    id: "phishing",
    highlight: { value: "3", label: "feature configurations compared" },
    category: "ml",
    index: "01",
    title: "Phishing URL Detection",
    short: "Phishing URL",
    pitch: "A classifier that flags malicious URLs on the PhiUSIIL dataset, and a lesson in spotting data leakage.",
    period: "2026",
    type: "Machine Learning · Cybersecurity",
    context:
      "Phishing detection looks easy until you inspect the features. On this dataset, some columns quietly encode the answer, so a naive model reaches near-perfect scores that would collapse in production.",
    approach:
      "In a team of four, we tested every feature on its own, removed the one that gave the answer away (URLSimilarityIndex, AUC 0.996), then compared three feature sets, from everything available down to a strict URL-only version without the HTTPS and domain-reputation shortcuts. Each model was tested on web domains it had never seen.",
    impact:
      "With every feature, all models look perfect, and that is the warning sign. On the strict version, XGBoost still reaches an F1 of 0.994 while logistic regression drops from 0.996 to 0.924. The report explains which features to distrust, and why the result still needs testing on another dataset.",
    stack: ["Python", "scikit-learn", "XGBoost", "Pandas", "Matplotlib", "Jupyter"],
    // Vrais scores : F1 phishing sur le jeu de test, configuration « URL strict »,
    // découpage par domaine (notebook, section 9 ; rapport, section 4.2).
    models: [
      { name: "Logistic Regression", metric: "F1", value: "0.924" },
      { name: "Random Forest", metric: "F1", value: "0.986" },
      { name: "XGBoost", metric: "F1", value: "0.994" },
    ],
    keywords: ["Classification", "Data leakage", "Feature engineering", "Cross-validation", "Cybersecurity"],
    codeUrl: "/projects/phishing-code.html",
    pdfUrl: "/projects/phishing-report.pdf",
  },
  {
    id: "social-media",
    highlight: { value: "23,678", label: "users analysed" },
    category: "ml",
    index: "02",
    title: "Social Media & Mental Health",
    short: "Social Media",
    pitch: "Which habits go with poorer self-reported mental health? Four models compared on 23,678 synthetic user records.",
    period: "2026",
    type: "Machine Learning · Classification",
    context:
      "Screen time is easy to blame, but is it the time, the platform or the reason people log on that matters? The dataset is synthetic, so the findings show a direction, not a medical fact.",
    approach:
      "In a team of five, we removed 1,322 implausible records, then compared logistic regression, a decision tree, a random forest and KNN on three feature sets: 12 models in total, scored with repeated stratified cross-validation. F1 came first, because about 69% of users report no negative impact.",
    impact:
      "Daily screen time was the strongest signal, followed by sleep and addiction level. Platform and purpose added very little. The best F1 is about 0.60, so the model is modest, and we chose the decision tree because its rules can be explained to anyone.",
    stack: ["Python", "Pandas", "scikit-learn", "statsmodels", "Seaborn"],
    // Vrais scores : F1 en validation croisée, meilleure configuration de chaque
    // modèle (rapport, tableau 1).
    models: [
      { name: "Random Forest", metric: "F1", value: "0.602" },
      { name: "Decision Tree (selected)", metric: "F1", value: "0.602" },
      { name: "Logistic Regression", metric: "F1", value: "0.589" },
      { name: "KNN", metric: "F1", value: "0.481" },
    ],
    keywords: ["Classification", "Imbalanced data", "Cross-validation", "Feature importance", "Interpretability"],
    codeUrl: "/projects/social-media-code.html",
    pdfUrl: "/projects/social-media-report.pdf",
  },
  {
    id: "marketing",
    highlight: { value: "5.7×", label: "campaign efficiency lift" },
    category: "ml",
    index: "03",
    title: "Marketing Campaign Targeting",
    short: "Marketing Campaign",
    pitch: "Ranking prospects in a telecom campaign so the calls go to the people most likely to subscribe.",
    period: "2025",
    type: "Machine Learning · Marketing Analytics",
    context:
      "Only 1 client in 9 subscribes, so a model that always answers “no” is already 88.7% accurate, and completely useless. On top of that, call duration leaks the outcome: you only know it once the call is over.",
    approach:
      "I checked multicollinearity (VIF), log-transformed the skewed predictors, then built two model families: pre-contact models that exclude the leaking duration, and full models kept only as a benchmark. Each was tuned with GridSearchCV on PR-AUC over stratified 5-fold CV, against dummy baselines.",
    impact:
      "Contacting only the top 5% of prospects ranked by the model captures 266 of the 927 subscribers: a 65% hit rate against an 11.3% baseline, roughly a 5.7× lift on campaign efficiency. The macro-economic context (euribor3m) turned out to dominate the decision.",
    stack: ["Python", "scikit-learn", "statsmodels", "Pandas", "NumPy", "Seaborn"],
    // ✅ Métriques réelles issues du notebook (PR-AUC en CV stratifiée 5-fold)
    models: [
      { name: "Logistic Regression (balanced)", metric: "PR-AUC", value: "0.435" },
      { name: "Random Forest", metric: "PR-AUC", value: "0.456" },
      { name: "HistGradientBoosting", metric: "PR-AUC", value: "0.466" },
      { name: "Dummy (majority class)", metric: "PR-AUC", value: "0.113", baseline: true },
    ],
    keywords: ["Imbalanced classification", "PR-AUC", "Data leakage", "GridSearchCV", "Top-K targeting", "Feature importance"],
    // Notebook exporté en HTML (lisible directement dans le navigateur, avec
    // les graphiques) + rapport PDF. Fichiers dans public/projects/.
    codeUrl: "/projects/marketing-campaign-code.html",
    pdfUrl: "/projects/marketing-campaign-report.pdf",
  },
  {
    id: "data-warehouse",
    detailUrl: "/projects/data-warehouse",
    highlight: { value: "2", label: "source systems unified" },
    category: "engineering",
    index: "04",
    title: "SQL Data Warehouse",
    short: "Data Warehouse",
    pitch: "Turning raw CRM and ERP exports into an analytics-ready star schema, through a Bronze/Silver/Gold pipeline.",
    period: "2026",
    type: "Data Engineering · Data Warehousing",
    context:
      "Sales, customer and product data lived in two disconnected systems, a CRM and an ERP, with overlapping keys and inconsistent formats. Answering a simple business question meant reconciling exports by hand every time.",
    approach:
      "I built a layered warehouse in PostgreSQL: a Bronze layer that lands the raw exports untouched, a Silver layer that cleans, types and reconciles keys across both systems, and a Gold layer modelled as a star schema with fact and dimension tables ready for analysis.",
    impact:
      "Business questions on customer behaviour, product performance and sales trends now come down to a single SQL query against the Gold layer, instead of a manual reconciliation.",
    stack: ["PostgreSQL", "SQL", "DBeaver", "Git", "Draw.io"],
    keywords: ["Data Warehousing", "ETL", "Medallion Architecture", "Dimensional Modeling", "Star Schema", "Data Cleaning"],
    codeUrl: "https://github.com/alizeemrchd22/sql-data-warehouse-project",
  },
  {
    id: "data-lake",
    highlight: { value: "2.6M", label: "rows processed" },
    category: "engineering",
    index: "05",
    title: "YouTube Trending Data Lake",
    short: "Data Lake",
    pitch: "Building a queryable data lake over 2.6M YouTube trending records spread across 10 countries, in CSV and JSON.",
    period: "2026",
    type: "Data Engineering · Data Lake",
    context:
      "Ten countries, two incompatible formats: daily trending videos as CSV, category labels as JSON, all sitting in cloud storage. The country was not even a column, it was buried in the filename. Nothing could be queried as-is.",
    approach:
      "I layered the pipeline in Snowflake: external tables read the files straight from the Azure stage without duplicating them, materialized tables type the data and recover the country from the filename (LATERAL FLATTEN unfolds the nested JSON), and a final table joins both sides on country and category. Cleaning then handled orphan categories, a broken video_id and near-duplicate rows resolved with ROW_NUMBER.",
    impact:
      "2,667,041 raw rows became 2,597,494 trustworthy ones. The single final table answers questions the raw files could not: category concentration per country, how long a video stays trending, and which channels dominate each category.",
    stack: ["Snowflake", "SQL", "Azure Blob Storage", "CSV", "JSON"],
    keywords: ["Data Lake", "External Tables", "Semi-structured JSON", "Deduplication", "Data Quality", "Window Functions"],
    codeUrl: "/projects/data-lake-sql.html",
    pdfUrl: "/projects/data-lake-report.pdf",
  },
];

// Récapitulatif des outils, par famille (section claire en bas de page).
// Volontairement resserré : seulement ce sur quoi Alizée a réellement travaillé.
export const toolbox = [
  { label: "Languages & Databases", items: ["Python", "SQL", "PostgreSQL", "Snowflake"] },
  { label: "Modelling", items: ["Logistic Regression", "Decision Tree", "Random Forest", "XGBoost", "HistGradientBoosting", "KNN"] },
  { label: "Data & Stats", items: ["Pandas", "NumPy", "scikit-learn", "statsmodels", "SciPy"] },
  { label: "Workflow", items: ["Jupyter", "Git", "DBeaver", "VS Code", "Agile"] },
];
