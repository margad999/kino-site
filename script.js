const favouriteMovies = [
  {
    title: "The Fast and the Furious",
    releaseDate: "2001-6-22",
    casts: ["paul walker", "vin diesel"],
    imbscore: 6.8,
    imgUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJYE9bf2XWrq-0C0U55Zih8vL3Z1cBvrdzR027q9lyaQ&s=10",
  },
  {
    title: "2 Fast 2 Furious ",
    releaseDate: "2003-6-03",
    casts: ["paul walker", "suki"],
    imbscore: 6,
    imgUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTonEV3JhTDAwWb5s1B3_1P0yox-4kXtlMzmMmWX2AcZg&s=10",
  },
  {
    title: "The Fast and the Furious: Tokyo Drift",
    releaseDate: "2006-6-16",
    casts: ["paul walker", "sung kang"],
    imbscore: 6.1,
    imgUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtEP3Nmlxd3E6R67yD1dThpcKBLX16NgX_pJMwk4EHUwwPpcRyD0QumpWX7lLTzgMMrTCHibBTOwahkj6Gu-6QnZcsMSAdKKDyLPu-l49xHg&s=10",
  },
  {
    title: "The Fast and the Furious",
    releaseDate: "2009-3-12",
    casts: ["paul walker", "vin diesel"],
    imbscore: 6.5,
    imgUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8CFyJrDpPiwRBqmFCAZ3OxDNPQODgX3CKV4ef28ChJw&s=10",
  },
  {
    title: "Fast & Furious 6",
    releaseDate: "2013-6-22",
    casts: ["paul walker", "dwayne jonhson"],
    imbscore: 7,
    imgUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQvTWWvvFOKZDbN3_cLiA4XcUHpukdydVcB1G7QQOzcA&s=10",
  },
  {
    title: "spider man brand new day",
    releaseDate: "2026-6-22",
    casts: ["tom holland", "zendaya"],
    imbscore: 7.9,
    imgUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyynXuga2ggk8oeT5QalpMkaC-XhRKX-XgST4ix0qwyg&s=10",
  },
  {
    title: "Karate Kid ",
    releaseDate: "2010-6-11",
    casts: ["jaden smith", "jackie chan"],
    imbscore: 6.3,
    imgUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS826x0Nxavcl2mlANv9lzLP5DMqWtm651dLbKAMfGI9A&s=10",
  },
  {
    title: "home alone",
    releaseDate: "1990-11-16",
    casts: ["macaulay culkin", "joe pseci", "daniel stern"],
    imbscore: 7.8,
    imgUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHK_FOnat28w5uhq1RKCyunssmIo-vrzuGpTukOIrigQ&s=10",
  },
  {
    title: "spider man 2",
    releaseDate: "2004-6-30",
    casts: ["tobey maguire", "kristen dunst"],
    imbscore: 7.5,
    imgUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5jRgkrDwnbQn08Z8H2sTf4hv99F1Y9csjCDMKyxlrsg&s=10",
  },
  {
    title: "The Fast x",
    releaseDate: "2023-5-19",
    casts: ["jason momoa", "vin diesel"],
    imbscore: 5.7,
    imgUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaODg4xPGvWytTgjS-8mOdGUMtYsLx_k-M1Npi5Fcikun8lsDem2FEOj72y9ae3j8sDj3zcPVewhUV_wcYc28_EyOXZncaty9XaceW-GREng&s=10",
  },
];
const container = document.getElementById("movies-container");

for (let i = 0; i < favouriteMovies.length; i++) {
  const Movie = favouriteMovies[i];

  const card = document.createElement("div");

  card.classList.add("card");

  const title = document.createElement("h2");
  const releaseDate = document.createElement("p");
  const score = document.createElement("div");
  const image = document.createElement("img");

  title.textContent = Movie.title;
  releaseDate.textContent = Movie.releaseDate;
  score.textContent = Movie.imbscore;
  image.src = Movie.imgUrl;

  card.appendChild(title);
  card.appendChild(releaseDate);
  card.appendChild(score);
  card.appendChild(image);

  container.appendChild(card);
}
