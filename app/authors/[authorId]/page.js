export default function AuthorPage({ params }) {
  return (
    <div>
      <h2>Author Profile</h2>
      <p>Author ID: {params.authorId}</p>
    </div>
  );
}
