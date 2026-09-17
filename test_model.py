import os
import sys

import numpy as np
import torch
from torch import nn
from torchvision import models
from PIL import Image
import albumentations as A
from albumentations.pytorch import ToTensorV2


# -----------------------------
# Device
# -----------------------------
device = torch.device("cuda" if torch.cuda.is_available() else "cpu")


# -----------------------------
# Model
# -----------------------------
class PlantDiseaseModel(nn.Module):

    def __init__(self, classes=3):
        super(PlantDiseaseModel, self).__init__()

        self.model = models.resnet34(pretrained=True)

        # Freeze ResNet layers
        for parameter in self.model.parameters():
            parameter.requires_grad = False

        # Replace final layer
        in_features = self.model.fc.in_features

        self.model.fc = nn.Sequential(
            nn.Linear(
                in_features=in_features,
                out_features=classes
            ),
            nn.Softmax(dim=1)
        )

    def forward(self, image):
        return self.model(image)


# -----------------------------
# Create model
# -----------------------------
model = PlantDiseaseModel(classes=3)


# -----------------------------
# Load trained weights
# -----------------------------
model_path = os.path.join(os.getcwd(), "plant_disease_model.pth")
model.load_state_dict(
    torch.load(
        model_path,
        map_location=device,
        weights_only=True
    )
)

model.to(device)
model.eval()

print("Model loaded successfully!")


# -----------------------------
# Image preprocessing
# -----------------------------
transform = A.Compose([
    A.Resize(width=128, height=128),
    ToTensorV2()
])


# -----------------------------
# Classes
# -----------------------------
classes = [
    "Healthy",
    "Powdery",
    "Rust"
]


# -----------------------------
# Prediction function
# -----------------------------
def predict(image_path):

    image = Image.open(image_path).convert("RGB")
    image = np.array(image)

    image = transform(
        image=image
    )["image"]

    image = image.float() / 255.0

    image = image.unsqueeze(0)

    image = image.to(device)

    # No gradient required
    with torch.no_grad():

        prediction = model(image)

    probabilities = prediction[0]

    predicted_index = torch.argmax(probabilities).item()

    predicted_class = classes[predicted_index]

    confidence = probabilities[predicted_index].item()

    return predicted_class, confidence


def find_first_image(folder):
    for root, _, files in os.walk(folder):
        for file_name in sorted(files):
            if file_name.lower().endswith((".jpg", ".jpeg", ".png", ".bmp", ".webp")):
                return os.path.join(root, file_name)
    raise FileNotFoundError(f"No image files found in {folder}")


# -----------------------------
# Test
# -----------------------------
image_path = sys.argv[1] if len(sys.argv) > 1 else find_first_image("Dataset")

disease, confidence = predict(image_path)

print("Image:", image_path)
print("Disease:", disease)
print("Confidence:", round(confidence * 100, 2), "%")