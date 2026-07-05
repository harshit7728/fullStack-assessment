from fastapi import FastAPI,Depends,HTTPException,WebSocket,WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware

from typing import List
from models import Side,Trade
from schema import CreateTrade
from sqlalchemy.orm import Session
from database import get_db,Base,engine

from sqlalchemy import func as sqlfunc
Base.metadata.create_all(bind=engine)
app=FastAPI()




app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)




class Manager:
    def __init__(self):
        self.active_connections:list[WebSocket]=[]
    async def connect(self,websocket:WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)
    async def disconnect(self,websocket:WebSocket):
        if websocket in self.active_connections:
            self.active_connections.remove(websocket)
        
    async def broadcast(self,message:dict):
        stale=[]
        for connection in self.active_connections:
            try:
                await connection.send_json(message)
            except Exception as e:
                stale.append(connection)
        for connection in stale:
            await connection.send_json(message)

        
class ConnectionManager:
    """Keeps track of connected WebSocket clients and broadcasts messages to all of them."""

    def __init__(self):
        self.active_connections: List[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        if websocket in self.active_connections:
            self.active_connections.remove(websocket)

    async def broadcast(self, message: dict):
        stale = []
        for connection in self.active_connections:
            try:
                await connection.send_json(message)
            except Exception:
                stale.append(connection)
        for connection in stale:
            self.disconnect(connection)


manager = ConnectionManager()


@app.get("/health")
def health_check():
    return {"status": "ok"}




@app.post("/webhook", status_code=201)
async def receive_trade(trade: CreateTrade, db: Session = Depends(get_db)):
   
    db_trade = Trade(
        symbol=trade.symbol,
        side=Side(trade.side.value),
        quantity=trade.quantity,
        price=trade.price,
    )
    db.add(db_trade)
    db.commit()
    db.refresh(db_trade)

    trade_dict = db_trade.as_dict()
    

    return trade_dict



@app.get("/trades",)
def list_trades(db: Session = Depends(get_db)):
    """Returns all trades, most recent first."""
    trades = db.query(Trade).order_by(Trade.created_at.desc(), Trade.id.desc()).all()
    return [t.as_dict() for t in trades]


@app.get("/stats",)
def get_stats(db: Session = Depends(get_db)):
    total_trades = db.query(Trade).count()
    buy_count = db.query(Trade).filter(Trade.side == Side.BUY).count()
    sell_count = db.query(Trade).filter(Trade.side == Side.SELL).count()

    buy_volume = db.query(sqlfunc.coalesce(sqlfunc.sum(Trade.quantity * Trade.price), 0.0)).filter(
        Trade.side == Side.BUY
    ).scalar()
    sell_volume = db.query(sqlfunc.coalesce(sqlfunc.sum(Trade.quantity * Trade.price), 0.0)).filter(
        Trade.side == Side.SELL
    ).scalar()

    return {
        "total_trades": total_trades,
        "buy_count": buy_count,
        "sell_count": sell_count,
        "buy_volume": round(buy_volume, 2),
        "sell_volume": round(sell_volume, 2),
        "net_position_value": round(buy_volume - sell_volume, 2),
        "realized_pnl": round(sell_volume - buy_volume, 2),
    }


@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    """Clients connect here to receive a push the instant a new trade arrives."""
    await manager.connect(websocket)
    try:
        while True:
     
            await websocket.receive_text()
    except WebSocketDisconnect:
        manager.disconnect(websocket)