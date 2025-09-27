import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api";
import styles from "./Homme.module.scss";

import JobDetail from "../jobs/JobDetail";
import MyJobs from "../jobs/MyJobs";
import JobForm from "../jobs/JobForm";

const Home = () => {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState("myJobs"); // controle das abas
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    api
      .get("/user/profile", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((response) => setUser(response.data.user))
      .catch(() => {
        setUser(null);
        localStorage.removeItem("token");
        navigate("/login");
      });
  }, [navigate, token]);

  if (!user) return <p>Carregando...</p>;

  return (
    <section className={styles.container}>
      <h1>Bem-vindo, {user.username}</h1>

      {/* Abas */}
      <div className={styles.tabs}>
        <button
          className={activeTab === "myJobs" ? styles.active : ""}
          onClick={() => setActiveTab("myJobs")}
        >
          Minhas Vagas
        </button>
        <button
          className={activeTab === "createJob" ? styles.active : ""}
          onClick={() => setActiveTab("createJob")}
        >
          Criar Vaga
        </button>
        <button
          className={activeTab === "details" ? styles.active : ""}
          onClick={() => setActiveTab("details")}
        >
          Detalhes
        </button>
      </div>

      {/* Conteúdo das abas */}
      <div className={styles.tabContent}>
        {activeTab === "myJobs" && <MyJobs />}
        {activeTab === "createJob" && <JobForm />}
        {activeTab === "details" && <JobDetail />}
      </div>
    </section>
  );
};

export default Home;