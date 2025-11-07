import React from "react";
import UserContext from "./UserContext";

const UserContextProvider = ({ children }) => {
    const [user, setUser] = React.useState(null)
    //jis value ka access de rhe h wo value hum value prop k through de skte h like here in value={{user, setUser}}
  return(
    <UserContext.Provider value={{user, setUser}}>
    {children}
    </UserContext.Provider>
  );
}
export default UserContextProvider;