import { useEffect, useRef } from 'react';
import { getSocket } from '../services/socket';

export const useSocket = (event, callback) => {
  const callbackRef = useRef(callback);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  useEffect(() => {
    const socket = getSocket();

    const handleEvent = (...args) => {
      callbackRef.current(...args);
    };

    if (!socket.connected) {
      socket.connect();
    }

    socket.on(event, handleEvent);

    return () => {
      socket.off(event, handleEvent);
    };
  }, [event]);
};

export const useSocketEmit = () => {
  const socket = getSocket();

  return (event, data) => {
    if (socket.connected) {
      socket.emit(event, data);
    } else {
      console.warn('Socket não está conectado');
    }
  };
};
