import React, { useState, createContext } from "react";

export const NameContext = createContext();

// Create a Context Provider
export const NameContextProvider = ({ children }) => {
  const [name, setName] = useState(undefined);

  return (
    <NameContext.Provider value={{ name, setName }}>
      {children}
    </NameContext.Provider>
  );
};
