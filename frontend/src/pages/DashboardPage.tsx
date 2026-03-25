import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

import "../styles/layout.css";

const data = [
  { name: "Jan", value: 10 },
  { name: "Feb", value: 40 },
  { name: "Mar", value: 25 },
  { name: "Apr", value: 60 },
  { name: "May", value: 45 },
];

export default function DashboardPage() {
  return (
    <div className="layout">

      <Sidebar />

      <div className="main">

        <Navbar />

        <div className="content">

          <h2>Dashboard</h2>

          <div className="cards">

            <div className="card purple">
              <h3>Users</h3>
              <h2>1500</h2>
            </div>

            <div className="card blue">
              <h3>Sales</h3>
              <h2>$3400</h2>
            </div>

            <div className="card green">
              <h3>Visits</h3>
              <h2>900</h2>
            </div>

          </div>


          <div className="chart-box">

            <LineChart
              width={500}
              height={250}
              data={data}
            >
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line dataKey="value" />
            </LineChart>

          </div>

        </div>

      </div>

    </div>
  );
}