import { useEffect, useState } from 'react'

import './App.css'
import TradeForm from "./components/TradeForm";
import TradesTable from './components/TradeTable';
import { API_BASE } from './api';
import StatsGrid from "./components/StatsGrid";
import {useTradeSocket} from "./websocket";
import TickerTape from "./components/TapeTrade";
function App() {
  const [trades, setTrades] = useState([]);
  const [stats,setStats]=useState();

  
  const fetchTrades = async () => {
    const res = await fetch(`${API_BASE}/trades`);
    const data = await res.json();
    setTrades(data);
  };
  const fetchStats = async () => {
  const res = await fetch(`${API_BASE}/stats`);
  const data = await res.json();
  setStats(data);
};
  const wsStatus = useTradeSocket((message) => {
      if (message.type === "new_trade") {
        setTrades(message.trades);

      }
    });
  useEffect(() => {
  fetchTrades();
  fetchStats();
}, []);
  const handleTradeSubmitted = async () => {
  await fetchTrades();
  await fetchStats();
};
  

  return (
    <div className="min-h-screen bg-white-200 border-4 border-red-100  rounded-sm">
      <TickerTape trades={trades} />
      <div className=" m-1 px-6 py-6 bg-white-100 rounded-xl h-full">
        {/* Header */}
        <div className="flex items-center bg-indigo-100 justify-between mb-8 p-10 rounded-xl">
          <div>
            <h1 className="text-4xl font-bold">
              TRADE<span className="text-red-600">DESK</span>
            </h1>

            <p className="mt-2 text-gray-600 text-2xl font-semibold">
              Trade alerts received via webhook, stored, and shown live below.
            </p>
          </div>

          <div className="flex items-center gap-2 right">
            <StatsGrid stats={stats} />
            Live Status
            <span className={`h-3 w-3 rounded-full ${wsStatus === "open" ? "bg-green-500" : wsStatus === "closed" ? "bg-red-500" : "bg-yellow-500"}`} />
            <span>
              {wsStatus === "open"
                ? "Live"
                : wsStatus === "connecting"
                ? "Connecting..."
                : "Reconnecting..."}
            </span>
          </div>
        </div>

        {/* Error */}
        {/* {loadError && (
          <div className="mb-4 rounded-lg border border-red-300 bg-red-50 p-4 text-red-600">
            Couldn't reach the API: {loadError}. Confirm the backend is running
            and VITE_API_URL is correct.
          </div>
        )} */}

        {/* Stats */}
        {/* <StatsGrid stats={stats} /> */}

        {/* Panels */}
        <div className="grid grid-cols-3 gap-4 mt-1 p-5 bg-indigo-100 rounded-xl w-full h-full ">
          
    
          <div className='col-span-2 h-full' >
            <TradesTable trades={trades} />


          </div>
          <div className='col-span-1 h-full' >
          <TradeForm onSent={handleTradeSubmitted} />
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;

