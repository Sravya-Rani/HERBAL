from pydantic import BaseModel

class HerbResponse(BaseModel):
<<<<<<< HEAD
    name: str
    scientific_name: str
    use: str
=======
    common_name: str
    scientific_name: str
    uses: str
>>>>>>> 4656961 (herbalproject)
