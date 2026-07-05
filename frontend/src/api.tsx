
// const function handleResponse(res){

// }
export const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";
export const WS_URL ="ws://localhost:8000";

export async function sendTrade(trade) {
    const res = await fetch(`${API_BASE}/webhook`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(trade),
    });
    return res;
}



