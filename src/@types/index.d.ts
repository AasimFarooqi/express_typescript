export interface File {
  content: ArrayBuffer;
  extension: string;
  name: string;
  size: number;
  type: string;
}

export interface FileUpload {
  upload: (files: File | File[]) => Promise<UploadedFile | UploadedFile[]>;
}

export interface JwtPayload {
  companyId: number;
  roleId: number;
  userId: number;
}

export interface RefreshPayload {
  companyId: number;
  roleId: number;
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
}
