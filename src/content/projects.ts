import type { Entry } from "./types";

export const projects: Entry[] = [
  {
    title: "Master's Thesis: Multivariate Time Series Forecasting Comparison",
    summary: "Benchmark of classical, ML and deep learning forecasters on gold, electricity and retail data.",
    tags: ["Time series", "PyTorch", "Transformers", "GNN"],
    bullets: [
      "Compared multiple time series forecasting techniques across diverse datasets (gold price, household electricity consumption, and retail sales), including Naive, ARIMA, SARIMAX, LightGBM, LSTM, TCN, N-BEATS, Prophet, PatchTST, GCN, GAT, FEAT, and GPT4TS (subject to change).",
      "Combined widely used models (e.g., SARIMAX, LightGBM) with recent state-of-the-art methods from research papers, tested on datasets with different characteristics such as noisy signals (gold prices) and highly seasonal patterns (electricity consumption).",
      "Focused on programming, state-of-the-art deep learning (CNN, GNN, RNN, Transformers, and foundational models), while evaluating key trade-offs: predictive performance (metrics), model interpretability, implementation complexity, and computational efficiency.",
    ],
    repoUrl: "https://github.com/llorenscapotorres/Time-Series-Comparision-Models",
  },
  {
    title: "TensorFlow",
    summary: "FNNs, CNNs, transfer learning and N-BEATS built from scratch in TensorFlow.",
    tags: ["TensorFlow", "CNN", "Transfer learning", "N-BEATS"],
    meta: "May 2025",
    bullets: [
      "Built a Feed-Forward Neural Network from scratch with TensorFlow to predict insurance charges on a public dataset.",
      "Developed a Convolutional Neural Network from scratch to classify food images (sushi, steak, pizza), applying multiple data augmentation techniques to improve prediction accuracy.",
      "Applied Transfer Learning and Fine-Tuning on three well-known pretrained models (ResNet50, EfficientNetB0, MobileNetV2) on ImageNet for image classification tasks.",
      "Implemented both a basic FNN architecture and a state-of-the-art N-BEATS model from scratch in TensorFlow to forecast Bitcoin price.",
    ],
    repoUrl: "https://github.com/llorenscapotorres/TensorFlow",
  },
  {
    title: "Reinforcement Learning",
    summary: "Core RL algorithms implemented from scratch with NumPy across classic environments.",
    tags: ["NumPy", "Q-Learning", "SARSA", "Monte Carlo"],
    meta: "May 2025",
    bullets: [
      "Implemented from scratch several Reinforcement Learning algorithms in Python using only NumPy, including Bandit Algorithms, Dynamic Programming, Monte Carlo Simulations, SARSA, Q-Learning, and Double Q-Learning.",
      "Integrated these algorithms into multiple learning environments for agents, such as K-Bandit, Static Gridworld, Windy Gridworld, Icy Gridworld, Racetrack, Jack's Car Rental, Blackjack, and Hill Climbing.",
    ],
    repoUrl: "https://github.com/llorenscapotorres/Reinforcement-Learning",
  },
  {
    title: "Anomaly Detection: MVTec & Time Series",
    summary: "Autoencoder-based defect detection on images plus anomaly detection on time series.",
    tags: ["Autoencoder", "ResNet", "MVTec", "Time series"],
    meta: "2025",
    bullets: [
      "Applied autoencoder-based anomaly detection on the MVTec Carpet dataset (industrial benchmark), using both a simple autoencoder with L2 loss and a ResNet feature-extractor autoencoder to detect fabric defects at pixel level.",
      "Implemented time series anomaly detection techniques for identifying abnormal patterns in sequential data, complementing the image-based approach with a temporal perspective.",
    ],
    repoUrl: "https://github.com/llorenscapotorres/Anomaly_Detection",
  },
  {
    title: "Data Generation: Diffusion Models",
    summary: "DDPMs from first principles up to latent, text-conditioned and ControlNet generation.",
    tags: ["Diffusion", "DDPM", "ControlNet", "PyTorch"],
    meta: "2025",
    bullets: [
      "Explored denoising diffusion probabilistic models (DDPMs) from first principles, implementing the forward diffusion process and reverse denoising on MNIST, followed by high-resolution generation on CelebA faces.",
      "Built progressively more advanced variants: latent diffusion, text-conditioned generation, and ControlNet for controlled image synthesis with spatial conditioning inputs.",
    ],
    repoUrl: "https://github.com/llorenscapotorres/Data_Generation",
  },
  {
    title: "Machine Learning Basics with Python",
    summary: "Supervised, unsupervised learning and data preprocessing with scikit-learn.",
    tags: ["scikit-learn", "pandas", "XGBoost", "PCA"],
    meta: "Sep 2022 – Jan 2023",
    bullets: [
      "Trained multiple supervised regression models (Linear Regression, LASSO, Ridge, SVM for regression, Decision Trees) on structured datasets (Iris, Boston Housing) using pandas and scikit-learn.",
      "Applied supervised classification techniques such as K-Nearest Neighbors, Logistic Regression, SVM, Decision Trees, Random Forests, and XGBoost on the same datasets.",
      "Implemented unsupervised learning methods, including Principal Component Analysis (PCA), LDA, K-Means, DBSCAN, and Hierarchical Clustering.",
      "Performed comprehensive data preprocessing and cleaning, including SMOTE for imbalanced datasets, MICE for missing value imputation, one-hot encoding for categorical variables, scaling and normalization (MinMax, StandardScaler), train-test splitting, and cross-validation strategies.",
    ],
    repoUrl: "https://github.com/llorenscapotorres/MachineLearning-with-Python",
  },
  {
    title: "JavaVanilla",
    summary: "Core Java practice: OOP, collections and small apps, plus a Spring Boot module.",
    tags: ["Java", "OOP", "Spring Boot"],
    bullets: [
      "Core-Java practice repository covering OOP fundamentals: inheritance, interfaces, abstract classes, and method overloading.",
      "Practiced collections, arrays, and package structuring in plain Java, without any framework layered on top.",
      "Built several small practice applications end-to-end: a wholesale warehouse manager, a greengrocer store manager, a flight finder, a product catalog, a purchase-order app, an invoicing app, and a mammal-classification exercise.",
      "Includes a Spring Boot web module, bridging plain-Java fundamentals with framework-based web development.",
    ],
    repoUrl: "https://github.com/llorenscapotorres/JavaVanilla",
  },
];
