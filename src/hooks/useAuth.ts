import { users } from "../mock/users.ts";


export function useAuth() {


  const login = (
    username: string,
    password: string
  ) => {


    const user = users.find(
      (item) =>
        item.username === username &&
        item.password === password
    );


    if(user){

      localStorage.setItem(
        "user",
        JSON.stringify(user)
      );

      return true;

    }


    return false;

  };


  const logout = () => {

    localStorage.removeItem("user");

  };


  return {
    login,
    logout
  };

}