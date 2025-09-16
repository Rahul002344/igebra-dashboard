# Igebra.ai — Cognitive Skills & Student Performance Dashboard (Ready-to-run)

## What is included
- `dataset/` — generator script that creates a realistic synthetic dataset and writes `students.csv` and `dashboard/public/data/students.json`.
- `notebook/` — a Jupyter notebook (analysis.ipynb) with EDA and ML workflow (cells ready to run).
- `dashboard/` — Next.js + Tailwind dashboard (frontend only) with interactive charts and a student table.
- `requirements.txt` and simple instructions to run locally in VS Code.

## Quick start (Windows / VS Code)
1. Open the project folder in VS Code.
2. Create and activate a Python virtual environment:
```powershell
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

3. Generate dataset (this will create dataset/students.csv and dashboard/public/data/students.json):
```powershell
python dataset/generate_synthetic.py
```

4. Open `notebook/analysis.ipynb` in VS Code (Jupyter extension) and run cells to see analysis.

5. Run the dashboard:
```powershell
cd dashboard
npm install
npm run dev
# open http://localhost:3000
```

Notes:
- The dashboard reads `public/data/students.json` and will load instantly.
- To deploy: push to GitHub and import the `dashboard/` folder into Vercel for one-click deployment.
