from fastapi import APIRouter

router = APIRouter()

@router.get("/", summary="贝莱德持仓首页")
async def blackrock_home():
    """贝莱德持仓模块首页"""
    return {"message": "贝莱德持仓模块 - 开发中"}

@router.get("/holdings", summary="获取贝莱德持仓数据")
async def get_holdings():
    """获取贝莱德BTC/ETH持仓数据"""
    return {
        "btcHoldings": 152600,
        "ethHoldings": 48600,
        "btcChange24h": 2.1,
        "ethChange24h": 1.8,
        "chartData": {
            "24h": [
                {"date": "00:00", "btc": 152000, "eth": 48000},
                {"date": "04:00", "btc": 152100, "eth": 48100},
                {"date": "08:00", "btc": 152200, "eth": 48200},
                {"date": "12:00", "btc": 152300, "eth": 48300},
                {"date": "16:00", "btc": 152400, "eth": 48400},
                {"date": "20:00", "btc": 152500, "eth": 48500},
                {"date": "24:00", "btc": 152600, "eth": 48600}
            ]
        }
    }

