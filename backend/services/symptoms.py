# Define symptom equivalences
equivalent_symptoms = {
    "fever": ["fever"],
    "fatigue/tiredness": ["tiredness", "fatigue"],
    "pain": ["pain", "burning pain", "nerve pain", "painful swelling"],

    "burning/itching": ["itching", "burning"],

    "sores": ["sores"],
    "crusting": ["crusting"],
    "swelling/inflammation": ["swelling", "painful swelling", "inflammation"],
    "blisters": ["blisters", "fluid-filled blisters"],
    "warm skin": ["warm skin"],

    "redness": ["redness", "red ring-shaped patch"],
    "thread/ring like pattern": ["red ring-shaped patch", "red lines on skin"],
    "skin texture changes": ["peeling skin", "scaly skin", "cracks"],
    "nail changes": ["thickened nails", "nail discoloration", "brittle nails"],
    "bad odor": ["bad odor"],
}

def normalize_symptom(symptom: str) -> str:
    for key, values in equivalent_symptoms.items():
        if symptom in values:
            return key
    return symptom


# Disease symptom mapping
RAW_SYMPTOM_MAPPING = {
    "Cellulitis": ["redness", "swelling", "warm skin", "pain", "fever"],
    "Impetigo": ["sores", "itching", "blisters", "crusting"],
    "Ringworm": ["red ring-shaped patch", "itching", "scaly skin", "inflammation"],
    "Cutaneous-larva-migrans": ["itching", "red lines on skin", "painful swelling"],
    "Chickenpox": ["fever", "tiredness", "itching", "fluid-filled blisters"],
    "Shingles": ["burning pain", "itching", "blisters", "nerve pain"],
    "Athlete-foot": ["itching", "cracks", "burning", "peeling skin", "blisters"],
    "Nail-fungus": ["thickened nails", "nail discoloration", "brittle nails", "bad odor"],
}

# Normalize disease symptoms
SYMPTOM_MAPPING = {
    disease: list(set(normalize_symptom(symptom) for symptom in symptoms))
    for disease, symptoms in RAW_SYMPTOM_MAPPING.items()
}

# Store pending symptom checks (per request lifecycle)
pending_symptom_check = {}


def confirm_disease_with_symptoms(top_3_predictions):
    if not top_3_predictions:
        return {}

    disease_keys = [disease for disease, _ in top_3_predictions]

    unique_symptoms = set()
    for disease in disease_keys:
        if disease in SYMPTOM_MAPPING:
            unique_symptoms.update(SYMPTOM_MAPPING[disease])

    questions = {symptom: f"Do you have {symptom}?" for symptom in unique_symptoms}

    pending_symptom_check.clear()
    pending_symptom_check["diseases"] = disease_keys

    return questions


def process_user_responses(answers):
    if "diseases" not in pending_symptom_check:
        return "Unknown", "Out of Class"

    symptom_scores = {disease: 0 for disease in pending_symptom_check["diseases"]}

    for disease in pending_symptom_check["diseases"]:
        for symptom in SYMPTOM_MAPPING.get(disease, []):
            if answers.get(symptom) == "1":
                symptom_scores[disease] += 1

    confirmed_disease = max(symptom_scores, key=symptom_scores.get)
    total_symptoms = len(SYMPTOM_MAPPING.get(confirmed_disease, []))

    if total_symptoms == 0:
        return confirmed_disease, "Out of Class"

    severity_percentage = symptom_scores[confirmed_disease] / total_symptoms

    if severity_percentage < 0.25:
        severity = "Out of Class"
    elif severity_percentage <= 0.50:
        severity = "Mild"
    elif severity_percentage < 0.75:
        severity = "Moderate"
    else:
        severity = "Severe"

    return confirmed_disease, severity
