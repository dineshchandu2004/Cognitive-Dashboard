# Cognitive Skills & Student Performance Dashboard

## Project Overview
This project analyzes cognitive skills (comprehension, attention, focus, retention) and their relation to student performance.  
It includes a machine learning model to predict assessment scores and clusters students into learning personas.  
A Next.js dashboard visualizes insights.

## Deliverables
- `analysis.ipynb` → Jupyter Notebook (EDA, ML, Clustering)
- `students.csv` → Synthetic dataset
- `students_processed.csv` → Processed dataset with personas
- `student-dashboard/` → Next.js dashboard (charts + table + insights)

## How to Run

### 1. Run Analysis Notebook
```bash
jupyter notebook analysis.ipynb
```

### 2. Run Next.js Dashboard
```bash
cd student-dashboard
npm install
npm run dev
```

### 3. Deploy to Vercel
```bash
vercel --prod
```

## Key Findings
- Attention and focus correlate strongly with assessment score.
- Students cluster into 3 personas based on cognitive skills.
- Engagement time also influences performance.
