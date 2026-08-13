export interface User {

  username: string;

  password: string;

  name: string;

  role: string;

}


export const users: User[] = [

  {
    username: "superadmin",
    password: "admin123",
    name: "Super Admin",
    role: "Administrator"
  }

];