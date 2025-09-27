import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../api";
import styles from "./Vagas.module.scss";

const JobForm = () => {
  const { id } = useParams(); // se tiver ID -> edição
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (id) {
      api.get(`/jobs/${id}`).then((res) => {
        setTitle(res.data.title);
        setCompany(res.data.company);
        setDescription(res.data.description);
      });
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = { title, company, description };

    try {
      if (id) {
        await api.put(`/jobs/${id}`, data, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        });
      } else {
        await api.post("/jobs", data, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        });
      }
      navigate("/my-jobs");
    } catch (err) {
      console.error("Erro ao salvar vaga", err);
    }
  };

  return (
    <section className={styles.container}>
      <h1>{id ? "Editar Vaga" : "Criar Nova Vaga"}</h1>
      <form onSubmit={handleSubmit} className={styles.form}>
        <input
          type="text"
          placeholder="Título da vaga"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Empresa"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          required
        />
        <textarea
          placeholder="Descrição completa"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        ></textarea>
        <button type="submit">Salvar</button>
      </form>
    </section>
  );
};

export default JobForm;