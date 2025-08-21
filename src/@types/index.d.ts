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

export interface User {
  companyID: number;
  email: string;
  firstName: string;
  id: number;
  lastName: string;
  roleID: number;
}
