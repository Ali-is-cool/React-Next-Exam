import classes from "./Welcome.module.css";

const Welcome = () => {
  return (
    <section>
      <h1 className={classes["welcome"]}>Study</h1>

      <p className={classes["title"]}>
        Hello here you will find books about Physics, Chemistry, Biology!
      </p>
    </section>
  );
};

export default Welcome;
