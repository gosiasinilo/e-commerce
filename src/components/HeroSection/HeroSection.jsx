import classes from './HeroSection.module.scss';

export default function HeroSection() {
  return (
    <section className={classes.hero}>
      <img
        src="/../../src/assets/diary.jpg"
        alt="new collection"
        className={classes.image}
      />

      <div className={classes.overlay}>
        <h2>New Collection</h2>
        <p>COMING SOON!</p>
      </div>
    </section>
  );
}