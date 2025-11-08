import { type User, type InsertUser, type Supplier, type InsertSupplier } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Supplier methods
  getSuppliersByUserId(userId: string): Promise<Supplier[]>;
  getSupplier(id: string): Promise<Supplier | undefined>;
  createSupplier(userId: string, supplier: InsertSupplier): Promise<Supplier>;
  deleteSupplier(id: string, userId: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private suppliers: Map<string, Supplier>;

  constructor() {
    this.users = new Map();
    this.suppliers = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getSuppliersByUserId(userId: string): Promise<Supplier[]> {
    return Array.from(this.suppliers.values()).filter(
      (supplier) => supplier.userId === userId,
    );
  }

  async getSupplier(id: string): Promise<Supplier | undefined> {
    return this.suppliers.get(id);
  }

  async createSupplier(userId: string, supplier: InsertSupplier): Promise<Supplier> {
    const id = randomUUID();
    const newSupplier: Supplier = { ...supplier, id, userId };
    this.suppliers.set(id, newSupplier);
    return newSupplier;
  }

  async deleteSupplier(id: string, userId: string): Promise<boolean> {
    const supplier = this.suppliers.get(id);
    if (supplier && supplier.userId === userId) {
      this.suppliers.delete(id);
      return true;
    }
    return false;
  }
}

export const storage = new MemStorage();
