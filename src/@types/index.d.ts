export interface File {
  content: Buffer;
  extension: string;
  name: string;
  size: number;
  type: string;
}

export interface JwtPayload {
  companyId: number;
  roleId: number;
  terminalId: null | number;
  userId: number;
}

export interface RefreshPayload {
  companyId: number;
  roleId: number;
  terminalId: null | number;
  tVersion: number;
  userId: number;
}

export interface UploadedFile {
  path: string;
}

export interface User {
  companyId: number;
  email: string;
  firstName: string;
  id: number;
  lastName: string;
  roleId: number;
  terminalId: null | number;
}
