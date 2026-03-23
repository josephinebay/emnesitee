// 1. Åbn/luk menuen
function toggleMenu() {
  const menu = document.getElementById("mobile-menu");
  menu.style.width = menu.style.width === "100%" ? "0" : "100%";
}

// 2. DATA (HER ER DINE ORIGINALE LANGE TEKSTER)
const recipeData = {
  pesto: {
    title: "Pasta m. Pesto & Bagte Tomater",
    price: "12 kr. pr. person",
    time: "15 min",
    tag: " Hurtig",
    image: "pasta.jpg",
    ingredients: [
      { amount: 100, unit: "g", name: "Pasta (Penne eller Fusilli)" },
      { amount: 0.5, unit: "glas", name: "god Grøn Pesto" },
      { amount: 62.5, unit: "g", name: "Cherrytomater" },
      { amount: 12.5, unit: "g", name: "Solsikkekerner" },
      { amount: 0.25, unit: "potte", name: "Frisk basilikum" },
      { amount: 15, unit: "g", name: "Parmesan" },
    ],
    steps: [
      "Sæt en stor gryde med rigeligt saltet vand over at koge. Når vandet koger, tilsættes pastaen, som koges 'al dente' efter pakkens anvisning.",
      "Mens pastaen koger, halveres cherrytomaterne. Du kan enten lade dem være friske eller give dem 5 minutter på en pande med lidt olie for en sødere smag.",
      "Rist solsikkekernerne på en tør pande ved middel varme, indtil de er gyldne. Pas på, de brænder hurtigt på!",
      "Hæld vandet fra pastaen (gem evt. 1/2 dl af kogevandet). Bland pastaen med pesto og tilsæt kogevandet for at gøre saucen ekstra cremet.",
      "Vend tomaterne i og server straks med de ristede kerner og parmesan på toppen.",
    ],
    healthBenefits: [
      { ing: "Cherrytomater", benefit: "Rig på C-vitamin og antioxidanter, der styrker dit immunforsvar." },
      { ing: "Solsikkekerner", benefit: "Gode sunde fedtsyrer og E-vitamin, som er godt for din hud." },
      { ing: "Pasta", benefit: "Giver dig de nødvendige kulhydrater til en lang dag på studiet." },
    ],
  },
  pizza: {
    title: "Kartoffelpizza med Rosmarin",
    price: "15 kr. pr. person",
    time: "45 min",
    tag: " Favorit",
    image: "pizza.jpg",
    ingredients: [
      { amount: 1, unit: "stk", name: "færdig Pizzadej" },
      { amount: 2, unit: "stk", name: "Kartofler" },
      { amount: 1, unit: "kugle", name: "Mozzarella" },
      { amount: 0.5, unit: "spsk", name: "Olivenolie" },
      { amount: 0.5, unit: "kvist", name: "Rosmarin" },
      { amount: 1, unit: "knivspids", name: "Havsalt" },
    ],
    steps: [
      "Tænd ovnen på 225 grader (lad bagepladen blive inde, så den er varm).",
      "Skræl kartoflerne og skær dem i papirstynde skiver. Læg dem i koldt vand i 5 minutter og tør dem bagefter grundigt.",
      "Rul pizzadejen ud og pensl med et tyndt lag olivenolie.",
      "Fordel kartoffelskiverne taglagt over dejen. Riv mozzarellaen i mindre stykker og fordel den ovenpå.",
      "Drys med rosmarin og salt. Bag pizzaen i 12-15 minutter, indtil bunden er sprød.",
    ],
    healthBenefits: [
      { ing: "Kartofler", benefit: "En fantastisk kilde til kalium, som er vigtigt for dit hjerte og muskler." },
      { ing: "Rosmarin", benefit: "Indeholder stoffer, der kan hjælpe på koncentrationen." },
      { ing: "Hjemmelavet", benefit: "Du undgår unødigt sukkee og tilsætningsstoffer fra købe pizza." },
    ],
  },
  bowl: {
    title: "Sund Buddha Bowl",
    price: "20 kr. pr. person",
    time: "20 min",
    tag: " Sund",
    image: "bowl.jpg",
    ingredients: [
      { amount: 1, unit: "dl", name: "Ris" },
      { amount: 0.5, unit: "dåse", name: "Kikærter" },
      { amount: 0.5, unit: "stk", name: "Gulerødder" },
      { amount: 0.5, unit: "stk", name: "Agurk" },
      { amount: 30, unit: "g", name: "Edamamebønner" },
      { amount: 1, unit: "spsk", name: "Hummus" },
    ],
    steps: [
      "Kog risene efter pakkens anvisning med en smule salt.",
      "Dræn og skyl kikærterne. Steg dem evt. hurtigt på en pande med lidt krydderier for ekstra smag.",
      "Forbered dine grøntsager: Riv gulerødderne groft og skær agurken i mundrette tern.",
      "Anret risene i bunden af en skål og placer grøntsager og kikærter i små grupper ovenpå.",
      "Top med edamamebønner og en god klat dressing eller hummus.",
    ],
    healthBenefits: [
      { ing: "Edamamebønner", benefit: "En komplet proteinkilde med alle de vigtige aminosyrer." },
      { ing: "Gulerødder", benefit: "Højt indhold af betakaroten, som din krop omdanner til A-vitamin." },
      { ing: "Kikærter", benefit: "Giver masser af mættende fibre, der holder din mave glad." },
    ],
  },
  dahl: {
    title: "Indisk Dahl med Røde Linser",
    price: "10 kr. pr. person",
    time: "30 min",
    tag: " Nem",
    image: "dahl.jpg",
    ingredients: [
      { amount: 0.5, unit: "dl", name: "Røde linser" },
      { amount: 0.25, unit: "dåse", name: "Hakkede tomater" },
      { amount: 0.25, unit: "dåse", name: "Kokosmælk" },
      { amount: 0.25, unit: "stk", name: "Løg & Hvidløg" },
      { amount: 0.5, unit: "spsk", name: "Karry & Spidskommen" },
      { amount: 0.75, unit: "dl", name: "Ris" },
    ],
    steps: [
      "Hak løg og hvidløg fint og svits dem i en gryde with olie og krydderierne, indtil det dufter kraftigt.",
      "Skyl linserne grundigt og tilsæt dem til gryden sammen med tomater og kokosmælk.",
      "Lad retten simre under låg i ca. 20 minutter. Rør jævnligt, så det ikke brænder fast i bunden.",
      "Tilsæt lidt vand undervejs, hvis dahl'en bliver for tyk. Den skal være cremet.",
      "Smag til med salt og server rygende varm over kogte ris.",
    ],
    healthBenefits: [
      { ing: "Røde linser", benefit: "Billigt protein og jern" },
      { ing: "Gurkemeje", benefit: "Virker naturligt betændelseshæmmende i kroppen." },
      { ing: "Hvidløg", benefit: "Styrker immunforsvaret perfekt" },
    ],
  },
  friedrice: {
    title: "Budget-venlig Fried Rice",
    price: "14 kr. pr. person",
    time: "20 min",
    tag: " Wok",
    image: "fried-rice.jpg",
    ingredients: [
      { amount: 100, unit: "g", name: "Kogte ris" },
      { amount: 1, unit: "stk", name: "Æg" },
      { amount: 50, unit: "g", name: "Frosne ærter/majs" },
      { amount: 0.75, unit: "spsk", name: "Sojasauce" },
      { amount: 1, unit: "stk", name: "Forårsløg" },
    ],
    steps: [
      "Pisk æggene let sammen og steg dem på en pande som røræg. Tag dem af bagefter.",
      "Varm panden op med lidt olie og steg de kogte ris ved høj varme i 3-4 minutter.",
      "Vend de frosne grøntsager og de stegte æg i risene og lad det gennemvarme.",
      "Hæld sojasauce over og rør godt rundt. Server med fintsnittet forårsløg på toppen.",
    ],
    healthBenefits: [
      { ing: "Æg", benefit: "Indeholder næsten alle de vitaminer, din krop har brug for." },
      { ing: "Ærter", benefit: "Giver masser af mættende fibre og plante protein." },
      { ing: "Rester", benefit: "At bruge kolde ris fra dagen før reducerer madspild og sparer penge." },
    ],
  },
  suppe: {
    title: "Cremet Tomatsuppe",
    price: "11 kr. pr. person",
    time: "25 min",
    tag: "",
    image: "tomatsuppe.jpg",
    ingredients: [
      { amount: 0.5, unit: "dåse", name: "Hakkede tomater" },
      { amount: 0.25, unit: "stk", name: "Løg & Hvidløg" },
      { amount: 1.25, unit: "dl", name: "Bouillon" },
      { amount: 0.25, unit: "dl", name: "Fløde" },
      { amount: 1, unit: "kvist", name: "Basilikum" },
    ],
    steps: [
      "Hak løg og hvidløg og svits them i en gryde, indtil de er klare.",
      "Tilsæt hakkede tomater og bouillon. Lad suppen koge op og derefter simre i ca. 15 minutter.",
      "Blend suppen helt glat med en stavblender og tilsæt fløde.",
      "Smag til med salt, peber og en knivspids sukker. Server med brød.",
    ],
    healthBenefits: [
      { ing: "Varme tomater", benefit: "Indeholder lycopene, som beskytter kroppens celler." },
      { ing: "Hvidløg", benefit: "Naturens egen medicin mod forkølelse og snue." },
      { ing: "Væske", benefit: "En god måde at få dækket dit væskebehov gennem maden." },
    ],
  },
  burger: {
    title: "Vegetarisk Halloumi Burger",
    price: "19 kr. pr. person",
    time: "20 min",
    tag: "🍔 Weekend",
    image: "halloumi.jpg",
    ingredients: [
      { amount: 1, unit: "stk", name: "Burgerboller" },
      { amount: 50, unit: "g", name: "Halloumi ost" },
      { amount: 0.25, unit: "stk", name: "Avocado" },
      { amount: 1, unit: "håndfuld", name: "Salat og Tomat" },
      { amount: 1, unit: "spsk", name: "Chilimayo" },
    ],
    steps: [
      "Skær halloumi i tykke skiver og steg dem gyldne på en tør pande ved høj varme.",
      "Rist burgerbollerne på brødristeren eller panden.",
      "Mos avocadoen og smag til med lidt salt.",
      "Byg din burger: Mayo i bunden, salat, tomat, den stegte ost og avocadomos.",
    ],
    healthBenefits: [
      { ing: "Avocado", benefit: "Fyldt med de sunde fedtsyrer, som dit hjerte elsker." },
      { ing: "Halloumi", benefit: "En god kilde til protein og kalcium til dine knogler." },
      { ing: "Grønt", benefit: "Salat og tomat giver friskhed og vigtige vitaminer." },
    ],
  },
  aertepasta: {
    title: "Frisk Ærtepasta med Citron",
    price: "13 kr. pr. person",
    time: "15 min",
    tag: "🍋 Frisk",
    image: "ærtepasta.png",
    ingredients: [
      { amount: 100, unit: "g", name: "Pasta" },
      { amount: 50, unit: "g", name: "Frosne fine ærter" },
      { amount: 0.25, unit: "stk", name: "økologisk Citron" },
      { amount: 25, unit: "g", name: "Flødeost" },
    ],
    steps: [
      "Kog pastaen. Tilsæt de frosne ærter til vandet de sidste 2 minutter af kogetiden.",
      "Gem en kop af pastavandet og dræn resten.",
      "Vend straks pasta og ærter med flødeost, citronskal og citronsaft.",
      "Tilsæt pastavandet lidt efter lidt, indtil osten danner en cremet sauce.",
    ],
    healthBenefits: [
      { ing: "Citron", benefit: "Hjælper kroppen med at optage jern og giver masser af C-vitamin." },
      { ing: "Ærter", benefit: "Små grønne vitaminbomber med masser af fibre." },
      { ing: "Flødeost", benefit: "Giver god mæthed og tekstur uden at være for tung." },
    ],
  },
};

// 3. OPSKRIFT LOGIK
function loadRecipe() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const recipe = recipeData[id];
  if (recipe) {
    if (document.getElementById("recipe-title")) document.getElementById("recipe-title").innerText = recipe.title;
    if (document.getElementById("recipe-price")) document.getElementById("recipe-price").innerText = recipe.price;
    if (document.getElementById("recipe-time")) document.getElementById("recipe-time").innerText = "⏱️ " + recipe.time;
    if (document.getElementById("recipe-tag")) document.getElementById("recipe-tag").innerText = recipe.tag || "";
    if (document.getElementById("recipe-image")) document.getElementById("recipe-image").style.backgroundImage = `url(${recipe.image})`;
    updateIngredients();
    const stepList = document.getElementById("method-steps");
    if (stepList) {
      stepList.innerHTML = "";
      recipe.steps.forEach((step, index) => {
        stepList.innerHTML += `<div class="step"><span class="step-num">${index + 1}</span><p>${step}</p></div>`;
      });
    }
    const healthSection = document.getElementById("health-info");
    if (healthSection && recipe.healthBenefits) {
      healthSection.innerHTML = "<h3>Hvorfor er det sundt?</h3>";
      recipe.healthBenefits.forEach((item) => {
        healthSection.innerHTML += `<p><strong>${item.ing}:</strong> ${item.benefit}</p>`;
      });
      healthSection.style.display = "block";
    }
  }
}

function updateIngredients() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const recipe = recipeData[id];
  const servingsEl = document.getElementById("servings");
  const servings = servingsEl ? servingsEl.value : 1;
  const ingList = document.getElementById("ingredient-list");
  if (recipe && ingList) {
    ingList.innerHTML = "";
    recipe.ingredients.forEach((ing) => {
      let total = Math.round(ing.amount * servings * 100) / 100;
      ingList.innerHTML += `<li><input type="checkbox"> <span>${total} ${ing.unit} ${ing.name}</span></li>`;
    });
  }
}

// 4. FAVORIT LOGIK
function toggleFavorite(element, event) {
  event.stopPropagation();
  event.preventDefault();
  element.classList.toggle("active");

  let recipeId = "";
  const cardLink = element.closest(".card-link");
  if (cardLink) {
    recipeId = new URLSearchParams(new URL(cardLink.href).search).get("id");
  } else {
    recipeId = new URLSearchParams(window.location.search).get("id");
  }

  if (!recipeId) return;

  let favorites = JSON.parse(localStorage.getItem("myFavorites")) || [];
  if (element.classList.contains("active")) {
    if (!favorites.includes(recipeId)) favorites.push(recipeId);
  } else {
    favorites = favorites.filter((id) => id !== recipeId);
  }
  localStorage.setItem("myFavorites", JSON.stringify(favorites));

  if (document.getElementById("favorites-grid")) loadFavoritesPage();
}

function loadFavoritesPage() {
  const favGrid = document.getElementById("favorites-grid");
  if (!favGrid) return;

  const favorites = JSON.parse(localStorage.getItem("myFavorites")) || [];
  favGrid.innerHTML = "";

  if (favorites.length === 0) {
    favGrid.innerHTML = '<p class="empty-msg" style="grid-column: 1/-1; text-align: center; padding: 40px;">Du har ikke gemt nogen favoritter endnu.</p>';
    return;
  }

  favorites.forEach((id) => {
    const recipe = recipeData[id];
    if (recipe) {
      favGrid.innerHTML += `
        <a href="opskrift.html?id=${id}" class="card-link" style="text-decoration: none; color: inherit;">
          <div class="recipe-card">
            <div class="card-image" style="background-image: url('${recipe.image}'); height: 200px; background-size: cover; background-position: center; border-radius: 15px 15px 0 0;">
            </div>
            <div class="card-content" style="padding: 15px;">
              <h3>${recipe.title}</h3>
              <div class="card-meta"><span>💰 ${recipe.price}</span> <span>⏱️ ${recipe.time}</span></div>
            </div>
          </div>
        </a>`;
    }
  });
}

// 5. INITIALISERING
document.addEventListener("DOMContentLoaded", () => {
  loadRecipe();
  loadFavoritesPage();

  const favorites = JSON.parse(localStorage.getItem("myFavorites")) || [];
  document.querySelectorAll(".card-link").forEach((card) => {
    const id = new URLSearchParams(new URL(card.href).search).get("id");
    if (favorites.includes(id)) {
      const heart = card.querySelector(".favorite-btn");
      if (heart) heart.classList.add("active");
    }
  });
});
// SØGEFUNKTION
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.querySelector(".search-input");
  const recipeCards = document.querySelectorAll(".card-link");

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const value = e.target.value.toLowerCase();

      recipeCards.forEach((card) => {
        // Finder titlen inde i hvert kort
        const title = card.querySelector("h3").innerText.toLowerCase();

        // Hvis titlen indeholder det man har skrevet, vis kortet - ellers skjul det
        if (title.includes(value)) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    });
  }
});
