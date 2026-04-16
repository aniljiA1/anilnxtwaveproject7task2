import { useNavigate } from "react-router-dom";

export default function ProductCard({ product }) {
  const navigate = useNavigate();

  return (
    <div onClick={() => navigate(`/product/${product.id}`)}>
      <img src={product.image} width="100" />
      <h3>{product.title}</h3>
      <p>${product.price}</p>
    </div>
  );
}
