import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Home() {
  const { theme } = useContext(ThemeContext);

  return (
    <div className={`page ${theme}`}>
      <h1>Home Page</h1>
      <p>Global theme is working!</p>
    </div>
  );
}

export default Home;
