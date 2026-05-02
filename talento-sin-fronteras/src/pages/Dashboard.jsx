import "../styles/Dashboard.css";
import MetricCard from "../components/MetricCard";
import { Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,   
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { FaBell, FaEnvelope, FaCog } from "react-icons/fa";

// 👇 Registra todo UNA sola vez
ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend);

export default function Dashboard() {
  const stats = {
    views: 1200,
    posts: 8,
    projects: 3,
    likes: 450,
    rating: 4.5,
  };

  const barData = {
    labels: ["Enero", "Febrero", "Marzo"],
    datasets: [
      {
        label: "Ingresos",
        data: [10, 20, 30],
        backgroundColor: "rgba(79,172,254,0.6)",
      },
    ],
  };

  const doughnutData = {
    labels: ["Alcance", "Ranking", "Visualización"],
    datasets: [
      { data: [40, 13, 17], 
      backgroundColor: ["#4facfe", "#eb3030", "#185a9d"]
     }]
  };



  return (
    <div className="dashboard-layout">
      {/* Lateral izquierdo */}
      <aside className="left-panel">
        <button className="publish-btn">Panel principal</button>
        <button className="publish-btn">Dashboard</button>
        <button className="publish-btn">Subir proyecto</button>
        <button className="publish-btn">Registro</button>
        <button className="publish-btn">Salir sesión</button>
      </aside>

      {/* Centro */}
      <main className="dashboard-main">
        <h1>Dashboard</h1>
        <div className="stats-grid">
          <MetricCard title="Visualizaciones" value={stats.views} />
          <MetricCard title="Posts" value={stats.posts} />
          <MetricCard title="Proyectos" value={stats.projects} />
          <MetricCard title="Likes" value={stats.likes} />
          <MetricCard title="Rating" value={stats.rating} />
        </div>
        <div className="charts-row">
        <div className="chart-container bar-chart">
          <h2>Administrador de tiempo</h2>
            <Bar data={barData} />
        </div>
        <div className="chart-container doughnut-chart">
          <h3>Interacciones</h3>
            <Doughnut data={doughnutData} />
        </div>

</div>

<div className="charts-row">
  <div className="chart-container bar-chart">
    <h2>Crecimiento</h2>
    <Bar data={barData} />
  </div>
  <div className="chart-container doughnut-chart">
    <h3>Ventas por servicio</h3>
    <Doughnut data={doughnutData} />
  </div>
</div>

{/* Tablas debajo de las gráficas */}
<div className="tables-section">
  <div className="table-container">
    <h3>Ultimas Pedidos</h3>
    <table>
      <thead>
        <tr>
          <th>ID</th><th>Producto</th><th>Fecha</th><th>Status</th><th>Tracking</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>#00052</td><td>Canción</td><td>01 Jan 2023</td><td>Pending</td><td>SR0021P</td></tr>
        <tr><td>#051134</td><td>Libro</td><td>03 Jan 2023</td><td>Delivered</td><td>PQ1132G</td></tr>
      </tbody>
    </table>
  </div>

  <div className="table-container">
    <h3>Ventas Recientes</h3>
    <table>
      <thead>
        <tr><th>Fecha</th><th>Nombre</th><th>Monto</th></tr>
      </thead>
      <tbody>
        <tr><td>01 Feb 2023</td><td>Robert</td><td>$50.000</td></tr>
        <tr><td>03 Feb 2023</td><td>Smith</td><td>$76.000</td></tr>
      </tbody>
    </table>
  </div>
</div>
      </main>

      {/* Lateral derecho */}
      <aside className="right-panel">
        <FaBell className="side-icon" />
        <FaEnvelope className="side-icon" />
        <FaCog className="side-icon" />
      </aside>
    </div>
  );
}
