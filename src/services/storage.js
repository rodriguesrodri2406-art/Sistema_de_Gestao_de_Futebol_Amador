const STORAGE_VERSION = '1.0';
const STORAGE_PREFIX = 'futebol_';

const defaultData = {
  times: [],
  jogadores: [],
  partidas: [],
  campeonatos: [],
  usuarios: [],
};

export const storageService = {
  init() {
    const existing = localStorage.getItem(`${STORAGE_PREFIX}data`);
    if (!existing) {
      this.setAll(defaultData);
    }
  },

  setAll(data) {
    localStorage.setItem(
      `${STORAGE_PREFIX}data`,
      JSON.stringify(data)
    );
  },

  getAll() {
    const data = localStorage.getItem(`${STORAGE_PREFIX}data`);
    return data ? JSON.parse(data) : defaultData;
  },

  getTimes() {
    return this.getAll().times || [];
  },

  setTimes(times) {
    const data = this.getAll();
    data.times = times;
    this.setAll(data);
  },

  addTime(time) {
    const times = this.getTimes();
    const newTime = {
      id: Date.now(),
      ...time,
      criadoEm: new Date().toISOString(),
    };
    times.push(newTime);
    this.setTimes(times);
    return newTime;
  },

  updateTime(id, time) {
    const times = this.getTimes();
    const index = times.findIndex((t) => t.id === id);
    if (index !== -1) {
      times[index] = { ...times[index], ...time };
      this.setTimes(times);
      return times[index];
    }
    return null;
  },

  deleteTime(id) {
    const times = this.getTimes();
    const filtered = times.filter((t) => t.id !== id);
    this.setTimes(filtered);
  },

  getJogadores() {
    return this.getAll().jogadores || [];
  },

  setJogadores(jogadores) {
    const data = this.getAll();
    data.jogadores = jogadores;
    this.setAll(data);
  },

  addJogador(jogador) {
    const jogadores = this.getJogadores();
    const newJogador = {
      id: Date.now(),
      ...jogador,
      criadoEm: new Date().toISOString(),
    };
    jogadores.push(newJogador);
    this.setJogadores(jogadores);
    return newJogador;
  },

  updateJogador(id, jogador) {
    const jogadores = this.getJogadores();
    const index = jogadores.findIndex((j) => j.id === id);
    if (index !== -1) {
      jogadores[index] = { ...jogadores[index], ...jogador };
      this.setJogadores(jogadores);
      return jogadores[index];
    }
    return null;
  },

  deleteJogador(id) {
    const jogadores = this.getJogadores();
    const filtered = jogadores.filter((j) => j.id !== id);
    this.setJogadores(filtered);
  },

  getPartidas() {
    return this.getAll().partidas || [];
  },

  setPartidas(partidas) {
    const data = this.getAll();
    data.partidas = partidas;
    this.setAll(data);
  },

  addPartida(partida) {
    const partidas = this.getPartidas();
    const newPartida = {
      id: Date.now(),
      ...partida,
      criadoEm: new Date().toISOString(),
    };
    partidas.push(newPartida);
    this.setPartidas(partidas);
    return newPartida;
  },

  updatePartida(id, partida) {
    const partidas = this.getPartidas();
    const index = partidas.findIndex((p) => p.id === id);
    if (index !== -1) {
      partidas[index] = { ...partidas[index], ...partida };
      this.setPartidas(partidas);
      return partidas[index];
    }
    return null;
  },

  deletePartida(id) {
    const partidas = this.getPartidas();
    const filtered = partidas.filter((p) => p.id !== id);
    this.setPartidas(filtered);
  },

  getCampeonatos() {
    return this.getAll().campeonatos || [];
  },

  setCampeonatos(campeonatos) {
    const data = this.getAll();
    data.campeonatos = campeonatos;
    this.setAll(data);
  },

  addCampeonato(campeonato) {
    const campeonatos = this.getCampeonatos();
    const newCampeonato = {
      id: Date.now(),
      ...campeonato,
      criadoEm: new Date().toISOString(),
    };
    campeonatos.push(newCampeonato);
    this.setCampeonatos(campeonatos);
    return newCampeonato;
  },

  updateCampeonato(id, campeonato) {
    const campeonatos = this.getCampeonatos();
    const index = campeonatos.findIndex((c) => c.id === id);
    if (index !== -1) {
      campeonatos[index] = { ...campeonatos[index], ...campeonato };
      this.setCampeonatos(campeonatos);
      return campeonatos[index];
    }
    return null;
  },

  deleteCampeonato(id) {
    const campeonatos = this.getCampeonatos();
    const filtered = campeonatos.filter((c) => c.id !== id);
    this.setCampeonatos(filtered);
  },

  getUsuarios() {
    return this.getAll().usuarios || [];
  },

  setUsuarios(usuarios) {
    const data = this.getAll();
    data.usuarios = usuarios;
    this.setAll(data);
  },

  addUsuario(usuario) {
    const usuarios = this.getUsuarios();
    const newUsuario = {
      id: Date.now(),
      ...usuario,
      criadoEm: new Date().toISOString(),
    };
    usuarios.push(newUsuario);
    this.setUsuarios(usuarios);
    return newUsuario;
  },

  updateUsuario(id, usuario) {
    const usuarios = this.getUsuarios();
    const index = usuarios.findIndex((u) => u.id === id);
    if (index !== -1) {
      usuarios[index] = { ...usuarios[index], ...usuario };
      this.setUsuarios(usuarios);
      return usuarios[index];
    }
    return null;
  },

  deleteUsuario(id) {
    const usuarios = this.getUsuarios();
    const filtered = usuarios.filter((u) => u.id !== id);
    this.setUsuarios(filtered);
  },

  clearAll() {
    localStorage.removeItem(`${STORAGE_PREFIX}data`);
    this.init();
  },

  export() {
    return this.getAll();
  },

  import(data) {
    this.setAll(data);
  },
};
