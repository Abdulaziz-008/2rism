import styles from './Title.module.css'



function Title(){
    return(
        <>
        <div className={styles.text}>
            <h1>Discover the most engaging places</h1>
            <button>Discover on 3D Globe</button>
        </div>
        </>
    );
}
export default Title