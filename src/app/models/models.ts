export interface Usuario {
    idUser:   number;
    username: string;
    freePass: boolean;
}

export interface LoginInfo {
  username: string;
  password: string;
}

export interface LoginResponse {
  username: string;
  token : string;
}
