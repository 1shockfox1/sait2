import styles from  './blog.module.css'
export default function Block({title}){
    return(
        <section className={styles.single_block}>
            <div className={styles.single_name}>
                <div className={styles.blue_line}></div>
                 <h1 className={styles.single_title}>{title}</h1>
            </div>
        </section>
        
    )
}