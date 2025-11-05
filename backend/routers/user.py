from fastapi import APIRouter, UploadFile, File, HTTPException
import shutil
import os
from services.herb_service import identify_herb
from schemas.herb_schema import HerbResponse

router = APIRouter(prefix="/user", tags=["User"])

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/upload", response_model=HerbResponse)
async def upload_image(file: UploadFile = File(...)):
<<<<<<< HEAD
=======
    # Save uploaded file temporarily
>>>>>>> 4656961 (herbalproject)
    file_path = os.path.join(UPLOAD_DIR, file.filename)
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

<<<<<<< HEAD
=======
    # Identify the herb
>>>>>>> 4656961 (herbalproject)
    herb_data = identify_herb(file_path)

    if not herb_data:
        raise HTTPException(status_code=400, detail="⚠️ Not a herb! Please try another image.")

<<<<<<< HEAD
    return HerbResponse(
        name=herb_data.get("name", ""),
        scientific_name=herb_data.get("scientific_name", ""),
        use=herb_data.get("use", "")
    )

@router.post("/predict", response_model=HerbResponse)
async def predict_image(file: UploadFile = File(...)):
    file_path = os.path.join(UPLOAD_DIR, file.filename)
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    herb_data = identify_herb(file_path)

    if not herb_data:
        raise HTTPException(status_code=400, detail="⚠️ Not a herb! Please try another image.")

    return HerbResponse(
        name=herb_data.get("name", ""),
        scientific_name=herb_data.get("scientific_name", ""),
        use=herb_data.get("use", "")
    )
=======
    return herb_data
>>>>>>> 4656961 (herbalproject)
