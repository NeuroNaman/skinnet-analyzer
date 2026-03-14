import torch
import torchvision.transforms as transforms
from PIL import Image
from io import BytesIO
import os

# Correct path to ML model (relative to backend/services/)
MODEL_PATH = "../ml/models/severity_model.pth"

if not os.path.exists(MODEL_PATH):
    raise FileNotFoundError(f"Severity model not found at {MODEL_PATH}")

# Load model on CPU
severity_model = torch.load(
    MODEL_PATH,
    map_location=torch.device("cpu")
)
severity_model.eval()


def preprocess_for_severity(image_bytes: bytes):
    image = Image.open(BytesIO(image_bytes)).convert("RGB")

    transform = transforms.Compose([
        transforms.Resize((224, 224)),
        transforms.ToTensor(),
    ])

    return transform(image).unsqueeze(0)


def estimate_severity(image_path: str, disease: str):
    if not os.path.exists(image_path):
        return "Unknown"

    try:
        with open(image_path, "rb") as f:
            image_bytes = f.read()

        image_tensor = preprocess_for_severity(image_bytes)

        with torch.no_grad():
            severity_score = float(severity_model(image_tensor).item())

    except Exception:
        return "Unknown"

    if severity_score < 0.3:
        return "Mild"
    elif severity_score < 0.7:
        return "Moderate"
    else:
        return "Severe"
