const accessKey = "ZOn_eNReTlLEYkK2cImxat6rKpx6V2pBlEtxcRX90uY";
const gallery = document.getElementById("gallery");

fetch(`https://api.unsplash.com/photos/random?count=9&query=nature&client_id=${accessKey}`)
  .then(res => res.json())
  .then(data => {
    gallery.innerHTML = "";

    data.forEach(photo => {
      const item = document.createElement("div");
      item.classList.add("gallery-item");
      item.innerHTML = `
        <img src="${photo.urls.small}" 
             alt="${photo.alt_description || 'Unsplash Photo'}"
             loading="lazy">
      `;
      gallery.appendChild(item);
    });
  })
  .catch(err => {
    console.error("Error fetching Unsplash images:", err);
    gallery.innerHTML = "<p class='loading'>⚠️ Failed to load images. Check your API key.</p>";
  });
