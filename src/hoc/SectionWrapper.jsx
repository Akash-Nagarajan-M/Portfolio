const StarWrapper = (Component, idName) =>
  function HOC() {
    return (
      <section className="portfolio-section" id={idName}>
        <Component />
      </section>
    );
  };

export default StarWrapper;
