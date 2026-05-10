import { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";
import ClothingCard from "./components/ClothingCard";

export default function App() {
  // 👗 estado seguro
  const [clothes, setClothes] = useState([]);
  const [form, setForm] = useState({
    name: "",
    category: "",
    color: "",
    image: null,
  });

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("todos");

  // 📥 cargar datos
  useEffect(() => {
    getClothes();
  }, []);

  async function getClothes() {
    const { data, error } = await supabase
      .from("clothes")
      .select("*")
      .order("id", { ascending: false });

    if (error) {
      console.log(error);
      return;
    }

    setClothes(data || []);
  }

  // 📸 subir imagen (bucket: Closet Mafe)
  async function handleImage(e) {
    const file = e.target.files[0];
    if (!file) return;

    const fileName = `${Date.now()}-${file.name}`;

    const { error } = await supabase.storage
      .from("Closet Mafe")
      .upload(fileName, file);

    if (error) {
      console.log(error);
      return;
    }

    const { data } = supabase.storage
      .from("Closet Mafe")
      .getPublicUrl(fileName);

    setForm({ ...form, image: data.publicUrl });
  }

  // ➕ agregar prenda
  async function addClothe() {
    if (!form.name || !form.category || !form.color || !form.image) return;

    const { data, error } = await supabase
      .from("clothes")
      .insert([form])
      .select();

    if (error) {
      console.log(error);
      return;
    }

    setClothes([data[0], ...clothes]);

    setForm({
      name: "",
      category: "",
      color: "",
      image: null,
    });
  }

  // 🗑 eliminar
  async function deleteClothe(id) {
    await supabase.from("clothes").delete().eq("id", id);
    setClothes(clothes.filter((item) => item.id !== id));
  }

  // 🔍 filtro
  const filtered = clothes.filter((item) => {
    const matchSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchFilter =
      filter === "todos" ||
      item.category.toLowerCase() === filter;

    return matchSearch && matchFilter;
  });

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f8e8ee",
        padding: 20,
        fontFamily: "Arial",
      }}
    >
      <h1 style={{ color: "#6f4e37" }}>Mi Closet Mafe 👗</h1>

      {/* SEARCH + FILTER */}
      <div style={{ marginBottom: 20 }}>
        <input
          placeholder="Buscar..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ marginRight: 10 }}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="todos">Todos</option>
          <option value="camisas">Camisas</option>
          <option value="chaquetas">Chaquetas</option>
          <option value="pantalones">Pantalones</option>
          <option value="zapatos">Zapatos</option>
        </select>
      </div>

      {/* FORM */}
      <div
        style={{
          background: "#fff",
          padding: 15,
          borderRadius: 12,
          marginBottom: 20,
        }}
      >
        <input
          placeholder="Nombre"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
          style={{ margin: 5 }}
        />

        <input
          placeholder="Categoría"
          value={form.category}
          onChange={(e) =>
            setForm({ ...form, category: e.target.value })
          }
          style={{ margin: 5 }}
        />

        <input
          placeholder="Color"
          value={form.color}
          onChange={(e) =>
            setForm({ ...form, color: e.target.value })
          }
          style={{ margin: 5 }}
        />

        <input type="file" onChange={handleImage} />

        <button
          onClick={addClothe}
          style={{
            marginTop: 10,
            background: "#a26769",
            color: "white",
            padding: "8px 15px",
            borderRadius: 8,
            border: "none",
          }}
        >
          Agregar
        </button>
      </div>

      {/* GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(150px, 1fr))",
          gap: 20,
        }}
      >
        {filtered?.map((item) => (
          <div
            key={item.id}
            style={{
              background: "white",
              borderRadius: 10,
              overflow: "hidden",
              boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
            }}
          >
            <img
              src={item.image}
              style={{
                width: "100%",
                height: 150,
                objectFit: "cover",
              }}
            />

            <div style={{ padding: 10 }}>
              <h3 style={{ color: "#6f4e37" }}>
                {item.name}
              </h3>
              <p>{item.category}</p>
              <p>{item.color}</p>

              <button onClick={() => deleteClothe(item.id)}>
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}