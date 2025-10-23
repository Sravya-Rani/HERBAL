from pydantic import BaseModel

class HerbResponse(BaseModel):
    name: str
    scientific_name: str
    use: str
