import crypto from "crypto";

const collections = {
  users: new Map(),
  workflows: new Map(),
  executions: new Map(),
  executionLogs: new Map(),
  integrations: new Map(),
  notifications: new Map()
};

export const memoryStore = {
  create(collection, document) {
    const id = crypto.randomUUID();
    const now = new Date();
    const record = { ...document, _id: id, createdAt: now, updatedAt: now };
    collections[collection].set(id, record);
    return record;
  },

  findOne(collection, predicate) {
    return Array.from(collections[collection].values()).find(predicate) || null;
  },

  findMany(collection, predicate = () => true) {
    return Array.from(collections[collection].values()).filter(predicate);
  },

  update(collection, id, patch) {
    const current = collections[collection].get(id);
    if (!current) return null;
    const updated = { ...current, ...patch, updatedAt: new Date() };
    collections[collection].set(id, updated);
    return updated;
  },

  delete(collection, id) {
    return collections[collection].delete(id);
  }
};
