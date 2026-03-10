import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../styles/main.scss"; //

const MainLayout = ({ children }) => {
  const { user } = useContext(AuthContext);

  return (
    <div className="app-container">
      <Header user={user} />
      <main>{children}</main>
      <Footer />
    </div>
  );
};

export default MainLayout;
