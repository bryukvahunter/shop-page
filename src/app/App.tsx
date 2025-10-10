import { Outlet } from "react-router";
import "./App.css";
import Header from "../shared/ui/header";

function App() {
  return (
    <div className="app">
      <Header />
      <main className="appMain">
        <Outlet />
      </main>
      <footer className="appFooter">Все права защищены</footer>
    </div>
  );
}

export default App;
