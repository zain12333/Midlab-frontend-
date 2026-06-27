import { createContext, useContext, useEffect, useReducer } from "react";

const parseJSON = (value) => {
  try {
    return JSON.parse(value);
  } catch (e) {
    return null;
  }
};

const getStringFromLocalStorage = (key) => {
  const value = localStorage.getItem(key);
  if (!value || value === "null") return null;
  return value;
};

const getUserFromLocalStorage = () => {
  const user = localStorage.getItem("user");
  return user ? parseJSON(user) : null;
};

const getTokenFromLocalStorage = () => getStringFromLocalStorage("token");
const getRoleFromLocalStorage = () => getStringFromLocalStorage("role");

const initialState = {
  user: getUserFromLocalStorage(),
  role: getRoleFromLocalStorage(),
  token: getTokenFromLocalStorage(),
};

export const authContext = createContext(initialState);

const authReducer = (state, action) => {
  switch (action.type) {
    case "LOGIN_START":
      return {
        user: null,
        role: null,
        token: null,
      };
    case "LOGIN_SUCCESS":
      return {
        user: action.payload.user,
        token: action.payload.token,
        role: action.payload.role,
      };
    case "LOGOUT":
      return {
        user: null,
        role: null,
        token: null,
      };

    default:
      return state;
  }
};

const isTokenExpired = (token) => {
  if (!token) return false;

  try {
    const [, payload] = token.split(".");
    if (!payload) return true;

    const decoded = JSON.parse(atob(payload));
    return decoded.exp ? decoded.exp * 1000 < Date.now() : false;
  } catch (error) {
    return true;
  }
};

export const AuthContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    if (state.token && isTokenExpired(state.token)) {
      dispatch({ type: "LOGOUT" });
      return;
    }

    if (state.user !== null) {
      localStorage.setItem("user", JSON.stringify(state.user));
    } else {
      localStorage.removeItem("user");
    }

    if (state.token !== null) {
      localStorage.setItem("token", state.token);
    } else {
      localStorage.removeItem("token");
    }

    if (state.role !== null) {
      localStorage.setItem("role", state.role);
    } else {
      localStorage.removeItem("role");
    }
  }, [state.user, state.token, state.role]);

  return (
    <authContext.Provider
      value={{
        user: state.user,
        token: state.token,
        role: state.role,
        dispatch,
      }}
    >
      {children}
    </authContext.Provider>
  );
};
