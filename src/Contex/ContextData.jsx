import { createContext, useContext } from "react";
import { data } from "./data";

const ContextData = createContext(null);

const ProvideData = ({ children }) => {
  return <ContextData.Provider value={data}>{children}</ContextData.Provider>;
};

export const useData = () => {
  const ctx = useContext(ContextData);
  if (!ctx)
    throw new Error("useData ProvideData daxilində istifadə olunmalıdır");
  return ctx;
};

export default ProvideData;
