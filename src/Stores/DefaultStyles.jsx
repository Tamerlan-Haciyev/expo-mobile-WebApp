import { createContext, useContext } from "react";

export const DefaultStylesContext = createContext(null);


export default function DefaultStyles({ children }) {
  const contextData = {
    backgroundColor: "RGBA(0, 0, 0)",
    color: "white",
    fontSize: "2rem",
    marginTop: "0.2rem",
    marginBottom: "0.2rem"
  }
  return (
    <DefaultStylesContext.Provider value={contextData}>
      {children}
    </DefaultStylesContext.Provider>
  )
}


export function useDefaultStyles() {
  return useContext(DefaultStylesContext);
}
