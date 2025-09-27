import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../api";
import styles from "./Vagas.module.scss";

const JobDetail = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);

  useEffect(() => {
    api.get(`/jobs/${id}`)
      .then((res) => setJob(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!job) return <p>Carregando vaga...</p>;

  return (
    <section className={styles.container}>
      <h1>{job.title}</h1>
      <p><b>Empresa:</b> {job.company}</p>
      <p>{job.description}</p>
      <p><b>Publicado por:</b> {job.User?.username}</p>
      <a href={`mailto:${job.User?.email}`} className={styles.applyBtn}>
        Candidatar-se
      </a>
    </section>
  );
};

export default JobDetail;