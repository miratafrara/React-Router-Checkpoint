function Filter({ setFilterTitle, setFilterRating }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Filtrer par titre"
        onChange={(e) => setFilterTitle(e.target.value)}
        style={{ padding: "8px", marginRight: "10px" }}
      />

      <input
        type="number"
        min="0"
        max="5"
        placeholder="Note min"
        onChange={(e) => setFilterRating(Number(e.target.value))}
        style={{ padding: "8px", width: "100px" }}
      />
    </div>
  );
}

export default Filter;