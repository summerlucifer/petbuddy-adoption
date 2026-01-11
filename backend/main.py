from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import List
from database import supabase
from models import Pet, AdoptionApplication

app = FastAPI()

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify the frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Pet Adoption API is running"}

@app.get("/api/pets", response_model=List[Pet])
def get_pets() -> List[Pet]:
    response = supabase.table("pets").select("*").execute()
    # Supabase returns data in response.data
    # Note: 'shelter' is a JSONB column in Supabase, so it matches the dict structure in Python
    return response.data

@app.get("/api/pets/{pet_id}", response_model=Pet)
def get_pet(pet_id: str):
    response = supabase.table("pets").select("*").eq("id", pet_id).execute()
    if not response.data:
        raise HTTPException(status_code=404, detail="Pet not found")
    return response.data[0]

@app.post("/api/adoptions")
def create_adoption_application(application: AdoptionApplication):
    # Depending on requirements, we could save this to a separate 'adoptions' table
    # For now, we'll just log it or simulate success
    data = application.dict()
    # In a real app: response = supabase.table("adoptions").insert(data).execute()
    return {"message": "Application received", "data": data}
