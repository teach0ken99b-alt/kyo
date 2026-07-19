# routers/showrooms.py
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from .models_showroom import Showroom  # 同じフォルダのモデルをインポート

# ショールーム専用のルーターを作成
router = APIRouter(
    prefix="/api/showrooms", # 各エンドポイントの先頭に自動で付くURL
    tags=["showrooms"]       # Swagger UI(ドキュメント)でのグループ分け用
)

@router.get("/")
def search_showrooms(prefecture: str = None, db: Session = Depends(get_db)):
    query = db.query(Showroom)
    if prefecture:
        query = query.filter(Showroom.prefecture == prefecture)
    return query.all()