import styles from './Section.module.css'



function Section(){
    return(
        <>
        <div className={styles.Card}>

        <div className={styles.card_left}>

                <div className={styles.place}>
                <img src="location.png" alt="" />
                    <p><span id={styles.grey}>Location</span><br/> Explore nearby destinations </p>
                </div>

            <div className={styles.activity}>
                <img src="cycling.png" alt="" />
                    <p><span id={styles.grey}>Activity</span><br/>All Activities</p>
                </div>
        </div>
                
        <div className={styles.card_right}>

            <div className={styles.time}>
                <img src="timeTable.png" alt="" />
                    <p><span id={styles.grey}>When</span><br/>Choose Data</p>
                </div>

            <div className={styles.visitors}>
                <img  src="people.png" alt="" />
                    <p><span id={styles.grey}>Guests</span><br/>1 guest</p>
            </div>
        </div> 
                
            
            <div className={styles.search}>
                <img src="search.png" alt="" />
            </div>
            

        </div>
        </>
    );
}
export default Section