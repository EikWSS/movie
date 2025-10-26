document.getElementById("myBtn").addEventListener("click", function () {
    
    let movieName = document.getElementById("myInput").value
    let myAPI = `https://www.omdbapi.com/?t=${encodeURIComponent(movieName)}&apikey=5fd7c476`

    fetch(myAPI)
        .then((response) => response.json())
        .then((data) => {
             console.log(data);
             console.log(data.Title);
             console.log(data.Country);

            if (!data.Title) {
                result.innerHTML = "Fant ingen film.";
                return;
            }

            result.innerHTML = `
                <h2>${data.Title}</h2>
                <p><b>Land:</b> ${data.Country}</p>
                <p><b>År:</b> ${data.Year}</p>
                <p><b>Sjanger:</b> ${data.Genre}</p>
                <img src="${data.Poster}">
            `;
        });
});

var bySearch = "mat";
  var randomPAge = (Math.round((Math.random() * 226) / 10))
 
  myBtn.addEventListener("click", function () {
    

  const randomAPI = `https://www.omdbapi.com/?s=${bySearch}&page=${randomPAge}&apikey=5fd7c476`;
  fetch(randomAPI)
    .then((response) => response.json())
    .then((data) => {
        var rndm = Math.round(Math.random()*10)
      console.log(data.Search[rndm].Poster);

      rec.innerHTML = `
      <img src="${data.Search[rndm].Poster}">
      <img src="${data.Search[rndm].Poster}">
    <img src="${data.Search[rndm].Poster}">
      `
      
      

      

    });
})







var bySearch = "you";
var randomPage = Math.floor(Math.random() * 22) + 1; 

myBtn.addEventListener("click", function () {
  const randomAPI = `https://www.omdbapi.com/?s=${bySearch}&page=${randomPage}&apikey=5fd7c476`;
  
  fetch(randomAPI)
    .then((response) => response.json())
    .then((data) => {
      if (!data.Search) {
        rec.innerHTML = "No results found.";
        return;
      }

      let usedIndexes = new Set();
      let posters = [];

      while (posters.length < 3 && posters.length < data.Search.length) {
        let rndm = Math.floor(Math.random() * data.Search.length);
        if (!usedIndexes.has(rndm)) {
          usedIndexes.add(rndm);
          posters.push(data.Search[rndm].Poster);
        }
      }

      rec.innerHTML = posters.map(p => `<img src="${p}" style="width:200px;">`).join('');
    })
    .catch((error) => {
      console.error("Error:", error);
    });
});
