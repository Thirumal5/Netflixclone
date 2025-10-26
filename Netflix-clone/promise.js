fetch("https://www.omdbapi.com/?i=tt3896198&apikey=29f18d29")
  .then((res) => res.json())
  .then((data) => console.log("🎬 Movie Data:", data))
  .catch((err) => console.log("🚨 Error:", err))
  .finally(() => console.log("🏁 Finished fetching movie data"));
