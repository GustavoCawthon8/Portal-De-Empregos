import React from "react";
import { Link } from "react-router-dom";
import styles from "./Option.module.scss";

const Option = ()=>{
  return(
    <section className={styles.container}>
        <h1>O que voce<br></br> deseja fazer?</h1>
        <div className={styles.options}>
            <Link to="/register">Contrar</Link>
            <Link to="/vagas">Arrumar um emprego</Link>
        </div>
    </section>
  )
}

export default Option;