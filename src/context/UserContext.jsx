import { createContext, useEffect, useState } from "react";

export const userContext = createContext(null);


export default function UserContext({ children }) {

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState({});
  const [allUsers, setAllUsers] = useState([]);


  const login = (values) => {
  console.log('Login attempt:', values);
  console.log('Available users:', allUsers);

  const user = allUsers.find(
    (user) =>
      user.email === values.email &&
      user.password === values.password
  );

  if (user) {
    console.log('User found:', user);

    setIsLoggedIn(true);

    localStorage.setItem(
      'currentUser',
      btoa(JSON.stringify(user))
    );

    localStorage.setItem('login', 'true');

    swal("Congratulations!", "Login Successful", "success");

    return true;
  }

  swal("Oops!", "Invalid email or password!", "error");

  return false;
};

  const logout = ()=>{
    localStorage.setItem('currentUser', null);
    localStorage.setItem('login', false);
    setIsLoggedIn(false);
  }


  return (
    <div>

      <userContext.Provider value={{ isLoggedIn, currentUser, setIsLoggedIn, login, logout, setAllUsers }}>
        {children}
      </userContext.Provider>

    </div>
  )
}
