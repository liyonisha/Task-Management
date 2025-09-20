from pydantic import BaseModel, EmailStr
from typing import Optional, List

# --- User & Auth Schemas ---

class UserBase(BaseModel):
    username: str
    email: EmailStr
    first_name: str
    last_name: str

class UserCreate(UserBase):
    password: str

class UserRead(UserBase):
    id: int
    is_active: bool

    model_config = {"from_attributes": True}

# --- JWT Token Schemas ---

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: Optional[str] = None

# --- Todo Schemas ---

class TodoBase(BaseModel):
    title: str
    description: Optional[str] = None

class TodoCreate(TodoBase):
    pass

class TodoUpdateStatus(BaseModel):
    completed: Optional[bool] 
    title:Optional[str]  
    description: Optional[str] = None


class Todo(TodoBase):
    id: int
    completed: bool

    model_config = {"from_attributes": True}

class TodoList(BaseModel):
    todos: List[Todo]
