import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [products, setProducts] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    axios.get("http://localhost:8081/products")
      .then(res => setProducts(res.data));
  }, []);

  const deleteProduct = (id) => {
    axios.delete(`http://localhost:8081/products/${id}`);
    window.location.reload();
  };

  return (
    <div>
      <h2>Dashboard</h2>

      {products.map(p => (
        <div key={p.id}>
          <h3>{p.name}</h3>
          <p>{p.description}</p>

          {user?.role === "ADMIN" && (
            <button onClick={() => deleteProduct(p.id)}>Delete</button>
          )}
        </div>
      ))}
    </div>
  );
}

export default Dashboard;