import React, { createContext } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const adminContext = createContext({
  showTogell : false,
  setShowTogell : ()=>{}
});

const AdminContext = ({ children }) => {
  const [showTogell, setShowTogell] = React.useState(false);

  return (
    <adminContext.Provider value={{ showTogell, setShowTogell }}>
      <div>{children}</div>
    </adminContext.Provider>
  );
};

export default AdminContext;
