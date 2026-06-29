import React from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const CategoryContext = React.createContext({
  editId: null,
  setEditId: () => {},
});

const Index = ({ children }) => {
  const [editId, setEditId] = React.useState(null);

  return (
    <CategoryContext.Provider value={{ editId, setEditId }}>
      {children}
    </CategoryContext.Provider>
  );
};

export default Index;
