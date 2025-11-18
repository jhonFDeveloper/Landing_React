const ItemListContainer = ({ greeting }) => {
  return (
    <section className="welcome-section">
      <div className="welcome-card">
        <h1>{greeting}</h1>
        <p>Pronto verás aquí todos nuestros productos</p>
      </div>
    </section>
  );
};

export default ItemListContainer;