import { createContext, useContext, useRef, useCallback, useState } from "react";

const NameContext = createContext();

export const NameProvider = ({ children }) => {
  const [username, setName] = useState('');
  const inputRef = useRef('');

  const addName = useCallback(() => {
    setName(inputRef.current.value);
  }, []);

  return (
    <NameContext.Provider value={{ username, inputRef, addName }}>
      {children}
    </NameContext.Provider>
  );
};

export const useName = () => useContext(NameContext);
