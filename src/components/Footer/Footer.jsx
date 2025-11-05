import styles from './Footer.module.css'

function Footer(){
    return(
        <>
        <div className={styles.container}>
            <h1 className={styles.footerTitle}>Popular Destinations</h1>

            <div className={styles.cards}>

                <div className={styles.leftCards}>
                    <div className={styles.card}>
                      <img src="bigSur.png" alt="" />
                      <h1>Big Sur</h1>
                      <p>California, USA</p>
                    </div>

                    <div className={styles.card}>
                      <img src="prescott.png" alt="" />
                      <h1>Prescott</h1>
                      <p>Arizona, USA</p>
                    </div>

                    <div className={styles.card}>
                      <img src="fortMayers.png" alt="" />
                      <h1>Fort Mayers</h1>
                      <p>Florida, USA</p>
                    </div>
                </div>
                
                <div className={styles.rightCards}>
                    <div className={styles.card}>
                      <img src="tucson.png" alt="" />
                      <h1>Tucson</h1>
                      <p>Arizona, USA</p>
                    </div>

                    <div className={styles.card}>
                      <img src="st.Joseph.png" alt="" />
                      <h1>St. Joseph</h1>
                      <p>Michigan, USA</p>
                    </div>

                    <div className={styles.card}>
                      <img src="madrid.png" alt="" />
                      <h1>Madrid</h1>
                      <p>Spain</p>
                    </div>
                </div>

     </div>
            
            

        </div>
        </>
    );
}
export default Footer