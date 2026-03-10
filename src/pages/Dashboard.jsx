import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  return <h1>Dashboard - Welcome, {user.username}!</h1>;
};

export default Dashboard;
