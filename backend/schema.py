from pydantic import BaseModel
import enum



class SideEnum(str,enum.Enum):
    BUY="BUY"
    SELL="SELL"


class CreateTrade(BaseModel):
    symbol:str
    side:SideEnum
    quantity:float
    price:float


# class TradeOut(BaseModel):
