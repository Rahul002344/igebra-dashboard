import numpy as np
import pandas as pd
from faker import Faker
import json
import os

fake = Faker()
np.random.seed(42)

N = 300
students = []

for i in range(1, N+1):
    student_id = f"S{i:04d}"
    name = fake.name()
    class_name = np.random.choice(["A", "B", "C", "D"])
    comprehension = np.clip(np.random.normal(70, 12), 10, 100)
    attention = np.clip(np.random.normal(65, 15), 5, 100)
    focus = np.clip(np.random.normal(68, 13), 10, 100)
    retention = np.clip(np.random.normal(66, 14), 5, 100)
    engagement_time = np.clip(np.random.exponential(40), 1, 300)  # minutes
    assessment_score = (0.28*comprehension + 0.25*attention + 0.22*focus + 0.20*retention + np.random.normal(0, 6))
    assessment_score = np.clip(assessment_score, 0, 100)

    students.append({
        "student_id": student_id,
        "name": name,
        "class": class_name,
        "comprehension": round(float(comprehension), 2),
        "attention": round(float(attention), 2),
        "focus": round(float(focus), 2),
        "retention": round(float(retention), 2),
        "engagement_time": round(float(engagement_time), 2),
        "assessment_score": round(float(assessment_score), 2),
    })

df = pd.DataFrame(students)
os.makedirs('dataset', exist_ok=True)
df.to_csv('dataset/students.csv', index=False)

# also save JSON for dashboard
os.makedirs('dashboard/public/data', exist_ok=True)
with open('dashboard/public/data/students.json', 'w', encoding='utf-8') as f:
    json.dump(df.to_dict(orient='records'), f, indent=2)

print('Generated dataset: dataset/students.csv and dashboard/public/data/students.json')
