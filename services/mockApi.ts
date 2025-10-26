import type { Project, ProjectCategory, Server, Document, ConnectionMap, User } from '../types';

// This setup allows us to treat the data as if it's coming from a relational DB
// where sub-entities are linked by project_id.

let categories: ProjectCategory[] = [
  { id: 1, name: 'Информационные системы JAVA' },
  { id: 2, name: 'Системы 1С' },
];

let allServers: Server[] = [
  { id: 1, hostname: 'VM-APP-01', ip_address: '10.10.1.5', environment: 'Production', description: 'Основной сервер приложений' },
  { id: 2, hostname: 'VM-DB-01', ip_address: '10.10.1.6', environment: 'Production', description: 'База данных PostgreSQL' },
  { id: 3, hostname: 'VM-APP-TEST-01', ip_address: '10.20.1.5', environment: 'Test', description: 'Тестовый сервер приложений' },
  { id: 4, hostname: 'SRV-1C-PROD', ip_address: '192.168.5.10', environment: 'Production', description: 'Сервер 1С:Предприятие' },
  { id: 5, hostname: 'SRV-1C-DB', ip_address: '192.168.5.11', environment: 'Production', description: 'SQL Server для 1С' },
];

let allDocuments: Document[] = [
  { id: 1, document_type: 'Техническое задание', file_url: '#', file_name: 'tz_crm_system.pdf', upload_date: '2023-01-15T09:30:00Z' },
  { id: 2, document_type: 'Инструкция пользователя', file_url: '#', file_name: 'manual_crm.pdf', upload_date: '2023-06-20T14:00:00Z' },
  { id: 3, document_type: 'Техническое задание', file_url: '#', file_name: 'tz_erp_integration.docx', upload_date: '2022-11-10T11:00:00Z' },
  { id: 4, document_type: 'Акт ввода в промышленную эксплуатацию', file_url: '#', file_name: 'act_prom_1c_erp.pdf', upload_date: '2024-02-01T17:00:00Z' },
];

let allConnections: ConnectionMap[] = [
    { id: 1, source_system: 'Frontend (Web)', target_system: 'CRM Backend', ip_address_port: '10.10.1.5:8080', protocol: 'HTTPS', connection_type: 'внутреннее', description: 'API для UI' },
    { id: 2, source_system: 'CRM Backend', target_system: 'PostgreSQL DB', ip_address_port: '10.10.1.6:5432', protocol: 'TCP', connection_type: 'внутреннее', description: 'Подключение к базе данных' },
    { id: 3, source_system: 'Система "Склад"', target_system: 'ERP Gateway', ip_address_port: '10.0.5.12:1521', protocol: 'JDBC', connection_type: 'внутреннее', description: 'Получение остатков' },
    { id: 4, source_system: 'Клиент 1С', target_system: 'Сервер 1С', ip_address_port: '192.168.5.10:1541', protocol: 'TCP', connection_type: 'внутреннее', description: 'Основное подключение пользователей' },
];

let projects: Project[] = [
  {
    id: 1,
    name: 'Корпоративная CRM-система',
    description: 'Централизованная система для управления взаимоотношениями с клиентами. Включает модули продаж, маркетинга и поддержки.',
    category: categories[0],
    status: 'В эксплуатации',
    servers: [allServers[0], allServers[1]],
    documents: [allDocuments[0], allDocuments[1]],
    connections: [allConnections[0], allConnections[1]],
  },
  {
    id: 2,
    name: 'Интеграционная шина с ERP',
    description: 'Проект по разработке и внедрению интеграционной шины данных между корпоративными системами на базе Apache Camel.',
    category: categories[0],
    status: 'В разработке',
    servers: [allServers[2]],
    documents: [allDocuments[2]],
    connections: [allConnections[2]],
  },
  {
    id: 3,
    name: '1С: ERP Управление предприятием',
    description: 'Комплексная автоматизация управления предприятием на базе платформы 1С. Затронуты контуры производства, финансов и склада.',
    category: categories[1],
    status: 'В эксплуатации',
    servers: [allServers[3], allServers[4]],
    documents: [allDocuments[3]],
    connections: [allConnections[3]],
  },
  {
    id: 4,
    name: '1С: Документооборот',
    description: 'Система электронного документооборота для согласования договоров и внутренней корреспонденции.',
    category: categories[1],
    status: 'Архив',
    servers: [allServers[3]],
    documents: [],
    connections: [],
  },
];

let users: User[] = [
    { id: 1, name: 'Иван Иванов', email: 'i.ivanov@company.com', role: 'Администратор' },
    { id: 2, name: 'Петр Петров', email: 'p.petrov@company.com', role: 'Пользователь' },
];

const simulateDelay = <T>(data: T): Promise<T> => new Promise(resolve => setTimeout(() => resolve(data), 300));

// Project Getters
export const getProjects = (): Promise<Project[]> => simulateDelay([...projects]);
export const getProjectById = (id: number): Promise<Project | undefined> => simulateDelay(projects.find(p => p.id === id));
export const getCategories = (): Promise<ProjectCategory[]> => simulateDelay([...categories]);

// Project Mutations
export const addProject = (projectData: Omit<Project, 'id' | 'category' | 'servers' | 'documents' | 'connections'>, category: ProjectCategory): Promise<Project> => {
    const newId = projects.length > 0 ? Math.max(...projects.map(p => p.id)) + 1 : 1;
    const newProject: Project = {
        ...projectData,
        id: newId,
        category: category,
        servers: [],
        documents: [],
        connections: [],
    };
    projects.push(newProject);
    return simulateDelay(newProject);
};

export const updateProject = (updatedProject: Project): Promise<Project> => {
    projects = projects.map(p => p.id === updatedProject.id ? updatedProject : p);
    return simulateDelay(updatedProject);
}

export const deleteProject = (id: number): Promise<{ success: true }> => {
    projects = projects.filter(p => p.id !== id);
    return simulateDelay({ success: true });
}

// User Getters
export const getUsers = (): Promise<User[]> => simulateDelay([...users]);

// User Mutations
export const addUser = (userData: Omit<User, 'id'>): Promise<User> => {
    const newId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
    const newUser: User = { ...userData, id: newId };
    users.push(newUser);
    return simulateDelay(newUser);
};

export const updateUser = (updatedUser: User): Promise<User> => {
    users = users.map(u => u.id === updatedUser.id ? updatedUser : u);
    return simulateDelay(updatedUser);
};

export const deleteUser = (id: number): Promise<{ success: true }> => {
    users = users.filter(u => u.id !== id);
    return simulateDelay({ success: true });
};


// --- Project Sub-entity Mutations ---

const findProject = (projectId: number): Project | undefined => projects.find(p => p.id === projectId);

// Server Mutations
export const addServer = (projectId: number, serverData: Omit<Server, 'id'>): Promise<Server> => {
    const project = findProject(projectId);
    if (!project) return Promise.reject(new Error("Project not found"));
    const maxServerId = projects.flatMap(p => p.servers).reduce((max, s) => Math.max(max, s.id), 0);
    const newServer: Server = { ...serverData, id: maxServerId + 1 };
    project.servers.push(newServer);
    return simulateDelay(newServer);
};
export const updateServer = (projectId: number, updatedServer: Server): Promise<Server> => {
    const project = findProject(projectId);
    if (!project) return Promise.reject(new Error("Project not found"));
    project.servers = project.servers.map(s => s.id === updatedServer.id ? updatedServer : s);
    return simulateDelay(updatedServer);
};
export const deleteServer = (projectId: number, serverId: number): Promise<{ success: true }> => {
    const project = findProject(projectId);
    if (!project) return Promise.reject(new Error("Project not found"));
    project.servers = project.servers.filter(s => s.id !== serverId);
    return simulateDelay({ success: true });
};

// Document Mutations
export const addDocument = (projectId: number, docData: Omit<Document, 'id' | 'upload_date'>): Promise<Document> => {
    const project = findProject(projectId);
    if (!project) return Promise.reject(new Error("Project not found"));
    const maxDocId = projects.flatMap(p => p.documents).reduce((max, d) => Math.max(max, d.id), 0);
    const newDoc: Document = { ...docData, id: maxDocId + 1, upload_date: new Date().toISOString() };
    project.documents.push(newDoc);
    return simulateDelay(newDoc);
};
export const updateDocument = (projectId: number, updatedDoc: Document): Promise<Document> => {
    const project = findProject(projectId);
    if (!project) return Promise.reject(new Error("Project not found"));
    project.documents = project.documents.map(d => d.id === updatedDoc.id ? updatedDoc : d);
    return simulateDelay(updatedDoc);
};
export const deleteDocument = (projectId: number, docId: number): Promise<{ success: true }> => {
    const project = findProject(projectId);
    if (!project) return Promise.reject(new Error("Project not found"));
    project.documents = project.documents.filter(d => d.id !== docId);
    return simulateDelay({ success: true });
};

// Connection Mutations
export const addConnection = (projectId: number, connData: Omit<ConnectionMap, 'id'>): Promise<ConnectionMap> => {
    const project = findProject(projectId);
    if (!project) return Promise.reject(new Error("Project not found"));
    const maxConnId = projects.flatMap(p => p.connections).reduce((max, c) => Math.max(max, c.id), 0);
    const newConn: ConnectionMap = { ...connData, id: maxConnId + 1 };
    project.connections.push(newConn);
    return simulateDelay(newConn);
};
export const updateConnection = (projectId: number, updatedConn: ConnectionMap): Promise<ConnectionMap> => {
    const project = findProject(projectId);
    if (!project) return Promise.reject(new Error("Project not found"));
    project.connections = project.connections.map(c => c.id === updatedConn.id ? updatedConn : c);
    return simulateDelay(updatedConn);
};
export const deleteConnection = (projectId: number, connId: number): Promise<{ success: true }> => {
    const project = findProject(projectId);
    if (!project) return Promise.reject(new Error("Project not found"));
    project.connections = project.connections.filter(c => c.id !== connId);
    return simulateDelay({ success: true });
};