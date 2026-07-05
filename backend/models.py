
from sqlalchemy import Column,Integer,String,Float,DateTime,Enum
from sqlalchemy.sql import func
import enum
from database import Base


class Side(str,enum.Enum):
    BUY="BUY"
    SELL="SELL"


class Trade(Base):
    __tablename__="trades"
    id =Column(Integer,primary_key=True,index=True)
    symbol=Column(String(20),nullable=False,index=True)
    side=Column(Enum(Side),nullable=False,index=True)
    quantity=Column(Float,nullable=False)
    price=Column(Float,nullable=False)

    created_at=Column(DateTime(timezone=True),server_default=func.now(),index=True)
    def as_dict(self):
        return {
            "id":self.id,
            "symbol":self.symbol,
            "side": self.side.value if hasattr(self.side, "value") else self.side,
            "quantity": self.quantity,
            "price": self.price,
            "value": round(self.quantity * self.price, 2),
            "created_at": self.created_at.isoformat() if self.created_at else None,
        }
