import type { Cat } from "../../types/cat";

interface CatInfoProps {
  cat: Cat;
}

function CatInfo({ cat }: CatInfoProps) {
  return (
    <div>
      <img width="200px" src={cat.image} alt={cat.name} />
      <h3>{cat.name}</h3>
      <p>
        Age: <strong>{cat.age}</strong>
      </p>
      <p>Available: {cat.available ? "Yes" : "No"}</p>
    </div>
  );
}

export default CatInfo;
