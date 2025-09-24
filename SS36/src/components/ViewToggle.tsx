import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../redux/store";
import { toggleView } from "../redux/viewSlice";

const ViewToggle: React.FC = () => {
  const mode = useSelector((state: RootState) => state.view.mode);
  const dispatch = useDispatch<AppDispatch>();

  const items = [1, 2, 3, 4]; 

  return (
    <div style={{ marginTop: "20px", textAlign: "center" }}>
      <button onClick={() => dispatch(toggleView())}>
        {mode === "list" ? "List mode" : "Grid mode"}
      </button>

      <div
        style={{
          display: "flex",
          flexDirection: mode === "list" ? "column" : "row",
          gap: "10px",
          marginTop: "20px",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {items.map((item) => (
          <div
            key={item}
            style={{
              background: "red",
              color: "#fff",
              padding: "10px 20px",
              borderRadius: "4px",
              textAlign: "center",
              minWidth: "50px",
            }}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ViewToggle;
