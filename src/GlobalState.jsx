import React, { useEffect, useCallback, useState } from "react";

const initialGlobalState = {
  count: 0,
  todos: [] // { id, text, completed }
};

export const GlobalState = React.createContext();

export const GlobalStateProvider = function ({ children }) {
  const [state, setState] = useState(initialGlobalState ?? {});

  const setGlobalState = useCallback(
    (data = {}) => {
      const newState = { ...state };

      Object.keys(data).forEach((key) => {
        newState[key] = data[key];
      });

      setState(newState);
    },
    [state]
  );

  useEffect(() => {
    GlobalState.set = setGlobalState;
  }, [setGlobalState]);

  return (
    <GlobalState.Provider value={state}>{children}</GlobalState.Provider>
  );
};

export const useGlobalState = () => React.useContext(GlobalState);

// Optional: debug helper in the browser console
if (typeof window !== "undefined") {
  window.GlobalState = GlobalState;
}
