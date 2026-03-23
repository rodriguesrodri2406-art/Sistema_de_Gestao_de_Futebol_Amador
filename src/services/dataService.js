import { storageService } from './storage';

class DataService {
  constructor() {
    storageService.init();
  }

  async getTimes() {
    return Promise.resolve(storageService.getTimes());
  }

  async getTime(id) {
    const times = storageService.getTimes();
    return Promise.resolve(times.find((t) => t.id === id));
  }

  async createTime(time) {
    return Promise.resolve(storageService.addTime(time));
  }

  async updateTime(id, time) {
    return Promise.resolve(storageService.updateTime(id, time));
  }

  async deleteTime(id) {
    storageService.deleteTime(id);
    return Promise.resolve();
  }

  async getJogadores() {
    return Promise.resolve(storageService.getJogadores());
  }

  async getJogador(id) {
    const jogadores = storageService.getJogadores();
    return Promise.resolve(jogadores.find((j) => j.id === id));
  }

  async createJogador(jogador) {
    return Promise.resolve(storageService.addJogador(jogador));
  }

  async updateJogador(id, jogador) {
    return Promise.resolve(storageService.updateJogador(id, jogador));
  }

  async deleteJogador(id) {
    storageService.deleteJogador(id);
    return Promise.resolve();
  }

  async getPartidas() {
    return Promise.resolve(storageService.getPartidas());
  }

  async getPartida(id) {
    const partidas = storageService.getPartidas();
    return Promise.resolve(partidas.find((p) => p.id === id));
  }

  async createPartida(partida) {
    return Promise.resolve(storageService.addPartida(partida));
  }

  async updatePartida(id, partida) {
    return Promise.resolve(storageService.updatePartida(id, partida));
  }

  async deletePartida(id) {
    storageService.deletePartida(id);
    return Promise.resolve();
  }

  async getCampeonatos() {
    return Promise.resolve(storageService.getCampeonatos());
  }

  async getCampeonato(id) {
    const campeonatos = storageService.getCampeonatos();
    return Promise.resolve(campeonatos.find((c) => c.id === id));
  }

  async createCampeonato(campeonato) {
    return Promise.resolve(storageService.addCampeonato(campeonato));
  }

  async updateCampeonato(id, campeonato) {
    return Promise.resolve(storageService.updateCampeonato(id, campeonato));
  }

  async deleteCampeonato(id) {
    storageService.deleteCampeonato(id);
    return Promise.resolve();
  }

  async exportData() {
    return Promise.resolve(storageService.export());
  }

  async importData(data) {
    storageService.import(data);
    return Promise.resolve();
  }

  async clearData() {
    storageService.clearAll();
    return Promise.resolve();
  }
}

export default new DataService();
