import Client from "@replit/database";
import {
  type User,
  type InsertUser,
  type Project,
  type InsertProject,
  type Task,
  type InsertTask,
  type Message,
  type InsertMessage,
  type File,
  type InsertFile,
  type TeamMember,
  type InsertTeamMember,
} from "@shared/schema";
import { randomUUID } from "crypto";
import type { IStorage } from "./storage";

export class ReplitDBStorage implements IStorage {
  private db: Client;

  constructor() {
    this.db = new Client();
  }

  // Helper methods for collection management
  private async getCollection<T>(collectionName: string): Promise<T[]> {
    const result: any = await this.db.get(collectionName);
    
    // Handle Replit DB response - can be { ok, value } structure or raw array
    if (result && typeof result === 'object' && 'ok' in result && result.ok) {
      return Array.isArray(result.value) ? result.value as T[] : [];
    }
    
    // Handle raw array response
    if (Array.isArray(result)) {
      return result as T[];
    }
    
    return [];
  }

  private async setCollection<T>(collectionName: string, data: T[]): Promise<void> {
    await this.db.set(collectionName, data);
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    const users = await this.getCollection<User>("users");
    return users.find((user) => user.id === id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const users = await this.getCollection<User>("users");
    return users.find((user) => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const users = await this.getCollection<User>("users");
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    users.push(user);
    await this.setCollection("users", users);
    return user;
  }

  // Project methods
  async getAllProjects(): Promise<Project[]> {
    const projects = await this.getCollection<Project>("projects");
    return projects.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async getProject(id: string): Promise<Project | undefined> {
    const projects = await this.getCollection<Project>("projects");
    return projects.find((project) => project.id === id);
  }

  async createProject(insertProject: InsertProject): Promise<Project> {
    const projects = await this.getCollection<Project>("projects");
    const id = randomUUID();
    const project: Project = {
      ...insertProject,
      description: insertProject.description ?? null,
      dueDate: insertProject.dueDate ?? null,
      progress: insertProject.progress ?? 0,
      color: insertProject.color ?? "#00BFFF",
      id,
      createdAt: new Date(),
    };
    projects.push(project);
    await this.setCollection("projects", projects);
    return project;
  }

  async updateProject(
    id: string,
    updates: Partial<InsertProject>
  ): Promise<Project | undefined> {
    const projects = await this.getCollection<Project>("projects");
    const index = projects.findIndex((project) => project.id === id);
    if (index === -1) return undefined;
    
    const updated = { ...projects[index], ...updates };
    projects[index] = updated;
    await this.setCollection("projects", projects);
    return updated;
  }

  async deleteProject(id: string): Promise<boolean> {
    const projects = await this.getCollection<Project>("projects");
    const filtered = projects.filter((project) => project.id !== id);
    if (filtered.length === projects.length) return false;
    await this.setCollection("projects", filtered);
    return true;
  }

  // Task methods
  async getAllTasks(): Promise<Task[]> {
    const tasks = await this.getCollection<Task>("tasks");
    return tasks.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async getTask(id: string): Promise<Task | undefined> {
    const tasks = await this.getCollection<Task>("tasks");
    return tasks.find((task) => task.id === id);
  }

  async createTask(insertTask: InsertTask): Promise<Task> {
    const tasks = await this.getCollection<Task>("tasks");
    const id = randomUUID();
    const task: Task = {
      ...insertTask,
      description: insertTask.description ?? null,
      projectId: insertTask.projectId ?? null,
      assignedTo: insertTask.assignedTo ?? null,
      status: insertTask.status ?? "todo",
      priority: insertTask.priority ?? "medium",
      id,
      createdAt: new Date(),
    };
    tasks.push(task);
    await this.setCollection("tasks", tasks);
    return task;
  }

  async updateTask(
    id: string,
    updates: Partial<InsertTask>
  ): Promise<Task | undefined> {
    const tasks = await this.getCollection<Task>("tasks");
    const index = tasks.findIndex((task) => task.id === id);
    if (index === -1) return undefined;
    
    const updated = { ...tasks[index], ...updates };
    tasks[index] = updated;
    await this.setCollection("tasks", tasks);
    return updated;
  }

  async deleteTask(id: string): Promise<boolean> {
    const tasks = await this.getCollection<Task>("tasks");
    const filtered = tasks.filter((task) => task.id !== id);
    if (filtered.length === tasks.length) return false;
    await this.setCollection("tasks", filtered);
    return true;
  }

  // Message methods
  async getAllMessages(): Promise<Message[]> {
    const messages = await this.getCollection<Message>("messages");
    return messages.sort(
      (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
    );
  }

  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const messages = await this.getCollection<Message>("messages");
    const id = randomUUID();
    const message: Message = {
      ...insertMessage,
      id,
      timestamp: new Date(),
    };
    messages.push(message);
    await this.setCollection("messages", messages);
    return message;
  }

  // File methods
  async getAllFiles(): Promise<File[]> {
    const files = await this.getCollection<File>("files");
    return files.sort(
      (a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()
    );
  }

  async createFile(insertFile: InsertFile): Promise<File> {
    const files = await this.getCollection<File>("files");
    const id = randomUUID();
    const file: File = {
      ...insertFile,
      id,
      uploadedAt: new Date(),
    };
    files.push(file);
    await this.setCollection("files", files);
    return file;
  }

  async deleteFile(id: string): Promise<boolean> {
    const files = await this.getCollection<File>("files");
    const filtered = files.filter((file) => file.id !== id);
    if (filtered.length === files.length) return false;
    await this.setCollection("files", filtered);
    return true;
  }

  // Team Member methods
  async getAllTeamMembers(): Promise<TeamMember[]> {
    return await this.getCollection<TeamMember>("team_members");
  }

  async createTeamMember(insertMember: InsertTeamMember): Promise<TeamMember> {
    const teamMembers = await this.getCollection<TeamMember>("team_members");
    const id = randomUUID();
    const member: TeamMember = {
      ...insertMember,
      avatar: insertMember.avatar ?? null,
      status: insertMember.status ?? "online",
      id,
    };
    teamMembers.push(member);
    await this.setCollection("team_members", teamMembers);
    return member;
  }
}
