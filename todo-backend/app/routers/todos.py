from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app import crud, schemas, database, models
from app.routers import auth as auth_router

router = APIRouter()

def get_db():
    db = database.SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/", response_model=list[schemas.Todo])
def read_todos(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth_router.get_current_user)
):
    return crud.get_todos(db)


@router.get("/{todo_id}", response_model=schemas.Todo)
def get_todo_by_id(
    todo_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth_router.get_current_user)
):
    todo = crud.get_todo_by_id(db, todo_id)
    if not todo:
        raise HTTPException(status_code=404, detail="Todo not found")
    return todo

@router.post("/", response_model=schemas.Todo)
def create_new(
    todo: schemas.TodoCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth_router.get_current_user)
):
    return crud.create_todo(db, todo)

@router.put("/{todo_id}", response_model=schemas.Todo)
def update_status(
    todo_id: int,
    status: schemas.TodoUpdateStatus,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth_router.get_current_user)
):
    updated = crud.update_todo(db, todo_id, status.completed,status.title,status.description)
    if not updated:
        raise HTTPException(status_code=404, detail="Todo not found")
    return updated


@router.delete("/{todo_id}")
def delete(todo_id: int, db: Session = Depends(get_db)):
    result = crud.delete_todo(db, todo_id)
    if result is None:
        raise HTTPException(status_code=404, detail="Todo not found")
    return result
