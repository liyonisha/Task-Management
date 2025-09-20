
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import auth,todos  

app = FastAPI(title="Todo App API")

origins = [
    "http://localhost:3000",
    "http://127.0.0.1:8000"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins, 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(auth.router, prefix="/auth", tags=["auth"])
app.include_router(todos.router, prefix="/todos", tags=["todos"])

@app.get("/")
def root():
    return {"message": "API is running"}
