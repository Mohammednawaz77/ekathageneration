import { randomUUID } from "crypto";

export class MemStorage {
  constructor() {
    this.kathas = new Map();
  }

  async createKatha(kathaData) {
    const id = randomUUID();
    const katha = {
      ...kathaData,
      id,
      generatedDate: new Date().toISOString(),
    };
    this.kathas.set(id, katha);
    return katha;
  }

  async getKatha(id) {
    return this.kathas.get(id);
  }

  async getKathaByNumber(kathaNumber) {
    return Array.from(this.kathas.values()).find(
      (katha) => katha.kathaNumber === kathaNumber
    );
  }

  async getAllKathas() {
    return Array.from(this.kathas.values());
  }
}

export const storage = new MemStorage();
