import { useState,useRef,useEffect } from "react";
import { WS_URL } from "./api";

/**
 * Opens a WebSocket to the backend and calls onMessage for every event.
 * Reconnects automatically (with backoff) if the connection drops.
 */
export function useTradeSocket(onMessage) {
  const [status, setStatus] = useState("connecting"); // connecting | open | closed
  const onMessageRef = useRef(onMessage);
  onMessageRef.current = onMessage;

  useEffect(() => {
    let socket;
    let retryTimeout;
    let retryDelay = 1000;
    let cancelled = false;

    function connect() {
      setStatus("connecting");
      socket = new WebSocket(`${WS_URL}/ws`);

      socket.onopen = () => {
        if (cancelled) return;
        setStatus("open");
        retryDelay = 1000;
      };

      socket.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          onMessageRef.current?.(data);
        } catch {
          // ignore malformed frames
        }
      };

      socket.onclose = () => {
        if (cancelled) return;
        setStatus("closed");
        retryTimeout = setTimeout(connect, retryDelay);
        retryDelay = Math.min(retryDelay * 1.5, 10000);
      };

      socket.onerror = () => {
        socket.close();
      };
    }

    connect();

    return () => {
      cancelled = true;
      clearTimeout(retryTimeout);
      socket?.close();
    };
  }, []);

  return status;
}
