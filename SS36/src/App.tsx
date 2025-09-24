import React from "react";
import Counter from "./components/Counter";
import NumberList from "./components/NumberList";
import ThemeToggle from "./components/ThemeToggle";
import ViewToggle from "./components/ViewToggle";
import SidebarMenu from "./components/SidebarMenu";
import LanguageSwitcher from "./components/LanguageSwitcher";

function App() {
  return (
    <div>
      <Counter />
      <NumberList/>
      <ThemeToggle/>
      <ViewToggle/>
      <SidebarMenu/>
      <LanguageSwitcher/>
    </div>
  );
}

export default App;
