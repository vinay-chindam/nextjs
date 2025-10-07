export default function CategoryPage({ params }) {
  return (
    <div>
      <h2>Category</h2>
      <p>Category: {params.category}</p>
    </div>
  );
}
