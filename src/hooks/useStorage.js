import { useState, useCallback, useEffect } from 'react';
import { storageService } from '../services/storage';

export const useStorage = (dataType) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const getterMap = {
    times: storageService.getTimes,
    jogadores: storageService.getJogadores,
    partidas: storageService.getPartidas,
    campeonatos: storageService.getCampeonatos,
    usuarios: storageService.getUsuarios,
  };

  const adderMap = {
    times: storageService.addTime,
    jogadores: storageService.addJogador,
    partidas: storageService.addPartida,
    campeonatos: storageService.addCampeonato,
    usuarios: storageService.addUsuario,
  };

  const updaterMap = {
    times: storageService.updateTime,
    jogadores: storageService.updateJogador,
    partidas: storageService.updatePartida,
    campeonatos: storageService.updateCampeonato,
    usuarios: storageService.updateUsuario,
  };

  const deleterMap = {
    times: storageService.deleteTime,
    jogadores: storageService.deleteJogador,
    partidas: storageService.deletePartida,
    campeonatos: storageService.deleteCampeonato,
    usuarios: storageService.deleteUsuario,
  };

  const loadData = useCallback(() => {
    const getter = getterMap[dataType];
    if (getter) {
      setData(getter());
    }
    setLoading(false);
  }, [dataType]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const add = useCallback((item) => {
    const adder = adderMap[dataType];
    if (adder) {
      const result = adder(item);
      loadData();
      return result;
    }
  }, [dataType, loadData]);

  const update = useCallback((id, item) => {
    const updater = updaterMap[dataType];
    if (updater) {
      const result = updater(id, item);
      loadData();
      return result;
    }
  }, [dataType, loadData]);

  const remove = useCallback((id) => {
    const deleter = deleterMap[dataType];
    if (deleter) {
      deleter(id);
      loadData();
    }
  }, [dataType, loadData]);

  return {
    data,
    loading,
    add,
    update,
    remove,
    refresh: loadData,
  };
};
