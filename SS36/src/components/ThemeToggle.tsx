import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../redux/store";
import { toggleTheme } from "../redux/themeSlice";

const ThemeToggle: React.FC = () => {
  const darkMode = useSelector((state: RootState) => state.theme.darkMode);
  const dispatch = useDispatch<AppDispatch>();

  const styles = {
    backgroundColor: darkMode ? "#333" : "#f9f9f9",
    color: darkMode ? "#fff" : "#000",
    padding: "20px",
    textAlign: "center" as const,
    borderRadius: "8px",
    marginTop: "20px",
  };

  return (
    <div style={styles}>
      <p>{darkMode ? "Dark" : "Light"}</p>
      <button onClick={() => dispatch(toggleTheme())}>
        Toggle Theme
      </button>
    </div>
  );
};

export default ThemeToggle;
