import os
import torch
import torchvision.transforms as transforms
from PIL import Image

# IMPORTANT: allow full model unpickling (PyTorch >= 2.6)
from torch.serialization import add_safe_globals
import torchvision.models.efficientnet
import torchvision.models.resnet
import torchvision.models.mobilenetv2

# --------------------------------------------------
# Allow trusted model classes
# --------------------------------------------------
add_safe_globals([
    torchvision.models.efficientnet.EfficientNet,
    torchvision.models.resnet.ResNet,
    torchvision.models.mobilenetv2.MobileNetV2,
])

# --------------------------------------------------
# Device
# --------------------------------------------------
DEVICE = torch.device("cpu")

# --------------------------------------------------
# Resolve model paths safely
# --------------------------------------------------
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_DIR = os.path.join(BASE_DIR, "models")

def load_model(filename: str):
    path = os.path.join(MODEL_DIR, filename)
    if not os.path.exists(path):
        raise FileNotFoundError(f"Model not found: {path}")

    model = torch.load(
        path,
        map_location=DEVICE,
        weights_only=False  # REQUIRED for full model
    )
    model.eval()
    return model

# --------------------------------------------------
# Load models
# --------------------------------------------------
efficientnet = load_model("efficientnet.pth")
resnet = load_model("resnet.pth")
mobilenet = load_model("mobilenet.pth")

# --------------------------------------------------
# Class labels
# --------------------------------------------------
CLASSES = [
    "Cellulitis",
    "Impetigo",
    "Athlete-foot",
    "Nail-fungus",
    "Ringworm",
    "Cutaneous-larva-migrans",
    "Chickenpox",
    "Shingles",
]

# --------------------------------------------------
# Preprocessing
# --------------------------------------------------
_transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize(
        mean=[0.485, 0.456, 0.406],
        std=[0.229, 0.224, 0.225],
    ),
])

def preprocess_image(image: Image.Image):
    return _transform(image).unsqueeze(0)

# --------------------------------------------------
# Ensemble classification
# --------------------------------------------------
def ensemble_classify(img: Image.Image) -> list:
    image_tensor = preprocess_image(img).to(DEVICE)

    with torch.no_grad():
        out1 = efficientnet(image_tensor)
        out2 = resnet(image_tensor)
        out3 = mobilenet(image_tensor)

        final_output = (out1 + out2 + out3) / 3
        probs = torch.softmax(final_output, dim=1)[0].tolist()

    top_3_indices = sorted(
        range(len(probs)),
        key=lambda i: probs[i],
        reverse=True
    )[:3]

    return [(CLASSES[i], probs[i]) for i in top_3_indices]
