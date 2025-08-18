export interface JwtPayload {
  roleId: number;
  userId: number;
}

export interface RefreshPayload {
  roleId: number;
  tVersion: number;
  userId: number;
}
