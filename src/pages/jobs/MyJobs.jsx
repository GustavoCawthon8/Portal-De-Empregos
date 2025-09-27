import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api";
import styles from "./Vagas.module.scss";

const MyJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchJobs = async () => {
    try {
      const res = await api.get("/jobs/me/mine", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
      });

      console.log("Resposta da API:", res.data);

      const jobList = Array.isArray(res.data)
        ? res.data
        : res.data.jobs || [];

      setJobs(jobList);
      setError(null);
    } catch (err) {
      console.error("Erro ao buscar vagas:", err);
      setError("Não foi possível carregar suas vagas.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const deleteJob = async (id) => {
    try {
      await api.delete(`/jobs/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
      });
      fetchJobs();
    } catch (err) {
      console.error("Erro ao deletar vaga:", err);
      alert("Erro ao excluir a vaga. Tente novamente.");
    }
  };

  if (loading) return <p>Carregando suas vagas...</p>;
  if (error) return <p>{error}</p>;

  return (
    <section className={styles.container}>
      <h1>Minhas Vagas</h1>

      <Link to="/jobs/new" className={styles.createBtn}>
        + Criar Nova Vaga
      </Link>

      {jobs.length === 0 ? (
        <p>Você ainda não cadastrou nenhuma vaga.</p>
      ) : (
        <div className={styles.grid}>
          {jobs.map((job) => (
            <div key={job.id} className={styles.card}>
              <h2>{job.title}</h2>
              <p>{job.description?.substring(0, 80)}...</p>

              <div className={styles.actions}>
                <Link to={`/jobs/edit/${job.id}`}>Editar</Link>
                <button onClick={() => deleteJob(job.id)}>Excluir</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default MyJobs;