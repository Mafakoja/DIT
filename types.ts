
export interface ProjectCategory {
  id: number;
  name: string;
}

export interface Project {
  id: number;
  name: string;
  description: string;
  category: ProjectCategory;
  status: 'В разработке' | 'В эксплуатации' | 'Архив';
  servers: Server[];
  documents: Document[];
  connections: ConnectionMap[];
}

export interface Server {
  id: number;
  hostname: string;
  ip_address: string;
  environment: 'Production' | 'Test' | 'Development';
  description: string;
}

export interface Document {
  id: number;
  document_type: 'Техническое задание' | 'Акт ввода в опытную эксплуатацию' | 'Акт ввода в промышленную эксплуатацию' | 'Инструкция пользователя';
  file_url: string; // Using URL instead of FileField for frontend mock
  file_name: string;
  upload_date: string; // ISO date string
}

export interface ConnectionMap {
  id: number;
  source_system: string;
  target_system: string;
  ip_address_port: string;
  protocol: 'TCP' | 'HTTP' | 'HTTPS' | 'RDP' | 'JDBC';
  connection_type: 'внутреннее' | 'внешнее';
  description: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  password?: string;
  role: 'Администратор' | 'Пользователь';
}
