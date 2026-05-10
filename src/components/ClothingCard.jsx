export default function ClothingCard({ item, deleteClothe }) {
  return (
    <div style={{ border: "1px solid #ddd", padding: 10, borderRadius: 10 }}>

      <img
        src={item.image}
        alt={item.name}
        style={{ width: "100%", height: 200, objectFit: "cover" }}
      />

      <h3>{item.name}</h3>
      <p>{item.category}</p>
      <p>{item.color}</p>

      <button onClick={() => deleteClothe(item.id)}>
        Eliminar
      </button>

    </div>
  );
}