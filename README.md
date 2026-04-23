# 🚗 SUV Price Prediction using Machine Learning (MLOps Project)

![Python](https://img.shields.io/badge/Python-3.x-blue?style=flat-square&logo=python)
![Flask](https://img.shields.io/badge/Flask-API-green?style=flat-square&logo=flask)
![Scikit-learn](https://img.shields.io/badge/Scikit--learn-ML-orange?style=flat-square&logo=scikit-learn)
![MLOps](https://img.shields.io/badge/MLOps-Pipeline-yellow?style=flat-square)

## 📌 Project Overview

This project predicts the resale price of used SUV cars based on multiple features such as brand, model year, kilometers driven, fuel type, transmission, and vehicle condition. The system is built using Machine Learning and deployed as a Flask API.

## 🎯 Problem Statement

A college transport department wants to sell old SUV vehicles and needs a data-driven system to estimate fair market prices based on real-world used car listings.

## 🧠 Solution Approach

An end-to-end ML pipeline was built covering:

1. Data scraping from used car platforms
2. Data cleaning & preprocessing
3. Exploratory Data Analysis (EDA)
4. Feature engineering
5. Model training & evaluation
6. API deployment using Flask
7. Public access using ngrok

## 📊 Machine Learning Models Used

| Model | Notes |
|---|---|
| Linear Regression | Baseline |
| Ridge Regression | Regularized linear |
| Random Forest Regressor | Ensemble tree method |
| **Gradient Boosting Regressor** | ✅ Best model (highest R²) |

> Best model selected based on R² Score and MAE.

## ⚙️ Tech Stack

- **Language:** Python 🐍
- **Data:** Pandas, NumPy
- **ML:** Scikit-learn
- **Visualization:** Matplotlib, Seaborn
- **API:** Flask
- **Deployment:** Pyngrok (tunneling)
- **Serialization:** Joblib

## 📁 Project Structure

```
SUV_Cars/
│
├── app.py                  # Flask API
├── Prompt.py               # Feature engineering / logic
├── model.pkl               # Trained ML model
├── feature_names.pkl       # Feature list
├── enhanced_dataset.csv    # Dataset
├── X_train.csv
├── X_test.csv
├── y_train.csv
├── y_test.csv
└── README.md
```

## 🚀 API Endpoints

### 🔹 Health Check
```
GET /health
```

### 🔹 Single Prediction
```
POST /predict
```

### 🔹 Batch Prediction
```
POST /predict-batch
```

## 🌐 Deployment

The model is deployed using Flask and exposed publicly via ngrok.

```
https://your-ngrok-url.ngrok-free.app
```

## 📦 Installation

```bash
pip install flask pandas numpy scikit-learn joblib pyngrok
```

## ▶️ How to Run

**1. Start Flask server**
```bash
python app.py
```

**2. Start ngrok tunnel**
```python
ngrok.connect(5000)
```

## 📈 Results

- ✅ High accuracy regression model
- ✅ Real-time price prediction API
- ✅ End-to-end MLOps pipeline implemented

## 🧠 Key Learnings

- End-to-end ML pipeline development
- Model training & evaluation techniques
- API development using Flask
- Model deployment using ngrok
- Handling real-world dataset issues

## ⭐ Future Improvements

- [ ] Deploy on cloud (AWS / Render)
- [ ] Add frontend UI (Streamlit / React)
- [ ] Improve model accuracy with XGBoost
- [ ] Add authentication for API

## 👨‍💻 Author

**Mahathi Patak** — B.Tech CSE
**N. Aishwariya** — B.Tech CSE
**Charvi Parmar** — B.Tech CSE
**Alampuri Rohini** — B.Tech CSE

---

*If you found this helpful, give it a ⭐ on GitHub!*
