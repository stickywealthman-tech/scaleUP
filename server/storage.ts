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

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  getAllProjects(): Promise<Project[]>;
  getProject(id: string): Promise<Project | undefined>;
  createProject(project: InsertProject): Promise<Project>;
  updateProject(id: string, project: Partial<InsertProject>): Promise<Project | undefined>;
  deleteProject(id: string): Promise<boolean>;

  getAllTasks(): Promise<Task[]>;
  getTask(id: string): Promise<Task | undefined>;
  createTask(task: InsertTask): Promise<Task>;
  updateTask(id: string, task: Partial<InsertTask>): Promise<Task | undefined>;
  deleteTask(id: string): Promise<boolean>;

  getAllMessages(): Promise<Message[]>;
  createMessage(message: InsertMessage): Promise<Message>;

  getAllFiles(): Promise<File[]>;
  createFile(file: InsertFile): Promise<File>;
  deleteFile(id: string): Promise<boolean>;

  getAllTeamMembers(): Promise<TeamMember[]>;
  createTeamMember(member: InsertTeamMember): Promise<TeamMember>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private projects: Map<string, Project>;
  private tasks: Map<string, Task>;
  private messages: Map<string, Message>;
  private files: Map<string, File>;
  private teamMembers: Map<string, TeamMember>;

  constructor() {
    this.users = new Map();
    this.projects = new Map();
    this.tasks = new Map();
    this.messages = new Map();
    this.files = new Map();
    this.teamMembers = new Map();
    this.seedData();
  }

  private seedData() {
    const team1: TeamMember = {
      id: randomUUID(),
      name: "Sarah Johnson",
      role: "Project Manager",
      email: "sarah.johnson@scaleup.io",
      avatar: null,
      status: "online",
    };
    const team2: TeamMember = {
      id: randomUUID(),
      name: "Michael Chen",
      role: "Lead Developer",
      email: "michael.chen@scaleup.io",
      avatar: null,
      status: "online",
    };
    const team3: TeamMember = {
      id: randomUUID(),
      name: "Emily Rodriguez",
      role: "UX Designer",
      email: "emily.rodriguez@scaleup.io",
      avatar: null,
      status: "away",
    };
    const team4: TeamMember = {
      id: randomUUID(),
      name: "David Kim",
      role: "Backend Developer",
      email: "david.kim@scaleup.io",
      avatar: null,
      status: "busy",
    };

    this.teamMembers.set(team1.id, team1);
    this.teamMembers.set(team2.id, team2);
    this.teamMembers.set(team3.id, team3);
    this.teamMembers.set(team4.id, team4);

    const project1: Project = {
      id: randomUUID(),
      name: "Website Redesign",
      description: "Complete overhaul of the company website with modern design and improved UX",
      progress: 65,
      dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      color: "#00BFFF",
      createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
    };
    const project2: Project = {
      id: randomUUID(),
      name: "Mobile App Launch",
      description: "Develop and launch iOS and Android applications",
      progress: 40,
      dueDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      color: "#4A90E2",
      createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    };
    const project3: Project = {
      id: randomUUID(),
      name: "Marketing Campaign",
      description: "Q1 digital marketing campaign across all channels",
      progress: 80,
      dueDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      color: "#7CB342",
      createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000),
    };

    this.projects.set(project1.id, project1);
    this.projects.set(project2.id, project2);
    this.projects.set(project3.id, project3);

    const task1: Task = {
      id: randomUUID(),
      projectId: project1.id,
      title: "Design homepage mockups",
      description: "Create high-fidelity mockups for the new homepage design",
      status: "done",
      assignedTo: team3.name,
      priority: "high",
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    };
    const task2: Task = {
      id: randomUUID(),
      projectId: project1.id,
      title: "Implement responsive navigation",
      description: "Build mobile-responsive navigation component with animations",
      status: "in-progress",
      assignedTo: team2.name,
      priority: "high",
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    };
    const task3: Task = {
      id: randomUUID(),
      projectId: project2.id,
      title: "Setup CI/CD pipeline",
      description: "Configure automated testing and deployment for mobile apps",
      status: "todo",
      assignedTo: team4.name,
      priority: "medium",
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    };
    const task4: Task = {
      id: randomUUID(),
      projectId: project2.id,
      title: "User authentication flow",
      description: "Implement secure login and registration for mobile app",
      status: "in-progress",
      assignedTo: team2.name,
      priority: "high",
      createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
    };
    const task5: Task = {
      id: randomUUID(),
      projectId: project3.id,
      title: "Social media content calendar",
      description: "Plan and schedule posts for the next month",
      status: "done",
      assignedTo: team1.name,
      priority: "medium",
      createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
    };

    this.tasks.set(task1.id, task1);
    this.tasks.set(task2.id, task2);
    this.tasks.set(task3.id, task3);
    this.tasks.set(task4.id, task4);
    this.tasks.set(task5.id, task5);

    const msg1: Message = {
      id: randomUUID(),
      userId: team1.id,
      userName: team1.name,
      content: "Great progress on the website redesign everyone! The new homepage looks amazing.",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    };
    const msg2: Message = {
      id: randomUUID(),
      userId: team2.id,
      userName: team2.name,
      content: "Thanks! I've just pushed the responsive navigation component. Ready for review.",
      timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
    };
    const msg3: Message = {
      id: randomUUID(),
      userId: team3.id,
      userName: team3.name,
      content: "The design system updates are live. All components now use the new color palette.",
      timestamp: new Date(Date.now() - 30 * 60 * 1000),
    };
    const msg4: Message = {
      id: randomUUID(),
      userId: team4.id,
      userName: team4.name,
      content: "Working on the API endpoints for the mobile app. Should be done by end of day.",
      timestamp: new Date(Date.now() - 10 * 60 * 1000),
    };

    this.messages.set(msg1.id, msg1);
    this.messages.set(msg2.id, msg2);
    this.messages.set(msg3.id, msg3);
    this.messages.set(msg4.id, msg4);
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

  async getAllProjects(): Promise<Project[]> {
    return Array.from(this.projects.values()).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async getProject(id: string): Promise<Project | undefined> {
    return this.projects.get(id);
  }

  async createProject(insertProject: InsertProject): Promise<Project> {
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
    this.projects.set(id, project);
    return project;
  }

  async updateProject(id: string, updates: Partial<InsertProject>): Promise<Project | undefined> {
    const project = this.projects.get(id);
    if (!project) return undefined;
    const updated = { ...project, ...updates };
    this.projects.set(id, updated);
    return updated;
  }

  async deleteProject(id: string): Promise<boolean> {
    return this.projects.delete(id);
  }

  async getAllTasks(): Promise<Task[]> {
    return Array.from(this.tasks.values()).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async getTask(id: string): Promise<Task | undefined> {
    return this.tasks.get(id);
  }

  async createTask(insertTask: InsertTask): Promise<Task> {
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
    this.tasks.set(id, task);
    return task;
  }

  async updateTask(id: string, updates: Partial<InsertTask>): Promise<Task | undefined> {
    const task = this.tasks.get(id);
    if (!task) return undefined;
    const updated = { ...task, ...updates };
    this.tasks.set(id, updated);
    return updated;
  }

  async deleteTask(id: string): Promise<boolean> {
    return this.tasks.delete(id);
  }

  async getAllMessages(): Promise<Message[]> {
    return Array.from(this.messages.values()).sort(
      (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
    );
  }

  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const id = randomUUID();
    const message: Message = {
      ...insertMessage,
      id,
      timestamp: new Date(),
    };
    this.messages.set(id, message);
    return message;
  }

  async getAllFiles(): Promise<File[]> {
    return Array.from(this.files.values()).sort(
      (a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()
    );
  }

  async createFile(insertFile: InsertFile): Promise<File> {
    const id = randomUUID();
    const file: File = {
      ...insertFile,
      id,
      uploadedAt: new Date(),
    };
    this.files.set(id, file);
    return file;
  }

  async deleteFile(id: string): Promise<boolean> {
    return this.files.delete(id);
  }

  async getAllTeamMembers(): Promise<TeamMember[]> {
    return Array.from(this.teamMembers.values());
  }

  async createTeamMember(insertMember: InsertTeamMember): Promise<TeamMember> {
    const id = randomUUID();
    const member: TeamMember = {
      ...insertMember,
      avatar: insertMember.avatar ?? null,
      status: insertMember.status ?? "online",
      id,
    };
    this.teamMembers.set(id, member);
    return member;
  }
}

import { ReplitDBStorage } from "./replitdb-storage";

export const storage = new ReplitDBStorage();
