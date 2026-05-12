const templeDirectory = [
  city("Ayodhya", "Uttar Pradesh", ["Shri Ram Janmabhoomi Mandir", "Hanuman Garhi", "Kanak Bhawan"]),
  city("Varanasi", "Uttar Pradesh", ["Kashi Vishwanath Mandir", "Sankat Mochan Hanuman Mandir", "Durga Kund Mandir"]),
  city("Mathura", "Uttar Pradesh", ["Shri Krishna Janmabhoomi Mandir", "Dwarkadhish Mandir", "Gita Mandir"]),
  city("Vrindavan", "Uttar Pradesh", ["Banke Bihari Mandir", "Prem Mandir", "ISKCON Vrindavan"]),
  city("Prayagraj", "Uttar Pradesh", ["Alopi Devi Mandir", "Bade Hanuman Ji Mandir", "Mankameshwar Mandir"]),
  city("Lucknow", "Uttar Pradesh", ["Hanuman Setu Mandir", "Chandrika Devi Mandir", "Mankameshwar Mandir Lucknow"]),
  city("Delhi NCR", "Delhi", ["Akshardham Temple", "Jhandewalan Mandir", "Kalkaji Mandir", "Chhatarpur Mandir"]),
  city("Haridwar", "Uttarakhand", ["Mansa Devi Mandir", "Chandi Devi Mandir", "Daksheshwar Mahadev Mandir"]),
  city("Rishikesh", "Uttarakhand", ["Neelkanth Mahadev Mandir", "Bharat Mandir", "Trayambakeshwar Mandir"]),
  city("Kedarnath", "Uttarakhand", ["Kedarnath Temple", "Bhairavnath Temple"]),
  city("Badrinath", "Uttarakhand", ["Badrinath Temple", "Mata Murti Temple"]),
  city("Jaipur", "Rajasthan", ["Govind Dev Ji Temple", "Birla Mandir Jaipur", "Moti Dungri Ganesh Ji Temple"]),
  city("Udaipur", "Rajasthan", ["Jagdish Temple", "Eklingji Temple", "Neemach Mata Temple"]),
  city("Pushkar", "Rajasthan", ["Brahma Temple Pushkar", "Savitri Mata Temple", "Rangji Temple"]),
  city("Ahmedabad", "Gujarat", ["Shree Swaminarayan Mandir Kalupur", "Jagannath Temple Ahmedabad", "ISKCON Ahmedabad"]),
  city("Somnath", "Gujarat", ["Somnath Temple", "Bhalka Tirth", "Gita Mandir Somnath"]),
  city("Dwarka", "Gujarat", ["Dwarkadhish Temple", "Nageshwar Jyotirlinga Temple", "Rukmini Devi Temple"]),
  city("Mumbai", "Maharashtra", ["Siddhivinayak Temple", "Mahalakshmi Temple Mumbai", "Babulnath Mandir", "ISKCON Juhu"]),
  city("Pune", "Maharashtra", ["Dagdusheth Halwai Ganpati Temple", "Parvati Hill Temple", "Chaturshringi Temple"]),
  city("Nashik", "Maharashtra", ["Trimbakeshwar Jyotirlinga Temple", "Kalaram Temple", "Saptashrungi Devi Temple"]),
  city("Shirdi", "Maharashtra", ["Shirdi Sai Baba Samadhi Mandir", "Khandoba Mandir Shirdi"]),
  city("Ujjain", "Madhya Pradesh", ["Mahakaleshwar Jyotirlinga", "Kal Bhairav Temple Ujjain", "Harsiddhi Mata Temple"]),
  city("Indore", "Madhya Pradesh", ["Khajrana Ganesh Temple", "Annapurna Temple Indore", "Bada Ganpati Temple"]),
  city("Bhopal", "Madhya Pradesh", ["Birla Mandir Bhopal", "Gufa Mandir", "Kali Mandir Bhopal"]),
  city("Omkareshwar", "Madhya Pradesh", ["Omkareshwar Jyotirlinga Temple", "Mamleshwar Temple"]),
  city("Kolkata", "West Bengal", ["Kalighat Kali Temple", "Dakshineswar Kali Temple", "Birla Mandir Kolkata"]),
  city("Puri", "Odisha", ["Jagannath Temple Puri", "Gundicha Temple", "Loknath Temple Puri"]),
  city("Bhubaneswar", "Odisha", ["Lingaraj Temple", "Mukteswara Temple", "Rajarani Temple"]),
  city("Guwahati", "Assam", ["Kamakhya Temple", "Umananda Temple", "Balaji Temple Guwahati"]),
  city("Patna", "Bihar", ["Mahavir Mandir Patna", "Patan Devi Temple", "ISKCON Patna"]),
  city("Gaya", "Bihar", ["Vishnupad Temple", "Mangla Gauri Temple", "Mahabodhi Temple"]),
  city("Ranchi", "Jharkhand", ["Jagannath Temple Ranchi", "Pahari Mandir", "Sun Temple Ranchi"]),
  city("Bengaluru", "Karnataka", ["ISKCON Temple Bengaluru", "Bull Temple Bengaluru", "Dodda Ganapathi Temple"]),
  city("Mysuru", "Karnataka", ["Chamundeshwari Temple", "Sri Nandi Temple Mysuru", "Prasanna Krishnaswamy Temple"]),
  city("Udupi", "Karnataka", ["Sri Krishna Matha Udupi", "Anantheshwara Temple Udupi"]),
  city("Hyderabad", "Telangana", ["Birla Mandir Hyderabad", "Chilkur Balaji Temple", "Jagannath Temple Hyderabad"]),
  city("Warangal", "Telangana", ["Thousand Pillar Temple", "Bhadrakali Temple Warangal", "Ramappa Temple"]),
  city("Tirupati", "Andhra Pradesh", ["Sri Venkateswara Swamy Temple Tirumala", "Padmavathi Ammavari Temple", "Govindaraja Swamy Temple"]),
  city("Vijayawada", "Andhra Pradesh", ["Kanaka Durga Temple", "Subramanya Swamy Temple Vijayawada"]),
  city("Chennai", "Tamil Nadu", ["Kapaleeshwarar Temple", "Parthasarathy Temple", "Vadapalani Murugan Temple"]),
  city("Madurai", "Tamil Nadu", ["Meenakshi Amman Temple", "Koodal Azhagar Temple", "Alagar Kovil"]),
  city("Rameswaram", "Tamil Nadu", ["Ramanathaswamy Temple", "Kothandaramaswamy Temple"]),
  city("Kanchipuram", "Tamil Nadu", ["Kamakshi Amman Temple", "Ekambareswarar Temple", "Varadharaja Perumal Temple"]),
  city("Thiruvananthapuram", "Kerala", ["Padmanabhaswamy Temple", "Attukal Bhagavathy Temple", "Pazhavangadi Ganapathy Temple"]),
  city("Kochi", "Kerala", ["Chottanikkara Devi Temple", "Ernakulam Shiva Temple", "Sree Poornathrayeesa Temple"]),
  city("Guruvayur", "Kerala", ["Guruvayur Temple", "Mammiyur Mahadeva Temple"]),
  city("Panaji", "Goa", ["Mahalasa Narayani Temple", "Shri Mangeshi Temple", "Shanta Durga Temple"]),
  city("Chandigarh", "Chandigarh", ["Mansa Devi Temple Panchkula", "ISKCON Chandigarh", "Chandi Mandir"]),
  city("Amritsar", "Punjab", ["Durgiana Temple", "Mata Lal Devi Temple", "Shri Ram Tirath Temple"]),
  city("Jammu", "Jammu and Kashmir", ["Raghunath Temple Jammu", "Ranbireshwar Temple", "Bawe Wali Mata Temple"]),
  city("Katra", "Jammu and Kashmir", ["Vaishno Devi Mandir", "Bhairon Temple Vaishno Devi"]),
  city("Shimla", "Himachal Pradesh", ["Jakhu Temple", "Tara Devi Temple", "Kali Bari Temple Shimla"]),
  city("Dharamshala", "Himachal Pradesh", ["Chamunda Devi Temple", "Kunal Pathri Temple", "Aghanjar Mahadev Temple"]),
  city("Raipur", "Chhattisgarh", ["Mahamaya Temple Raipur", "Hatkeshwar Mahadev Temple", "ISKCON Raipur"]),
  city("Bhilai", "Chhattisgarh", ["Maitri Bagh Shiv Mandir", "Jagannath Mandir Bhilai"]),
  city("Dehradun", "Uttarakhand", ["Tapkeshwar Mahadev Temple", "Santoshi Mata Temple Dehradun"]),
  city("Gangtok", "Sikkim", ["Ganesh Tok", "Hanuman Tok", "Thakurbari Temple"]),
  city("Agartala", "Tripura", ["Tripura Sundari Temple", "Jagannath Temple Agartala", "Fourteen Gods Temple"]),
  city("Imphal", "Manipur", ["Shri Govindajee Temple", "Mahabali Temple Imphal"]),
];

const bhandaras = [
  {
    title: "Kashi Vishwanath Seva Bhoj",
    city: "varanasi",
    location: "Godowlia, Varanasi",
    time: "Serving 11:00 AM - 3:00 PM",
    menu: "Khichdi, aloo sabzi, gur, and jal seva",
    need: "volunteers",
    status: "Serving Soon",
  },
  {
    title: "Hanuman Mandir Mangal Bhandara",
    city: "delhi-ncr",
    location: "Connaught Place, Delhi NCR",
    time: "Every Tuesday, 12:30 PM",
    menu: "Puri sabzi, boondi, and chilled water",
    need: "supplies",
    status: "Needs Supplies",
  },
  {
    title: "Govind Dev Ji Annadaan",
    city: "jaipur",
    location: "Jaleb Chowk, Jaipur",
    time: "Sunday, 10:00 AM - 2:00 PM",
    menu: "Dal, rice, roti, halwa prasad",
    need: "sponsor",
    status: "Sponsor Open",
  },
];

const citySearch = document.querySelector("#citySearch");
const cityFilter = document.querySelector("#cityFilter");
const needFilter = document.querySelector("#needFilter");
const list = document.querySelector("#bhandaraList");
const templeList = document.querySelector("#templeList");
const templeMap = document.querySelector("#templeMap");
const form = document.querySelector("#joinForm");
const formNote = document.querySelector("#formNote");

function city(name, state, temples) {
  return {
    name,
    state,
    slug: slugify(name),
    temples: temples.map((templeName) => ({
      name: templeName,
      query: `${templeName}, ${name}, ${state}, India`,
    })),
  };
}

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function googleMapsUrl(query) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

function googleEmbedUrl(query) {
  return `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
}

function populateCities() {
  cityFilter.innerHTML = `
    <option value="all">All major cities</option>
    ${templeDirectory
      .map((item) => `<option value="${item.slug}">${item.name}, ${item.state}</option>`)
      .join("")}
  `;
}

function getVisibleCities() {
  const selectedCity = cityFilter.value;
  const search = citySearch.value.trim().toLowerCase();

  return templeDirectory.filter((item) => {
    const selectedMatch = selectedCity === "all" || item.slug === selectedCity;
    const searchTarget = `${item.name} ${item.state} ${item.temples.map((temple) => temple.name).join(" ")}`.toLowerCase();
    return selectedMatch && (!search || searchTarget.includes(search));
  });
}

function renderTemples() {
  const visibleCities = getVisibleCities();
  const firstTemple = visibleCities[0]?.temples[0];

  templeMap.parentElement.classList.remove("map-ready");
  templeMap.src = firstTemple
    ? googleEmbedUrl(firstTemple.query)
    : googleEmbedUrl("major Hindu temples India");

  templeList.innerHTML = visibleCities
    .map(
      (item) => `
        <section class="city-temple-group">
          <div class="city-heading">
            <h3>${item.name}</h3>
            <span>${item.state}</span>
          </div>
          <div class="mandir-grid">
            ${item.temples
              .map(
                (temple) => `
                  <article class="mandir-card">
                    <div>
                      <h4>${temple.name}</h4>
                      <p>${temple.query}</p>
                    </div>
                    <div class="mandir-actions">
                      <button class="map-button" type="button" data-query="${temple.query}">Show Map</button>
                      <a class="map-link" href="${googleMapsUrl(temple.query)}" target="_blank" rel="noopener">Google Location</a>
                    </div>
                  </article>
                `,
              )
              .join("")}
          </div>
        </section>
      `,
    )
    .join("");

  if (!visibleCities.length) {
    templeList.innerHTML = `
      <article class="bhandara-card">
        <div>
          <h3>No mandir found</h3>
          <p>Try another city, state, or temple name. The dataset is ready for more cities.</p>
        </div>
      </article>
    `;
  }
}

function renderBhandaras() {
  const city = cityFilter.value;
  const need = needFilter.value;
  const visible = bhandaras.filter((item) => {
    const cityMatch = city === "all" || item.city === city;
    const needMatch = need === "all" || item.need === need;
    return cityMatch && needMatch;
  });

  list.innerHTML = `
    <div class="mini-heading">
      <p class="section-kicker">Sample Bhandara Cards</p>
      <h3>Seva listings can be attached to the same city and mandir data.</h3>
    </div>
    ${
      visible.length
        ? visible
            .map(
              (item) => `
                <article class="bhandara-card">
                  <div>
                    <h3>${item.title}</h3>
                    <p>${item.menu}</p>
                    <div class="bhandara-meta" aria-label="${item.title} details">
                      <span>${item.location}</span>
                      <span>${item.time}</span>
                      <span>${item.need}</span>
                    </div>
                  </div>
                  <span class="status-pill">${item.status}</span>
                </article>
              `,
            )
            .join("")
        : `
          <article class="bhandara-card">
            <div>
              <h3>No bhandara sample for this filter</h3>
              <p>The mandir directory still works. Add live seva cards when backend data is ready.</p>
            </div>
          </article>
        `
    }
  `;
}

function renderDirectory() {
  renderTemples();
  renderBhandaras();
}

citySearch.addEventListener("input", () => {
  if (citySearch.value.trim()) {
    cityFilter.value = "all";
  }
  renderDirectory();
});
cityFilter.addEventListener("change", renderDirectory);
needFilter.addEventListener("change", renderBhandaras);

templeList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-query]");
  if (!button) return;
  templeMap.parentElement.classList.remove("map-ready");
  templeMap.src = googleEmbedUrl(button.dataset.query);
});

templeMap.addEventListener("load", () => {
  templeMap.parentElement.classList.add("map-ready");
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(form);
  const name = formData.get("name").toString().trim();
  formNote.textContent = `${name} seva card drafted. Connect this form to your backend when ready.`;
  form.reset();
});

populateCities();
renderDirectory();
