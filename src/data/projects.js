export const projects = [
  {
    id: 1,
    title: 'M5 Retail Demand Forecasting System',
    description:
      'End-to-end MLOps system forecasting daily sales for 30,490 Walmart SKUs 28 days ahead. dbt + DuckDB feature pipeline with lag, rolling, and price features; global LightGBM model with Tweedie objective tuned via Optuna, beating the seasonal-naive baseline on WRMSSE; MLflow experiment tracking and model registry with Staging/Production aliases; FastAPI serving in Docker; Prefect orchestration tying the full pipeline together; Evidently drift monitoring with automated retraining when weekly error degrades. Streamlit dashboard with forecast vs actual, stockout-risk table, and price-elasticity what-if slider.',
    techStack: ['LightGBM', 'DuckDB', 'dbt', 'Prefect', 'MLflow', 'FastAPI', 'Docker', 'Evidently', 'Streamlit', 'Optuna'],
    githubUrl: 'https://github.com/ashrith1903',
    liveUrl: null,
  },
  {
    id: 2,
    title: 'Competitor Intelligence Pipeline',
    description:
      'End-to-end revenue estimation system using BAAI sentence transformers to semantically map competitor products. IQR-based spike detection cleans manipulated review data; a proxy revenue model reverse-engineered from internal signals surfaced missing product categories accounting for ~20% of competitor revenue.',
    techStack: ['Python', 'BigQuery', 'dbt', 'Looker', 'Sentence Transformers', 'LLM'],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 3,
    title: 'LLM-Powered SQL Agent with Self-Healing Query Execution',
    description:
      'Natural language to SQL agent using LangChain and GPT2-medium over a multi-table e-commerce database. Self-healing execution loop catches SQL runtime errors, passes the trace back to the LLM with a structured correction prompt, and retries autonomously — reducing query failure rate by 70% vs single-pass generation. MLflow logs token usage, latency, and accuracy against a 50-question ground-truth test set; a confidence scoring module routes low-confidence outputs to a human review queue before execution. Containerised with Docker Compose, exposing a Streamlit chat interface and live MLflow dashboard via a single command, with end-to-end inference under 3 seconds per query.',
    techStack: ['LangChain', 'GPT-2', 'MLflow', 'Docker', 'Streamlit'],
    githubUrl: 'https://github.com/ashrith1903',
    liveUrl: null,
  },
  {
    id: 4,
    title: 'Customer Churn Prediction with A/B Test-Driven Feature Validation',
    description:
      'End-to-end churn prediction pipeline using XGBoost and LightGBM with Optuna tuning on the Kaggle Telco dataset, achieving AUC-ROC of 0.84. SHAP explainability layer surfaces the top 3 churn drivers per customer — directly mirroring how retention teams consume churn scores in production. Rigorous A/B testing framework with upfront power analysis, two-proportion z-tests, and Mann-Whitney U tests validates whether engineered features (rolling engagement score, tenure-to-spend ratio) produce statistically significant lift. Deployed as a FastAPI + Docker REST API backed by a Streamlit dashboard that accepts a raw customer CSV and returns churn probabilities, SHAP explanations, and a prioritised risk intervention tier in under 2 seconds.',
    techStack: ['XGBoost', 'LightGBM', 'SHAP', 'Optuna', 'SciPy', 'Statsmodels', 'FastAPI', 'Docker', 'Streamlit'],
    githubUrl: 'https://github.com/ashrith1903',
    liveUrl: null,
  },
  {
    id: 5,
    title: 'TCN Anomaly Detection',
    description:
      'Temporal Convolutional Network for multivariate time-series anomaly detection, outperforming LSTM baseline by 14% F1 on NASA SMAP benchmark. Mixed-precision training, drift monitoring module, and real-time FastAPI scoring API.',
    techStack: ['TensorFlow', 'Keras Tuner', 'FastAPI', 'Docker'],
    githubUrl: 'https://github.com/ashrith1903',
    liveUrl: null,
  },
  {
    id: 6,
    title: 'SAM Skin Lesion Segmentation',
    description:
      "Fine-tuned Meta's Segment Anything Model with LoRA adapters on ISIC 2018, achieving 88.3% Dice score and outperforming U-Net by 6.2%. Includes Grad-CAM visualisation layer and test-time augmentation.",
    techStack: ['PyTorch', 'SAM', 'LoRA', 'FastAPI', 'Docker'],
    githubUrl: 'https://github.com/ashrith1903',
    liveUrl: null,
  },
  {
    id: 7,
    title: 'RAG Health Insurance Chatbot',
    description:
      'Document-grounded chatbot across multiple insurance brochures with source attribution via metadata tagging per chunk. Retrieval-Augmented Generation backed by FAISS vector store and Google PaLM as the generative layer.',
    techStack: ['LangChain', 'FAISS', 'HuggingFace', 'Google PaLM', 'PyPDF2'],
    githubUrl: 'https://github.com/ashrith1903',
    liveUrl: null,
  },
  {
    id: 8,
    title: 'Blood Report OCR Pipeline',
    description:
      'Automated diagnostic parameter extraction from scanned blood reports with abnormality flagging, achieving 95% extraction accuracy across 100 real hospital reports. Diagnostic centre classifier handles layout-agnostic extraction.',
    techStack: ['Tesseract OCR', 'OpenCV', 'Python'],
    githubUrl: 'https://github.com/ashrith1903',
    liveUrl: null,
  },
]
