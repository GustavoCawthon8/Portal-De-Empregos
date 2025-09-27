import { useState } from "react";
import api from "../../api";
import { useEffect } from "react";
import styles from "./Home.module.scss";
import { Link } from "react-router-dom";

const VagasEmprego = ()=>{
    const [jobs, setJobs] = useState([]);

    useEffect(()=>{
        api.get("/jobs")
        .then((res)=> setJobs(res.data))
        .catch((err)=> console.error(err));
    }, [])

    return(
        <section className={styles.container}>
            <h1>Vagas Disponiveis</h1>
            <div className={styles.grid}>
                {jobs.map((job)=>(
                    <div key={job.id} className={styles.card}>
                        <h2>{job.titulo}</h2>
                        <p>{job.descricao.substring(0, 80)}...</p>
                        <Link to={`/vagas/${job.id}`}></Link>
                    </div>
                ))}
            </div>
        </section>
    )
}
export default VagasEmprego;