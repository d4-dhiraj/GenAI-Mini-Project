from pathlib import Path
import csv

import joblib
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import Ridge
from sklearn.pipeline import Pipeline

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
MODEL_PATH = BASE_DIR / "match_score_model.joblib"
MATCHING_DATASET = DATA_DIR / "resume_job_matching_dataset_1200.csv"


def load_training_rows():
    with MATCHING_DATASET.open(newline="", encoding="utf-8-sig") as file:
        rows = list(csv.DictReader(file))

    if not rows:
        raise ValueError(f"No training rows found in {MATCHING_DATASET}")

    required_columns = {"resume_text", "job_description", "match_score"}
    missing_columns = required_columns - set(rows[0])
    if missing_columns:
        raise ValueError(f"Missing columns in matching dataset: {sorted(missing_columns)}")

    texts = [f"{row['resume_text']} [JOB] {row['job_description']}" for row in rows]
    scores = [float(row["match_score"]) for row in rows]

    if any(score < 0 or score > 1 for score in scores):
        raise ValueError("match_score values must be between 0 and 1")

    return texts, scores


def train_model():
    texts, scores = load_training_rows()
    model = Pipeline(
        [
            (
                "tfidf",
                TfidfVectorizer(
                    lowercase=True,
                    strip_accents="unicode",
                    ngram_range=(1, 2),
                    min_df=1,
                    sublinear_tf=True,
                ),
            ),
            ("regressor", Ridge(alpha=1.0)),
        ]
    )
    model.fit(texts, scores)
    joblib.dump(model, MODEL_PATH)
    return model


if __name__ == "__main__":
    train_model()
    print(f"Saved trained match-score model to {MODEL_PATH}")
