import styles from './productCard.module.css';

function Card({ title, price }) {
  return (
    <article className={styles.cardItem}>
      <h3>{title}</h3>
      <p>{price}</p>
    </article>
  );
}
export default Card;
