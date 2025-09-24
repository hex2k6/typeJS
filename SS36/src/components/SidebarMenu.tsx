import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../redux/store";
import { toggleMenu } from "../redux/menuSlice";

import {
  AppstoreOutlined,
  UserOutlined,
  DatabaseOutlined,
  BarChartOutlined,
  FileOutlined,
  MenuFoldOutlined,
} from "@ant-design/icons";

const menuItems = [
  { key: "dashboard", label: "Bảng điều khiển", icon: <AppstoreOutlined /> },
  { key: "account", label: "Tài khoản", icon: <UserOutlined /> },
  { key: "asset", label: "Tài sản", icon: <DatabaseOutlined /> },
  { key: "stat", label: "Thống kê", icon: <BarChartOutlined /> },
  { key: "file", label: "Tài liệu", icon: <FileOutlined /> },
];

const SidebarMenu: React.FC = () => {
  const collapsed = useSelector((state: RootState) => state.menu.collapsed);
  const dispatch = useDispatch<AppDispatch>();

  return (
    <div
      style={{
        width: collapsed ? "60px" : "200px",
        background: "#001529",
        color: "#fff",
        height: "100vh",
        padding: "10px",
        transition: "all 0.3s",
      }}
    >
      {menuItems.map((item) => (
        <div
          key={item.key}
          style={{
            display: "flex",
            alignItems: "center",
            padding: "10px",
            cursor: "pointer",
            gap: "10px",
          }}
        >
          {item.icon}
          {!collapsed && <span>{item.label}</span>}
        </div>
      ))}

      <div
        onClick={() => dispatch(toggleMenu())}
        style={{
          marginTop: "20px",
          padding: "10px",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <MenuFoldOutlined />
        {!collapsed && <span>Thu gọn</span>}
      </div>
    </div>
  );
};

export default SidebarMenu;
