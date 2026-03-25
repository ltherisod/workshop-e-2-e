import {
  FaHome,
  FaChartBar,
  FaCog,
  FaAppStore,
} from "react-icons/fa";

export default function Sidebar() {
  return (
    <div className="sidebar">

      <h2>Dashboard</h2>

      <ul>
        <li><FaHome /> Dashboard</li>
        <li><FaChartBar /> Chart</li>
        <li><FaAppStore /> Apps</li>
        <li><FaCog /> Setting</li>
      </ul>

    </div>
  );
}