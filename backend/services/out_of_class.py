THRESHOLD = 0.4  # Confidence threshold


def detect_unknown_disease(top_3_predictions):
    if not top_3_predictions or not isinstance(top_3_predictions, list):
        return True

    try:
        _, highest_confidence = top_3_predictions[0]
    except (ValueError, TypeError, IndexError):
        return True

    return highest_confidence > THRESHOLD
