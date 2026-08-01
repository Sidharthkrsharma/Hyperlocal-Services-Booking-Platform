fetch("http://localhost:5000/api/providers/nearby?longitude=77.5946&latitude=12.9716")
  .then(res => res.json())
  .then(data => {
    console.log("RESPONSE:", data);
    process.exit(0);
  })
  .catch(err => {
    console.error("ERROR:", err.message);
    process.exit(1);
  });
