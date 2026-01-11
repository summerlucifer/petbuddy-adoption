from typing import List, Optional, Literal
from pydantic import BaseModel

class Shelter(BaseModel):
    name: str
    logo: str
    note: Optional[str] = None

class Pet(BaseModel):
    id: str  # We might want to use UUIDs from Supabase, but for now we'll stick to string IDs to match frontend.
    name: str
    species: Literal['dog', 'cat', 'rabbit', 'other']
    age: str
    distance: str
    image: str
    breed: Optional[str] = None
    gender: Optional[Literal['Male', 'Female']] = None
    weight: Optional[str] = None
    location: str
    status: Literal['available', 'adopted', 'pending']
    tags: List[str]
    description: str
    shelter: Shelter
    themeColor: Literal['green', 'orange']

class AdoptionApplication(BaseModel):
    pet_id: str
    applicant_name: str
    email: str
    message: str
