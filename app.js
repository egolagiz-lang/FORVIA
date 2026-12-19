const STORAGE_KEY = "yesiltabak-foods";
const GOAL_KEY = "yesiltabak-goal";
const MOTIVATION_KEY = "yesiltabak-last-motivation";
const LOCAL_CHAT_KEY = "yesiltabak-chat-preview";
const MEAL_PLAN_KEY = "yesiltabak-weekly-plan";
const SHOPPING_CHECK_KEY = "yesiltabak-shopping-checks";
const ACHIEVEMENT_KEY = "yesiltabak-earned-achievements";
const LOCAL_AUTH_ACCOUNTS_KEY = "yesiltabak-local-accounts";
const LOCAL_AUTH_SESSION_KEY = "yesiltabak-local-auth-session";

const foodForm = document.querySelector("#food-form");
const foodList = document.querySelector("#food-list");
const calculatorForm = document.querySelector("#calculator-form");
const calorieResult = document.querySelector("#calorie-result");
const chatForm = document.querySelector("#chat-form");
const chatMessages = document.querySelector("#chat-messages");
const chatStatus = document.querySelector("#chat-status");
const chatFeedback = document.querySelector("#chat-feedback");
const chatNicknameInput = document.querySelector("#chat-nickname");
const chatMessageInput = document.querySelector("#chat-message");
const chatSendButton = document.querySelector("#chat-send-button");
const foodNameInput = document.querySelector("#food-name");
const foodQuantityInput = document.querySelector("#food-quantity");
const foodCategorySelect = document.querySelector("#food-category");
const foodCatalogOptions = document.querySelector("#food-catalog-options");
const foodCatalogHint = document.querySelector("#food-catalog-hint");
const calendarGrid = document.querySelector("#calendar-grid");
const calendarMonthLabel = document.querySelector("#calendar-month-label");
const calendarMonthSummary = document.querySelector("#calendar-month-summary");
const calendarDatePicker = document.querySelector("#calendar-date-picker");
const selectedDayTitle = document.querySelector("#selected-day-title");
const habitCount = document.querySelector("#habit-count");
const habitProgressFill = document.querySelector("#habit-progress-fill");
const habitList = document.querySelector("#habit-list");
const calendarFeedback = document.querySelector("#calendar-feedback");
const authForm = document.querySelector("#auth-form");
const authFormView = document.querySelector("#auth-form-view");
const authAccountView = document.querySelector("#auth-account-view");
const authNameField = document.querySelector("#auth-name-field");
const authNameInput = document.querySelector("#auth-name");
const authEmailInput = document.querySelector("#auth-email");
const authAtButton = document.querySelector("#auth-at-button");
const authPasswordInput = document.querySelector("#auth-password");
const authSubmit = document.querySelector("#auth-submit");
const authSubmitLabel = document.querySelector("#auth-submit-label");
const authStatus = document.querySelector("#auth-status");
const authFeedback = document.querySelector("#auth-feedback");
const authAccountName = document.querySelector("#auth-account-name");
const logoDialog = document.querySelector("#logo-dialog");
const mealPlanForm = document.querySelector("#meal-plan-form");
const mealPlanDateInput = document.querySelector("#plan-date");
const mealPlanDishInput = document.querySelector("#plan-dish");
const mealPlanIngredientsInput = document.querySelector("#plan-ingredients");
const plannedMealsList = document.querySelector("#planned-meals");
const shoppingList = document.querySelector("#shopping-list");
const shoppingCount = document.querySelector("#shopping-count");
const plannerWeekLabel = document.querySelector("#planner-week-label");
const plannerFeedback = document.querySelector("#planner-feedback");
const achievementGrid = document.querySelector("#achievement-grid");
const achievementCount = document.querySelector("#achievement-count");
const achievementFeedback = document.querySelector("#achievement-feedback");

function listen(element, eventName, handler) {
  if (element) element.addEventListener(eventName, handler);
}

let authMode = "signup";
let localAuthMode = false;
const foodCatalog = [
  { name: "Yulaf ezmesi", category: "Tahıl ve ekmek", calories: 389, protein: 16.9, carbs: 66.3, fat: 6.9 },
  { name: "Pirinç, pişmiş", category: "Tahıl ve ekmek", calories: 130, protein: 2.7, carbs: 28.2, fat: 0.3 },
  { name: "Bulgur, pişmiş", category: "Tahıl ve ekmek", calories: 83, protein: 3.1, carbs: 18.6, fat: 0.2 },
  { name: "Tam buğday ekmeği", category: "Tahıl ve ekmek", calories: 247, protein: 13, carbs: 41, fat: 4.2 },
  { name: "Karabuğday, pişmiş", category: "Tahıl ve ekmek", calories: 92, protein: 3.4, carbs: 19.9, fat: 0.6 },
  { name: "Kinoa, pişmiş", category: "Tahıl ve ekmek", calories: 120, protein: 4.4, carbs: 21.3, fat: 1.9 },
  { name: "Makarna, pişmiş", category: "Tahıl ve ekmek", calories: 157, protein: 5.8, carbs: 30.9, fat: 0.9 },
  { name: "Beyaz ekmek", category: "Tahıl ve ekmek", calories: 266, protein: 8.9, carbs: 49.4, fat: 3.3 },

  { name: "Yumurta", category: "Protein", calories: 155, protein: 12.6, carbs: 1.1, fat: 10.6 },
  { name: "Tavuk göğsü, pişmiş", category: "Protein", calories: 165, protein: 31, carbs: 0, fat: 3.6 },
  { name: "Dana eti, pişmiş", category: "Protein", calories: 250, protein: 26, carbs: 0, fat: 15 },
  { name: "Somon, pişmiş", category: "Protein", calories: 206, protein: 22.1, carbs: 0, fat: 12.4 },
  { name: "Ton balığı, suda", category: "Protein", calories: 116, protein: 25.5, carbs: 0, fat: 0.8 },
  { name: "Hindi göğsü, pişmiş", category: "Protein", calories: 135, protein: 29, carbs: 0, fat: 1.6 },
  { name: "Karides, pişmiş", category: "Protein", calories: 99, protein: 24, carbs: 0.2, fat: 0.3 },
  { name: "Tofu", category: "Protein", calories: 76, protein: 8.1, carbs: 1.9, fat: 4.8 },

  { name: "Yoğurt", category: "Süt ürünleri", calories: 61, protein: 3.5, carbs: 4.7, fat: 3.3 },
  { name: "Süt", category: "Süt ürünleri", calories: 61, protein: 3.2, carbs: 4.8, fat: 3.3 },
  { name: "Beyaz peynir", category: "Süt ürünleri", calories: 264, protein: 14, carbs: 4, fat: 21 },
  { name: "Kefir", category: "Süt ürünleri", calories: 56, protein: 3.3, carbs: 4.5, fat: 2 },
  { name: "Lor peyniri", category: "Süt ürünleri", calories: 98, protein: 11, carbs: 3.4, fat: 4.3 },
  { name: "Ayran", category: "Süt ürünleri", calories: 35, protein: 2, carbs: 2.5, fat: 1.5 },
  { name: "Kaşar peyniri", category: "Süt ürünleri", calories: 403, protein: 25, carbs: 1.3, fat: 33 },

  { name: "Mercimek, pişmiş", category: "Baklagil", calories: 116, protein: 9, carbs: 20, fat: 0.4 },
  { name: "Nohut, haşlanmış", category: "Baklagil", calories: 164, protein: 8.9, carbs: 27.4, fat: 2.6 },
  { name: "Kuru fasulye, pişmiş", category: "Baklagil", calories: 127, protein: 8.7, carbs: 22.8, fat: 0.5 },
  { name: "Barbunya, pişmiş", category: "Baklagil", calories: 127, protein: 8.7, carbs: 22.8, fat: 0.5 },
  { name: "Bezelye, pişmiş", category: "Baklagil", calories: 81, protein: 5.4, carbs: 14.5, fat: 0.4 },

  { name: "Domates", category: "Sebze", calories: 18, protein: 0.9, carbs: 3.9, fat: 0.2 },
  { name: "Salatalık", category: "Sebze", calories: 15, protein: 0.7, carbs: 3.6, fat: 0.1 },
  { name: "Patates, haşlanmış", category: "Sebze", calories: 87, protein: 1.9, carbs: 20.1, fat: 0.1 },
  { name: "Brokoli", category: "Sebze", calories: 34, protein: 2.8, carbs: 6.6, fat: 0.4 },
  { name: "Ispanak", category: "Sebze", calories: 23, protein: 2.9, carbs: 3.6, fat: 0.4 },
  { name: "Havuç", category: "Sebze", calories: 41, protein: 0.9, carbs: 9.6, fat: 0.2 },
  { name: "Kırmızı biber", category: "Sebze", calories: 31, protein: 1, carbs: 6, fat: 0.3 },
  { name: "Mantar", category: "Sebze", calories: 22, protein: 3.1, carbs: 3.3, fat: 0.3 },
  { name: "Soğan", category: "Sebze", calories: 40, protein: 1.1, carbs: 9.3, fat: 0.1 },
  { name: "Marul", category: "Sebze", calories: 15, protein: 1.4, carbs: 2.9, fat: 0.2 },
  { name: "Kabak", category: "Sebze", calories: 17, protein: 1.2, carbs: 3.1, fat: 0.3 },
  { name: "Karnabahar", category: "Sebze", calories: 25, protein: 1.9, carbs: 5, fat: 0.3 },
  { name: "Patlıcan", category: "Sebze", calories: 25, protein: 1, carbs: 6, fat: 0.2 },
  { name: "Taze fasulye", category: "Sebze", calories: 31, protein: 1.8, carbs: 7, fat: 0.1 },

  { name: "Muz", category: "Meyve", calories: 89, protein: 1.1, carbs: 22.8, fat: 0.3 },
  { name: "Elma", category: "Meyve", calories: 52, protein: 0.3, carbs: 13.8, fat: 0.2 },
  { name: "Avokado", category: "Meyve", calories: 160, protein: 2, carbs: 8.5, fat: 14.7 },
  { name: "Portakal", category: "Meyve", calories: 47, protein: 0.9, carbs: 11.8, fat: 0.1 },
  { name: "Çilek", category: "Meyve", calories: 32, protein: 0.7, carbs: 7.7, fat: 0.3 },
  { name: "Armut", category: "Meyve", calories: 57, protein: 0.4, carbs: 15, fat: 0.1 },
  { name: "Üzüm", category: "Meyve", calories: 69, protein: 0.7, carbs: 18.1, fat: 0.2 },
  { name: "Kivi", category: "Meyve", calories: 61, protein: 1.1, carbs: 14.7, fat: 0.5 },
  { name: "Karpuz", category: "Meyve", calories: 30, protein: 0.6, carbs: 7.6, fat: 0.2 },
  { name: "Hurma", category: "Meyve", calories: 282, protein: 2.5, carbs: 75, fat: 0.4 },
  { name: "Mandalina", category: "Meyve", calories: 53, protein: 0.8, carbs: 13.3, fat: 0.3 },

  { name: "Badem", category: "Kuruyemiş ve tohum", calories: 579, protein: 21.2, carbs: 21.6, fat: 49.9 },
  { name: "Ceviz", category: "Kuruyemiş ve tohum", calories: 654, protein: 15.2, carbs: 13.7, fat: 65.2 },
  { name: "Antep fıstığı", category: "Kuruyemiş ve tohum", calories: 562, protein: 20.2, carbs: 27.2, fat: 45.3 },
  { name: "Fındık", category: "Kuruyemiş ve tohum", calories: 628, protein: 15, carbs: 16.7, fat: 60.8 },
  { name: "Chia tohumu", category: "Kuruyemiş ve tohum", calories: 486, protein: 16.5, carbs: 42.1, fat: 30.7 },
  { name: "Kabak çekirdeği", category: "Kuruyemiş ve tohum", calories: 559, protein: 30.2, carbs: 10.7, fat: 49 },

  { name: "Zeytinyağı", category: "Yağ ve sos", calories: 884, protein: 0, carbs: 0, fat: 100 },
  { name: "Tereyağı", category: "Yağ ve sos", calories: 717, protein: 0.9, carbs: 0.1, fat: 81 },
  { name: "Tahin", category: "Yağ ve sos", calories: 595, protein: 17, carbs: 21, fat: 53 },

  { name: "Sade kahve", category: "İçecek", calories: 2, protein: 0.1, carbs: 0, fat: 0 },
  { name: "Şekersiz siyah çay", category: "İçecek", calories: 1, protein: 0, carbs: 0.3, fat: 0 },
  { name: "Portakal suyu", category: "İçecek", calories: 45, protein: 0.7, carbs: 10.4, fat: 0.2 },

  { name: "Bitter çikolata", category: "Atıştırmalık", calories: 598, protein: 7.8, carbs: 45.9, fat: 42.6 },
  { name: "Bal", category: "Atıştırmalık", calories: 304, protein: 0.3, carbs: 82.4, fat: 0 }
];
const planMealOrder = ["Kahvaltı", "Öğle yemeği", "Akşam yemeği", "Ara öğün"];
const trackedHabits = [
  { id: "water", icon: "💧", name: "Su takibimi yaptım", description: "Gün içinde su içmeyi hatırladım." },
  { id: "movement", icon: "🌿", name: "Hareket için zaman ayırdım", description: "Kendime uygun şekilde hareket ettim." },
  { id: "meals", icon: "🍽", name: "Öğünlerimi günlüğe ekledim", description: "Günlük beslenme kaydımı tuttum." }
];
const achievements = [
  { id: "first-meal", icon: "🥗", title: "İlk öğün kaydı", description: "Beslenme günlüğüne ilk kaydını ekle.", goal: 1, getProgress: (stats) => stats.mealEntries },
  { id: "meal-week", icon: "📅", title: "7 günlük günlük", description: "Yedi farklı günde öğün kaydı oluştur.", goal: 7, getProgress: (stats) => stats.mealDays },
  { id: "first-habit", icon: "🌱", title: "İlk alışkanlık", description: "Takviminde ilk alışkanlığını tamamla.", goal: 1, getProgress: (stats) => stats.habitChecks },
  { id: "habit-week", icon: "🌿", title: "İstikrarlı adımlar", description: "Yedi farklı günde alışkanlıklarını işaretle.", goal: 7, getProgress: (stats) => stats.habitDays },
  { id: "first-plan", icon: "🗓️", title: "Planlı başlangıç", description: "Haftalık planına ilk öğününü ekle.", goal: 1, getProgress: (stats) => stats.plannedMeals },
  { id: "planner-five", icon: "🧺", title: "Planlama yıldızı", description: "Toplam beş öğün için önceden plan yap.", goal: 5, getProgress: (stats) => stats.plannedMeals },
  { id: "food-variety", icon: "🌈", title: "Renkli tabak", description: "Günlüğüne beş farklı yiyecek ekle.", goal: 5, getProgress: (stats) => stats.uniqueFoods },
  { id: "breakfast-five", icon: "☀️", title: "Güne güzel başla", description: "Beş kahvaltı kaydı oluştur.", goal: 5, getProgress: (stats) => stats.breakfastEntries },
  { id: "plan-three-days", icon: "🗓️", title: "Haftayı planla", description: "Üç farklı gün için öğün planı hazırla.", goal: 3, getProgress: (stats) => stats.plannedDays },
  { id: "complete-habit-day", icon: "✨", title: "Tam bir gün", description: "Bir günde üç alışkanlığın tamamını işaretle.", goal: 1, getProgress: (stats) => stats.completeHabitDays },
  { id: "habit-streak-five", icon: "🔥", title: "Beş günlük seri", description: "Beş gün üst üste en az bir alışkanlık işaretle.", goal: 5, getProgress: (stats) => stats.bestHabitStreak },
  { id: "meal-entries-thirty", icon: "📖", title: "Günlük tutkunu", description: "Beslenme günlüğüne toplam 30 kayıt ekle.", goal: 30, getProgress: (stats) => stats.mealEntries }
];
const dailyMotivations = [
  "Bugün kendin için seçtiğin her iyi şey, daha iyi hissettiğin yarına atılmış bir adım!",
  "Küçük başla, istikrarlı ilerle. Büyük değişimler böyle filizlenir.",
  "Kusursuz bir gün değil, kendine iyi baktığın bir an yeter. Hadi, o anı bugün yarat!",
  "Bedenin senin evin. Ona bugün sevgiyle ve güzel seçimlerle iyi bak.",
  "Dün dünde kaldı; bugün yeni bir başlangıç için harika bir fırsat!",
  "Her dengeli öğün, hedeflerine doğru attığın güçlü bir adım. Sen yapabilirsin!",
  "Kendinle yarış, kendi hızında ilerle. Attığın her adım değerli.",
  "Bir öğün her şeyi belirlemez; önemli olan kendine iyi bakmaya devam etmek.",
  "Bugün su iç, derin bir nefes al ve kendinle gurur duy. İyi gidiyorsun!",
  "Alışkanlıklar bir günde değil, her gün seçtiğin küçük adımlarla oluşur.",
  "Kendine verdiğin emek boşa gitmez. Sabırla devam et, değişimi hissedeceksin.",
  "Sen sadece bir hedefe değil, daha iyi hissettiğin bir yaşama doğru ilerliyorsun."
];

let foods = loadFoods();
let calorieGoal = loadGoal();
let habitRecords = loadHabitRecords();
let earnedAchievementIds = loadEarnedAchievements();
let selectedHabitDate = new Date();
let viewedCalendarMonth = new Date(selectedHabitDate.getFullYear(), selectedHabitDate.getMonth(), 1);
let mealPlans = loadMealPlans();
let checkedShoppingItems = loadCheckedShoppingItems();
let plannerWeekStart = getWeekStart(new Date());
let supabaseClient = null;
let isLocalDemoMode = false;
const receivedChatMessages = new Map();
const demoChatMessages = [
  { id: "sample-1", nickname: "Ece", message: "Bugün kendime güzel bir kahvaltı hazırladım, güne harika başladım 🌿" },
  { id: "sample-2", nickname: "Mert", message: "Küçük adımlarla devam! Hepimize keyifli ve dengeli bir gün olsun." },
  { id: "sample-3", nickname: "Deniz", message: "Ara öğün için meyve ve yoğurt tercih ettim. Sizin gününüz nasıl gidiyor?" }
];

function loadFoods() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved.filter(isValidFood) : [];
  } catch (error) {
    console.error("Beslenme kayıtları okunamadı:", error);
    return [];
  }
}

function isValidFood(food) {
  return food && typeof food.id === "string" && typeof food.name === "string"
    && typeof food.meal === "string" && Number.isFinite(food.calories)
    && Number.isFinite(food.protein) && Number.isFinite(food.carbs)
    && Number.isFinite(food.fat) && typeof food.date === "string"
    && (food.quantityGrams === undefined || (Number.isFinite(food.quantityGrams) && food.quantityGrams >= 0))
    && /^\d{4}-\d{2}-\d{2}$/.test(food.date)
    && localDateKey(new Date(`${food.date}T12:00:00`)) === food.date;
}

function loadGoal() {
  const saved = Number(localStorage.getItem(GOAL_KEY));
  return Number.isFinite(saved) && saved > 0 ? saved : null;
}

function loadHabitRecords() {
  try {
    const saved = JSON.parse(localStorage.getItem("yesiltabak-habit-records") || "{}");
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) return {};
    return Object.fromEntries(Object.entries(saved)
      .filter(([date, habits]) => /^\d{4}-\d{2}-\d{2}$/.test(date) && habits && typeof habits === "object")
      .map(([date, habits]) => [date, Object.fromEntries(
        trackedHabits.filter((habit) => habits[habit.id] === true).map((habit) => [habit.id, true])
      )]));
  } catch (error) {
    console.error("Takvim kayıtları okunamadı:", error);
    if (calendarFeedback) calendarFeedback.textContent = "Önceki takvim kayıtları yüklenemedi.";
    return {};
  }
}

function saveHabitRecords() {
  try {
    localStorage.setItem("yesiltabak-habit-records", JSON.stringify(habitRecords));
    calendarFeedback.textContent = "";
    return true;
  } catch (error) {
    console.error("Takvim kayıtları kaydedilemedi:", error);
    calendarFeedback.textContent = "Takvim tarayıcıya kaydedilemedi. Tarayıcı depolama alanını kontrol et.";
    return false;
  }
}

function loadEarnedAchievements() {
  try {
    const saved = JSON.parse(localStorage.getItem(ACHIEVEMENT_KEY) || "[]");
    if (!Array.isArray(saved)) return new Set();
    const knownIds = new Set(achievements.map((achievement) => achievement.id));
    return new Set(saved.filter((id) => typeof id === "string" && knownIds.has(id)));
  } catch (error) {
    console.error("Kazanılan rozetler okunamadı:", error);
    if (achievementFeedback) {
      achievementFeedback.textContent = "Önceki rozet kayıtları yüklenemedi.";
      achievementFeedback.hidden = false;
    }
    return new Set();
  }
}

function saveEarnedAchievements() {
  try {
    localStorage.setItem(ACHIEVEMENT_KEY, JSON.stringify(Array.from(earnedAchievementIds)));
    if (achievementFeedback) {
      achievementFeedback.textContent = "";
      achievementFeedback.hidden = true;
    }
    return true;
  } catch (error) {
    console.error("Kazanılan rozetler kaydedilemedi:", error);
    if (achievementFeedback) {
      achievementFeedback.textContent = "Rozetlerin tarayıcıya kaydedilemedi. Depolama alanını kontrol et.";
      achievementFeedback.hidden = false;
    }
    return false;
  }
}

function loadMealPlans() {
  try {
    const saved = JSON.parse(localStorage.getItem(MEAL_PLAN_KEY) || "[]");
    if (!Array.isArray(saved)) return [];
    return saved.filter((item) => item && typeof item.id === "string"
      && typeof item.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(item.date)
      && localDateKey(new Date(`${item.date}T12:00:00`)) === item.date
      && planMealOrder.includes(item.meal) && typeof item.dish === "string"
      && Array.isArray(item.ingredients) && item.ingredients.length > 0
      && item.ingredients.every((ingredient) => typeof ingredient === "string" && ingredient.trim()));
  } catch (error) {
    console.error("Haftalık plan kayıtları okunamadı:", error);
    if (plannerFeedback) plannerFeedback.textContent = "Önceki öğün planı yüklenemedi.";
    return [];
  }
}

function saveMealPlans() {
  try {
    localStorage.setItem(MEAL_PLAN_KEY, JSON.stringify(mealPlans));
    plannerFeedback.textContent = "";
    return true;
  } catch (error) {
    console.error("Haftalık plan kaydedilemedi:", error);
    plannerFeedback.textContent = "Plan tarayıcıya kaydedilemedi. Depolama alanını kontrol et.";
    return false;
  }
}

function loadCheckedShoppingItems() {
  try {
    const saved = JSON.parse(localStorage.getItem(SHOPPING_CHECK_KEY) || "[]");
    return new Set(Array.isArray(saved) ? saved.filter((item) => typeof item === "string") : []);
  } catch (error) {
    console.error("Alışveriş listesi durumu okunamadı:", error);
    return new Set();
  }
}

function saveCheckedShoppingItems() {
  try {
    localStorage.setItem(SHOPPING_CHECK_KEY, JSON.stringify(Array.from(checkedShoppingItems)));
    plannerFeedback.textContent = "";
  } catch (error) {
    console.error("Alışveriş listesi durumu kaydedilemedi:", error);
    plannerFeedback.textContent = "Alışveriş listesi tarayıcıya kaydedilemedi.";
  }
}

function getWeekStart(date) {
  const start = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12);
  start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
  return start;
}

function getPlannerWeekDates() {
  return Array.from({ length: 7 }, (_value, index) => {
    const date = new Date(plannerWeekStart);
    date.setDate(date.getDate() + index);
    return date;
  });
}

function normalizeIngredient(ingredient) {
  return ingredient.trim().toLocaleLowerCase("tr-TR").replace(/\s+/g, " ");
}

function localDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function saveFoods() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(foods));
  } catch (error) {
    console.error("Beslenme kayıtları kaydedilemedi:", error);
    alert("Kayıtların tarayıcıya kaydedilemedi. Tarayıcı depolama alanını kontrol et.");
  }
}

function formatNumber(value) {
  return new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 1 }).format(value);
}

function setProgress(selector, value, max) {
  const element = document.querySelector(selector);
  const percent = max > 0 ? Math.min((value / max) * 100, 100) : 0;
  element.style.width = `${percent}%`;
}

function renderFoods() {
  if (!foodList) return;
  renderAchievements();
  const todaysFoods = foods.filter((food) => food.date === localDateKey());
  const totals = todaysFoods.reduce((sum, food) => ({
    calories: sum.calories + food.calories,
    protein: sum.protein + food.protein,
    carbs: sum.carbs + food.carbs,
    fat: sum.fat + food.fat
  }), { calories: 0, protein: 0, carbs: 0, fat: 0 });

  document.querySelector("#total-calories").textContent = formatNumber(totals.calories);
  document.querySelector("#total-protein").textContent = formatNumber(totals.protein);
  document.querySelector("#total-carbs").textContent = formatNumber(totals.carbs);
  document.querySelector("#total-fat").textContent = formatNumber(totals.fat);
  document.querySelector("#entry-count").textContent = `${todaysFoods.length} kayıt`;
  document.querySelector("#calorie-goal-label").textContent = calorieGoal
    ? `${formatNumber(calorieGoal)} kcal hedef`
    : "günlük hedef";

  if (calorieGoal) {
    const remaining = calorieGoal - totals.calories;
    document.querySelector("#calorie-remaining").textContent = remaining >= 0
      ? `${formatNumber(remaining)} kcal kaldı`
      : `${formatNumber(Math.abs(remaining))} kcal hedefin üzerinde`;
    setProgress("#calorie-progress", totals.calories, calorieGoal);
  } else {
    document.querySelector("#calorie-remaining").textContent = "Hedefini hesapla";
    setProgress("#calorie-progress", 0, 1);
  }

  setProgress("#protein-progress", totals.protein, 100);
  setProgress("#carbs-progress", totals.carbs, 250);
  setProgress("#fat-progress", totals.fat, 70);

  if (todaysFoods.length === 0) {
    foodList.innerHTML = '<div class="empty-state">Henüz öğün eklemedin.<br>İlk yediklerini yukarıdan ekleyebilirsin 🌱</div>';
    renderProgressReport();
    return;
  }

  const mealIcons = { "Kahvaltı": "☀", "Öğle yemeği": "◉", "Akşam yemeği": "☾", "Ara öğün": "✳" };
  foodList.innerHTML = todaysFoods.map((food) => {
    const macros = [
      food.protein > 0 ? `Protein ${formatNumber(food.protein)}g` : "",
      food.carbs > 0 ? `Karbonhidrat ${formatNumber(food.carbs)}g` : "",
      food.fat > 0 ? `Yağ ${formatNumber(food.fat)}g` : ""
    ].filter(Boolean);
    const portion = food.quantityGrams > 0 ? `${formatNumber(food.quantityGrams)} g` : "";
    const detail = [food.meal, portion, ...macros].filter(Boolean).join(" · ");
    return `<article class="food-entry">
      <span class="meal-icon" aria-hidden="true">${mealIcons[food.meal] || "✳"}</span>
      <div class="entry-info"><p class="entry-name">${escapeHtml(food.name)}</p><p class="entry-detail">${escapeHtml(detail)}</p></div>
      <span class="entry-calories">${formatNumber(food.calories)} <span>kcal</span></span>
      <button class="remove-entry" type="button" data-remove="${escapeHtml(food.id)}" aria-label="${escapeHtml(food.name)} kaydını sil">×</button>
    </article>`;
  }).join("");
  renderProgressReport();
}

function renderAchievements() {
  const habitEntries = Object.values(habitRecords);
  const habitDateKeys = Object.entries(habitRecords)
    .filter(([, record]) => trackedHabits.some((habit) => record[habit.id] === true))
    .map(([date]) => date);
  const stats = {
    mealEntries: foods.length,
    mealDays: new Set(foods.map((food) => food.date)).size,
    uniqueFoods: new Set(foods.map((food) => food.name.trim().toLocaleLowerCase("tr-TR")).filter(Boolean)).size,
    breakfastEntries: foods.filter((food) => food.meal === "Kahvaltı").length,
    habitChecks: habitEntries.reduce((total, record) => total
      + trackedHabits.filter((habit) => record[habit.id] === true).length, 0),
    habitDays: habitDateKeys.length,
    completeHabitDays: habitEntries.filter((record) => trackedHabits.every((habit) => record[habit.id] === true)).length,
    bestHabitStreak: getBestHabitStreak(habitDateKeys),
    plannedMeals: mealPlans.length,
    plannedDays: new Set(mealPlans.map((plan) => plan.date)).size
  };

  let earnedNewAchievement = false;
  achievements.forEach((achievement) => {
    if (achievement.getProgress(stats) >= achievement.goal && !earnedAchievementIds.has(achievement.id)) {
      earnedAchievementIds.add(achievement.id);
      earnedNewAchievement = true;
    }
  });
  if (earnedNewAchievement) saveEarnedAchievements();
  if (!achievementGrid) return;
  achievementCount.textContent = `${earnedAchievementIds.size} / ${achievements.length} rozet`;
  achievementGrid.replaceChildren();

  achievements.forEach((achievement) => {
    const progress = achievement.getProgress(stats);
    const unlocked = earnedAchievementIds.has(achievement.id);
    const currentProgress = Math.min(progress, achievement.goal);
    const card = document.createElement("article");
    card.className = `achievement-card${unlocked ? " unlocked" : ""}`;

    const top = document.createElement("div");
    top.className = "achievement-card-top";
    const icon = document.createElement("span");
    icon.className = "achievement-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = achievement.icon;
    const status = document.createElement("span");
    status.className = "achievement-status";
    status.textContent = unlocked ? "Kazanıldı" : "Kilitli";
    top.append(icon, status);

    const details = document.createElement("div");
    details.className = "achievement-details";
    const title = document.createElement("h4");
    title.className = "achievement-title";
    title.textContent = achievement.title;
    const description = document.createElement("p");
    description.className = "achievement-description";
    description.textContent = achievement.description;
    details.append(title, description);

    const progressArea = document.createElement("div");
    progressArea.className = "achievement-progress";
    const progressLabel = document.createElement("span");
    progressLabel.className = "achievement-progress-label";
    progressLabel.textContent = unlocked ? "Tamamlandı" : `${currentProgress} / ${achievement.goal}`;
    const progressTrack = document.createElement("div");
    progressTrack.className = "achievement-progress-track";
    progressTrack.setAttribute("role", "progressbar");
    progressTrack.setAttribute("aria-valuemin", "0");
    progressTrack.setAttribute("aria-valuemax", String(achievement.goal));
    progressTrack.setAttribute("aria-valuenow", String(unlocked ? achievement.goal : currentProgress));
    progressTrack.setAttribute("aria-label", `${achievement.title} ilerlemesi`);
    const progressFill = document.createElement("div");
    progressFill.className = "achievement-progress-fill";
    progressFill.style.width = `${(unlocked ? achievement.goal : currentProgress) / achievement.goal * 100}%`;
    progressTrack.append(progressFill);
    progressArea.append(progressLabel, progressTrack);

    card.append(top, details, progressArea);
    achievementGrid.append(card);
  });
}

function getBestHabitStreak(dateKeys) {
  let bestStreak = 0;
  let currentStreak = 0;
  let previousDay = null;
  const orderedDays = Array.from(new Set(dateKeys))
    .filter((date) => /^\d{4}-\d{2}-\d{2}$/.test(date)
      && localDateKey(new Date(`${date}T12:00:00`)) === date)
    .sort();

  orderedDays.forEach((date) => {
    const day = Date.parse(`${date}T00:00:00Z`);
    currentStreak = previousDay !== null && day - previousDay === 86400000
      ? currentStreak + 1
      : 1;
    bestStreak = Math.max(bestStreak, currentStreak);
    previousDay = day;
  });
  return bestStreak;
}

function updateFoodNutritionFromCatalog() {
  const search = foodNameInput.value.trim().toLocaleLowerCase("tr-TR");
  const item = foodCatalog.find((food) => food.name.toLocaleLowerCase("tr-TR") === search);
  if (!item) {
    foodCatalogHint.textContent = "Kategori seçerek yiyecekleri filtrele veya kendi yiyeceğini yaz. Katalog değerleri yaklaşık değerlerdir.";
    return;
  }

  const quantity = Number(foodQuantityInput.value);
  if (!Number.isFinite(quantity) || quantity <= 0) return;
  const multiplier = quantity / 100;
  document.querySelector("#food-calories").value = String(Math.round(item.calories * multiplier));
  document.querySelector("#food-protein").value = String(Math.round(item.protein * multiplier * 10) / 10);
  document.querySelector("#food-carbs").value = String(Math.round(item.carbs * multiplier * 10) / 10);
  document.querySelector("#food-fat").value = String(Math.round(item.fat * multiplier * 10) / 10);
  foodCatalogHint.textContent = `${item.name} · ${item.category}: ${quantity} g için yaklaşık değerler hesaplandı.`;
}

function renderFoodCatalogOptions() {
  const selectedCategory = foodCategorySelect.value;
  const filteredFoods = selectedCategory === "all"
    ? foodCatalog
    : foodCatalog.filter((food) => food.category === selectedCategory);
  foodCatalogOptions.replaceChildren();
  filteredFoods.forEach((food) => {
    const option = document.createElement("option");
    option.value = food.name;
    foodCatalogOptions.append(option);
  });
}

function initializeFoodCatalog() {
  renderFoodCatalogOptions();
  listen(foodCategorySelect, "change", renderFoodCatalogOptions);
  listen(foodNameInput, "input", updateFoodNutritionFromCatalog);
  listen(foodQuantityInput, "input", updateFoodNutritionFromCatalog);
}

function renderHabitCalendar() {
  if (!calendarGrid) return;
  const year = viewedCalendarMonth.getFullYear();
  const month = viewedCalendarMonth.getMonth();
  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const mondayOffset = (firstDay.getDay() + 6) % 7;
  const selectedDateKey = localDateKey(selectedHabitDate);
  const todayKey = localDateKey();
  const monthKey = `${year}-${String(month + 1).padStart(2, "0")}`;

  calendarDatePicker.value = selectedDateKey;
  calendarMonthLabel.textContent = new Intl.DateTimeFormat("tr-TR", {
    month: "long",
    year: "numeric"
  }).format(firstDay);
  calendarGrid.replaceChildren();

  for (let blank = 0; blank < mondayOffset; blank += 1) {
    const emptyCell = document.createElement("span");
    emptyCell.className = "calendar-empty-cell";
    emptyCell.setAttribute("aria-hidden", "true");
    calendarGrid.append(emptyCell);
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = new Date(year, month, day);
    const dateKey = localDateKey(date);
    const completed = trackedHabits.filter((habit) => habitRecords[dateKey]?.[habit.id] === true);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "calendar-day";
    button.dataset.calendarDate = dateKey;
    if (dateKey === selectedDateKey) button.classList.add("selected");
    if (dateKey === todayKey) button.classList.add("today");
    button.setAttribute("aria-pressed", String(dateKey === selectedDateKey));
    button.setAttribute("aria-label", `${new Intl.DateTimeFormat("tr-TR", {
      weekday: "long", day: "numeric", month: "long"
    }).format(date)}, ${completed.length} / ${trackedHabits.length} alışkanlık tamamlandı`);

    const dayNumber = document.createElement("span");
    dayNumber.className = "calendar-day-number";
    dayNumber.textContent = String(day);
    const dots = document.createElement("span");
    dots.className = "calendar-day-dots";
    dots.setAttribute("aria-hidden", "true");
    trackedHabits.forEach((habit) => {
      const dot = document.createElement("span");
      dot.className = `calendar-day-dot${completed.some((item) => item.id === habit.id) ? " done" : ""}`;
      dots.append(dot);
    });
    button.append(dayNumber, dots);
    calendarGrid.append(button);
  }

  const monthlyRecords = Object.entries(habitRecords).filter(([date, record]) => date.startsWith(monthKey)
    && trackedHabits.some((habit) => record[habit.id] === true));
  const monthlyCompletions = monthlyRecords.reduce((total, [, record]) => total
    + trackedHabits.filter((habit) => record[habit.id] === true).length, 0);
  calendarMonthSummary.textContent = `${monthlyRecords.length} gün işaretlendi · ${monthlyCompletions} alışkanlık tamamlandı`;
  renderSelectedDayHabits();
  renderAchievements();
  renderProgressReport();
}

function renderSelectedDayHabits() {
  const dateKey = localDateKey(selectedHabitDate);
  const selectedDateHabits = habitRecords[dateKey] || {};
  const completedCount = trackedHabits.filter((habit) => selectedDateHabits[habit.id] === true).length;

  selectedDayTitle.textContent = new Intl.DateTimeFormat("tr-TR", {
    weekday: "long", day: "numeric", month: "long", year: "numeric"
  }).format(selectedHabitDate);
  habitCount.textContent = `${completedCount} / ${trackedHabits.length}`;
  habitProgressFill.style.width = `${(completedCount / trackedHabits.length) * 100}%`;
  habitList.replaceChildren();

  trackedHabits.forEach((habit) => {
    const completed = selectedDateHabits[habit.id] === true;
    const button = document.createElement("button");
    button.type = "button";
    button.className = `habit-toggle${completed ? " completed" : ""}`;
    button.dataset.habitId = habit.id;
    button.setAttribute("aria-pressed", String(completed));

    const icon = document.createElement("span");
    icon.className = "habit-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = habit.icon;
    const copy = document.createElement("span");
    copy.className = "habit-copy";
    const name = document.createElement("span");
    name.className = "habit-name";
    name.textContent = habit.name;
    const description = document.createElement("span");
    description.className = "habit-description";
    description.textContent = habit.description;
    copy.append(name, description);
    const check = document.createElement("span");
    check.className = "habit-check";
    check.setAttribute("aria-hidden", "true");
    check.textContent = "✓";
    button.append(icon, copy, check);
    habitList.append(button);
  });
}

function renderProgressReport() {
  if (!document.querySelector("#report-chart")) return;
  const today = new Date();
  const days = [];

  for (let offset = 6; offset >= 0; offset -= 1) {
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - offset, 12);
    const dateKey = localDateKey(date);
    const dayFoods = foods.filter((food) => food.date === dateKey);
    const calories = dayFoods.reduce((total, food) => total + food.calories, 0);
    const completedHabits = trackedHabits.filter((habit) => habitRecords[dateKey]?.[habit.id] === true).length;
    days.push({ date, dateKey, entryCount: dayFoods.length, calories, completedHabits });
  }

  const loggedDays = days.filter((day) => day.entryCount > 0);
  const calorieTotal = loggedDays.reduce((total, day) => total + day.calories, 0);
  const habitTotal = days.reduce((total, day) => total + day.completedHabits, 0);
  document.querySelector("#report-average-calories").textContent = loggedDays.length
    ? formatNumber(Math.round(calorieTotal / loggedDays.length))
    : "—";
  document.querySelector("#report-logged-days").textContent = `${loggedDays.length} / 7`;
  document.querySelector("#report-habit-total").textContent = `${habitTotal} / ${days.length * trackedHabits.length}`;

  const dateFormatter = new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "short" });
  document.querySelector("#report-range").textContent = `${dateFormatter.format(days[0].date)} – ${dateFormatter.format(today)}`;
  const chart = document.querySelector("#report-chart");
  chart.replaceChildren();
  const maximumCalories = Math.max(calorieGoal || 0, ...days.map((day) => day.calories), 1);

  days.forEach((day) => {
    const row = document.createElement("div");
    row.className = "report-day-row";
    row.setAttribute("aria-label", `${dateFormatter.format(day.date)}: ${day.entryCount ? `${formatNumber(day.calories)} kcal` : "öğün kaydı yok"}, ${day.completedHabits} / ${trackedHabits.length} alışkanlık`);

    const dateLabel = document.createElement("div");
    dateLabel.className = "report-date";
    const weekday = document.createElement("strong");
    weekday.textContent = new Intl.DateTimeFormat("tr-TR", { weekday: "short" }).format(day.date);
    const shortDate = document.createElement("span");
    shortDate.textContent = dateFormatter.format(day.date);
    dateLabel.append(weekday, shortDate);

    const track = document.createElement("div");
    track.className = "report-bar-track";
    track.setAttribute("aria-hidden", "true");
    const fill = document.createElement("div");
    fill.className = "report-bar-fill";
    fill.style.width = `${Math.min((day.calories / maximumCalories) * 100, 100)}%`;
    track.append(fill);
    if (calorieGoal) {
      const target = document.createElement("span");
      target.className = "report-target-marker";
      target.style.left = `${Math.min((calorieGoal / maximumCalories) * 100, 100)}%`;
      track.append(target);
    }

    const calories = document.createElement("span");
    calories.className = "report-calories";
    calories.textContent = day.entryCount ? `${formatNumber(day.calories)} kcal` : "—";
    const habits = document.createElement("span");
    habits.className = "report-habits";
    habits.textContent = `${day.completedHabits} / ${trackedHabits.length}`;
    row.append(dateLabel, track, calories, habits);
    chart.append(row);
  });

  const emptyState = document.querySelector("#report-empty-state");
  emptyState.hidden = days.some((day) => day.entryCount > 0 || day.completedHabits > 0);
}

function renderWeeklyPlanner() {
  if (!plannedMealsList) return;
  renderAchievements();
  const dates = getPlannerWeekDates();
  const weekKey = localDateKey(plannerWeekStart);
  const dateFormatter = new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "short" });
  plannerWeekLabel.textContent = `${dateFormatter.format(dates[0])} – ${dateFormatter.format(dates[6])}`;

  const previousDate = mealPlanDateInput.value;
  mealPlanDateInput.replaceChildren();
  dates.forEach((date) => {
    const option = document.createElement("option");
    option.value = localDateKey(date);
    option.textContent = new Intl.DateTimeFormat("tr-TR", {
      weekday: "long", day: "numeric", month: "short"
    }).format(date);
    mealPlanDateInput.append(option);
  });
  const dateKeys = dates.map(localDateKey);
  mealPlanDateInput.value = dateKeys.includes(previousDate)
    ? previousDate
    : dateKeys.includes(localDateKey()) ? localDateKey() : dateKeys[0];

  const currentWeekPlans = mealPlans.filter((item) => item.date >= dateKeys[0] && item.date <= dateKeys[6])
    .sort((first, second) => first.date.localeCompare(second.date)
      || planMealOrder.indexOf(first.meal) - planMealOrder.indexOf(second.meal));
  plannedMealsList.replaceChildren();
  if (currentWeekPlans.length === 0) {
    const empty = document.createElement("div");
    empty.className = "planner-empty";
    empty.textContent = "Bu haftaya henüz öğün eklemedin. İlk planını formdan oluştur.";
    plannedMealsList.append(empty);
  } else {
    currentWeekPlans.forEach((item) => {
      const card = document.createElement("article");
      card.className = "planned-meal";
      const main = document.createElement("div");
      main.className = "planned-meal-main";
      const dateLabel = document.createElement("p");
      dateLabel.className = "planned-meal-date";
      dateLabel.textContent = `${new Intl.DateTimeFormat("tr-TR", {
        weekday: "long", day: "numeric", month: "short"
      }).format(new Date(`${item.date}T12:00:00`))} · ${item.meal}`;
      const dish = document.createElement("p");
      dish.className = "planned-meal-title";
      dish.textContent = item.dish;
      const ingredients = document.createElement("p");
      ingredients.className = "planned-meal-ingredients";
      ingredients.textContent = item.ingredients.join(", ");
      main.append(dateLabel, dish, ingredients);
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "planned-meal-delete";
      remove.dataset.removePlan = item.id;
      remove.setAttribute("aria-label", `${item.dish} planını sil`);
      remove.textContent = "×";
      card.append(main, remove);
      plannedMealsList.append(card);
    });
  }

  const ingredients = new Map();
  currentWeekPlans.forEach((item) => {
    item.ingredients.forEach((ingredient) => {
      const normalized = normalizeIngredient(ingredient);
      if (!normalized) return;
      const key = `${weekKey}:${normalized}`;
      if (!ingredients.has(key)) ingredients.set(key, ingredient.trim());
    });
  });
  shoppingCount.textContent = `${ingredients.size} ürün`;
  shoppingList.replaceChildren();

  if (ingredients.size === 0) {
    const empty = document.createElement("div");
    empty.className = "shopping-empty";
    empty.textContent = "Öğün planına malzeme ekledikçe alışveriş listen burada oluşur.";
    shoppingList.append(empty);
    return;
  }

  ingredients.forEach((ingredient, key) => {
    const label = document.createElement("label");
    label.className = `shopping-item${checkedShoppingItems.has(key) ? " checked" : ""}`;
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = checkedShoppingItems.has(key);
    checkbox.dataset.shoppingKey = key;
    const text = document.createElement("span");
    text.textContent = ingredient;
    label.append(checkbox, text);
    shoppingList.append(label);
  });
}

function setChatStatus(message, state = "") {
  chatStatus.className = `chat-status${state ? ` ${state}` : ""}`;
  chatStatus.innerHTML = `<span class="chat-status-dot"></span> ${escapeHtml(message)}`;
}

function renderChatMessages() {
  const messages = Array.from(receivedChatMessages.values())
    .sort((first, second) => new Date(first.created_at) - new Date(second.created_at))
    .slice(-50);

  const emptyState = document.querySelector("#chat-empty-state");
  if (messages.length === 0) {
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  chatMessages.querySelectorAll(".chat-message").forEach((message) => message.remove());
  messages.forEach((message) => {
    const article = document.createElement("article");
    article.className = "chat-message";

    const metadata = document.createElement("div");
    metadata.className = "chat-message-meta";
    const nickname = document.createElement("span");
    nickname.className = "chat-message-name";
    nickname.textContent = message.nickname;
    const time = document.createElement("time");
    time.className = "chat-message-time";
    time.dateTime = message.created_at;
    time.textContent = new Intl.DateTimeFormat("tr-TR", {
      hour: "2-digit",
      minute: "2-digit"
    }).format(new Date(message.created_at));
    metadata.append(nickname, time);

    const text = document.createElement("p");
    text.className = "chat-message-text";
    text.textContent = message.message;
    article.append(metadata, text);
    chatMessages.append(article);
  });
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function startLocalChatPreview(message) {
  isLocalDemoMode = true;
  document.querySelector("#chat-privacy-copy").textContent = "Ön izleme mesajları yalnızca bu tarayıcıda görünür; herkese açık sohbet için Supabase bağlantısı gerekir.";
  setChatStatus("Ön izleme");
  chatFeedback.innerHTML = `${escapeHtml(message)} <a href="SUPABASE_SETUP.md">Ortak sohbet kurulumunu gör</a>.`;
  chatNicknameInput.disabled = false;
  chatMessageInput.disabled = false;
  chatSendButton.disabled = false;

  const now = Date.now();
  demoChatMessages.forEach((item, index) => {
    addChatMessage({ ...item, created_at: new Date(now - (demoChatMessages.length - index) * 60000).toISOString() });
  });

  try {
    const saved = JSON.parse(localStorage.getItem(LOCAL_CHAT_KEY) || "[]");
    if (Array.isArray(saved)) saved.filter((item) => item && typeof item.id === "string"
      && typeof item.nickname === "string" && typeof item.message === "string"
      && typeof item.created_at === "string").forEach(addChatMessage);
    chatNicknameInput.value = localStorage.getItem("yesiltabak-chat-nickname") || "";
  } catch (error) {
    console.error("Ön izleme sohbet kayıtları okunamadı:", error);
    chatFeedback.textContent = "Ön izleme açık; bu tarayıcıda kayıtlar okunamadı.";
  }
}

function addChatMessage(message) {
  if (!message || typeof message.id !== "string" || typeof message.nickname !== "string"
    || typeof message.message !== "string" || typeof message.created_at !== "string") return;
  receivedChatMessages.set(message.id, message);
  renderChatMessages();
}

async function loadRecentChatMessages() {
  const { data, error } = await supabaseClient
    .from("chat_messages")
    .select("id, nickname, message, created_at")
    .order("created_at", { ascending: false })
    .limit(50);

  if (error) {
    console.error("Sohbet mesajları alınamadı:", error);
    setChatStatus("Mesajlar yüklenemedi", "error");
    chatFeedback.textContent = "Mesajlar yüklenemedi. Supabase tablo ve erişim ayarlarını kontrol et.";
    return;
  }

  data.reverse().forEach(addChatMessage);
}

function initializeChat() {
  const config = window.SUPABASE_CONFIG;
  const hasConfig = config && typeof config.url === "string" && typeof config.anonKey === "string"
    && config.url.startsWith("https://") && config.anonKey.length > 20
    && !config.url.includes("YOUR-PROJECT") && !config.anonKey.includes("YOUR_SUPABASE");

  if (!hasConfig || !window.supabase || typeof window.supabase.createClient !== "function") {
    const reason = hasConfig
      ? "Supabase istemcisi yüklenemedi; şu an yerel ön izleme açık."
      : "Sohbet şu an örnek mesajlarla ön izlemede.";
    startLocalChatPreview(reason);
    return;
  }

  document.querySelector("#chat-privacy-copy").textContent = "Mesajlar herkese açıktır. Kişisel bilgilerini paylaşma ve topluluğa saygılı ol.";
  try {
    chatNicknameInput.value = localStorage.getItem("yesiltabak-chat-nickname") || "";
  } catch (error) {
    console.error("Sohbet takma adı okunamadı:", error);
  }

  supabaseClient = window.supabase.createClient(config.url, config.anonKey);
  chatSendButton.disabled = false;
  chatNicknameInput.disabled = false;
  chatMessageInput.disabled = false;
  setChatStatus("Bağlanıyor...");

  supabaseClient.channel("public:chat_messages")
    .on("postgres_changes", {
      event: "INSERT",
      schema: "public",
      table: "chat_messages"
    }, (payload) => addChatMessage(payload.new))
    .subscribe((status) => {
      if (status === "SUBSCRIBED") {
        setChatStatus("Çevrim içi", "online");
        chatFeedback.textContent = "";
      } else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT" || status === "CLOSED") {
        console.error("Sohbet bağlantı durumu:", status);
        setChatStatus("Bağlantı kesildi", "error");
        chatFeedback.textContent = "Sohbet bağlantısı kesildi. Sayfayı yenileyip tekrar deneyebilirsin.";
      }
    });

  loadRecentChatMessages().catch((error) => {
    console.error("Sohbet mesajları yüklenirken beklenmeyen hata:", error);
    setChatStatus("Mesajlar yüklenemedi", "error");
  });
}

function setAuthMode(mode) {
  authMode = mode;
  const isSignup = mode === "signup";
  authNameField.hidden = !isSignup;
  authNameInput.required = isSignup;
  const authAvailable = Boolean(supabaseClient) || localAuthMode;
  authNameInput.disabled = !authAvailable;
  authEmailInput.disabled = !authAvailable;
  authAtButton.disabled = !authAvailable;
  authPasswordInput.disabled = !authAvailable;
  authSubmit.disabled = !authAvailable;
  authSubmitLabel.textContent = isSignup ? "Ücretsiz kayıt ol" : "Giriş yap";
  document.querySelectorAll("[data-auth-mode]").forEach((button) => {
    const active = button.dataset.authMode === mode;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  authFeedback.classList.remove("error");
}

function updateAuthSession(session) {
  const user = session?.user;
  authFormView.hidden = Boolean(user);
  authAccountView.hidden = !user;

  if (user) {
    authAccountName.textContent = user.user_metadata?.display_name || user.email || "üyemiz";
    authStatus.textContent = "Hesap açık";
    authStatus.className = "auth-status ready";
    authFeedback.textContent = localAuthMode ? "Yerel demo hesabına giriş yaptın." : "Başarıyla giriş yaptın.";
    return;
  }

  if (!supabaseClient && localAuthMode) {
    authStatus.textContent = "Yerel demo";
    authStatus.className = "auth-status ready";
  } else {
    authStatus.textContent = "Supabase bağlantısı hazır";
    authStatus.className = "auth-status ready";
  }
}

function getLocalAuthAccounts() {
  try {
    const accounts = JSON.parse(localStorage.getItem(LOCAL_AUTH_ACCOUNTS_KEY) || "[]");
    return Array.isArray(accounts) ? accounts : [];
  } catch (error) {
    console.error("Yerel hesaplar okunamadı:", error);
    return [];
  }
}

function saveLocalAuthAccounts(accounts) {
  localStorage.setItem(LOCAL_AUTH_ACCOUNTS_KEY, JSON.stringify(accounts));
}

function hashLocalPassword(password) {
  let hash = 2166136261;
  for (let index = 0; index < password.length; index += 1) {
    hash ^= password.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return `demo-${(hash >>> 0).toString(16)}`;
}

function getLocalAuthSession() {
  try {
    const session = JSON.parse(sessionStorage.getItem(LOCAL_AUTH_SESSION_KEY) || "null");
    return session?.user ? session : null;
  } catch (error) {
    console.error("Yerel oturum okunamadı:", error);
    return null;
  }
}

function setLocalAuthSession(user) {
  if (user) {
    sessionStorage.setItem(LOCAL_AUTH_SESSION_KEY, JSON.stringify({
      user: {
        email: user.email,
        user_metadata: { display_name: user.name }
      }
    }));
  } else {
    sessionStorage.removeItem(LOCAL_AUTH_SESSION_KEY);
  }
}

function initializeAuth() {
  if (!supabaseClient) {
    localAuthMode = true;
    authStatus.textContent = "Yerel demo";
    authStatus.className = "auth-status ready";
    authFormView.hidden = false;
    authAccountView.hidden = true;
    setAuthMode(authMode);
    authFeedback.textContent = "Supabase kurulumu bekleniyor; hesaplar bu tarayıcıda yerel demo olarak çalışır.";
    document.querySelector(".auth-privacy").textContent =
      "Demo hesapları yalnızca bu tarayıcıda saklanır. Gerçek hesap ve bulut oturumu için Supabase kurulumunu tamamla.";

    const localSession = getLocalAuthSession();
    if (localSession) {
      updateAuthSession(localSession);
    }
    return;
  }

  authNameInput.disabled = false;
  authEmailInput.disabled = false;
  authPasswordInput.disabled = false;
  authSubmit.disabled = false;
  setAuthMode(authMode);
  supabaseClient.auth.onAuthStateChange((_event, session) => updateAuthSession(session));
  supabaseClient.auth.getSession().then(({ data, error }) => {
    if (error) {
      console.error("Oturum bilgisi alınamadı:", error);
      authStatus.textContent = "Oturum alınamadı";
      authStatus.className = "auth-status error";
      authFeedback.textContent = "Hesap durumu kontrol edilemedi. Sayfayı yenileyip tekrar dene.";
      authFeedback.classList.add("error");
      return;
    }
    updateAuthSession(data.session);
    if (!data.session) {
      authFeedback.textContent = "E-posta ve şifrenle kayıt olabilir veya hesabına giriş yapabilirsin.";
    }
  }).catch((error) => {
    console.error("Oturum bilgisi okunurken beklenmeyen hata:", error);
    authStatus.textContent = "Oturum alınamadı";
    authStatus.className = "auth-status error";
    authFeedback.textContent = "Hesap durumu kontrol edilemedi. Bağlantını kontrol et.";
    authFeedback.classList.add("error");
  });
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

listen(foodForm, "submit", (event) => {
  event.preventDefault();
  if (!foodForm.reportValidity()) return;

  const formData = new FormData(foodForm);
  const food = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: String(formData.get("name")).trim(),
    calories: Number(formData.get("calories")),
    quantityGrams: Number(formData.get("quantity")),
    meal: String(formData.get("meal")),
    protein: Number(formData.get("protein")) || 0,
    carbs: Number(formData.get("carbs")) || 0,
    fat: Number(formData.get("fat")) || 0,
    date: localDateKey()
  };

  if (!food.name || !Number.isFinite(food.calories) || food.calories < 0
    || !Number.isFinite(food.quantityGrams) || food.quantityGrams <= 0) return;
  foods.unshift(food);
  saveFoods();
  renderFoods();
  foodForm.reset();
  renderFoodCatalogOptions();
  document.querySelector("#food-name").focus();
});

listen(foodList, "click", (event) => {
  const button = event.target.closest("[data-remove]");
  if (!button) return;
  foods = foods.filter((food) => food.id !== button.dataset.remove);
  saveFoods();
  renderFoods();
});

listen(calendarGrid, "click", (event) => {
  const dayButton = event.target.closest("[data-calendar-date]");
  if (!dayButton) return;
  selectedHabitDate = new Date(`${dayButton.dataset.calendarDate}T12:00:00`);
  viewedCalendarMonth = new Date(selectedHabitDate.getFullYear(), selectedHabitDate.getMonth(), 1);
  calendarFeedback.textContent = "";
  renderHabitCalendar();
});

listen(habitList, "click", (event) => {
  const habitButton = event.target.closest("[data-habit-id]");
  if (!habitButton) return;
  const dateKey = localDateKey(selectedHabitDate);
  const record = { ...(habitRecords[dateKey] || {}) };
  if (record[habitButton.dataset.habitId]) {
    delete record[habitButton.dataset.habitId];
  } else {
    record[habitButton.dataset.habitId] = true;
  }

  if (Object.keys(record).length > 0) {
    habitRecords[dateKey] = record;
  } else {
    delete habitRecords[dateKey];
  }
  saveHabitRecords();
  renderHabitCalendar();
});

listen(document.querySelector("#calendar-previous"), "click", () => {
  viewedCalendarMonth = new Date(viewedCalendarMonth.getFullYear(), viewedCalendarMonth.getMonth() - 1, 1);
  selectedHabitDate = new Date(viewedCalendarMonth.getFullYear(), viewedCalendarMonth.getMonth(), 1, 12);
  calendarFeedback.textContent = "";
  renderHabitCalendar();
});

listen(document.querySelector("#calendar-next"), "click", () => {
  viewedCalendarMonth = new Date(viewedCalendarMonth.getFullYear(), viewedCalendarMonth.getMonth() + 1, 1);
  selectedHabitDate = new Date(viewedCalendarMonth.getFullYear(), viewedCalendarMonth.getMonth(), 1, 12);
  calendarFeedback.textContent = "";
  renderHabitCalendar();
});

listen(document.querySelector("#calendar-today"), "click", () => {
  selectedHabitDate = new Date();
  viewedCalendarMonth = new Date(selectedHabitDate.getFullYear(), selectedHabitDate.getMonth(), 1);
  calendarFeedback.textContent = "";
  renderHabitCalendar();
});

listen(calendarDatePicker, "change", () => {
  if (!calendarDatePicker.value) return;
  selectedHabitDate = new Date(`${calendarDatePicker.value}T12:00:00`);
  viewedCalendarMonth = new Date(selectedHabitDate.getFullYear(), selectedHabitDate.getMonth(), 1);
  calendarFeedback.textContent = "";
  renderHabitCalendar();
});

listen(mealPlanForm, "submit", (event) => {
  event.preventDefault();
  if (!mealPlanForm.reportValidity()) return;

  const formData = new FormData(mealPlanForm);
  const plannedDate = String(formData.get("date"));
  const ingredients = Array.from(new Map(
    String(formData.get("ingredients")).split(",")
      .map((ingredient) => ingredient.trim())
      .filter(Boolean)
      .map((ingredient) => [normalizeIngredient(ingredient), ingredient])
  ).values()).slice(0, 20);
  if (ingredients.length === 0) {
    plannerFeedback.textContent = "Alışveriş listesi için en az bir malzeme ekle.";
    return;
  }

  mealPlans.push({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    date: plannedDate,
    meal: String(formData.get("meal")),
    dish: String(formData.get("dish")).trim(),
    ingredients
  });
  saveMealPlans();
  mealPlanForm.reset();
  mealPlanDateInput.value = plannedDate;
  renderWeeklyPlanner();
  mealPlanDishInput.focus();
});

listen(plannedMealsList, "click", (event) => {
  const button = event.target.closest("[data-remove-plan]");
  if (!button) return;
  mealPlans = mealPlans.filter((item) => item.id !== button.dataset.removePlan);
  saveMealPlans();
  renderWeeklyPlanner();
});

listen(shoppingList, "change", (event) => {
  const checkbox = event.target.closest("[data-shopping-key]");
  if (!checkbox) return;
  if (checkbox.checked) {
    checkedShoppingItems.add(checkbox.dataset.shoppingKey);
  } else {
    checkedShoppingItems.delete(checkbox.dataset.shoppingKey);
  }
  saveCheckedShoppingItems();
  renderWeeklyPlanner();
});

listen(document.querySelector("#plan-previous-week"), "click", () => {
  plannerWeekStart.setDate(plannerWeekStart.getDate() - 7);
  plannerFeedback.textContent = "";
  renderWeeklyPlanner();
});

listen(document.querySelector("#plan-next-week"), "click", () => {
  plannerWeekStart.setDate(plannerWeekStart.getDate() + 7);
  plannerFeedback.textContent = "";
  renderWeeklyPlanner();
});

listen(document.querySelector("#plan-current-week"), "click", () => {
  plannerWeekStart = getWeekStart(new Date());
  plannerFeedback.textContent = "";
  renderWeeklyPlanner();
});

document.querySelectorAll("[data-auth-mode]").forEach((button) => {
  listen(button, "click", () => setAuthMode(button.dataset.authMode));
});

document.querySelectorAll("[data-open-logo]").forEach((button) => {
  listen(button, "click", () => logoDialog.showModal());
});

listen(document.querySelector(".logo-dialog-close"), "click", () => logoDialog.close());
listen(logoDialog, "click", (event) => {
  if (event.target === logoDialog) logoDialog.close();
});

listen(authAtButton, "click", () => {
  if (authEmailInput.value.includes("@")) {
    authEmailInput.focus();
    return;
  }
  authEmailInput.value = `${authEmailInput.value}@`;
  authEmailInput.focus();
  authEmailInput.dispatchEvent(new Event("input", { bubbles: true }));
});

listen(authForm, "submit", async (event) => {
  event.preventDefault();
  if ((!supabaseClient && !localAuthMode) || !authForm.reportValidity()) return;

  const email = authEmailInput.value.trim();
  const password = authPasswordInput.value;
  authSubmit.disabled = true;
  authFeedback.textContent = "";
  authFeedback.classList.remove("error");

  try {
    if (localAuthMode) {
      const accounts = getLocalAuthAccounts();
      const normalizedEmail = email.toLowerCase();

      if (authMode === "signup") {
        const name = authNameInput.value.trim();
        if (!name) {
          authFeedback.textContent = "Lütfen adını gir.";
          authFeedback.classList.add("error");
          return;
        }
        if (accounts.some((account) => account.email === normalizedEmail)) {
          authFeedback.textContent = "Bu e-posta adresiyle zaten bir demo hesap var.";
          authFeedback.classList.add("error");
          return;
        }
        const account = { name, email: normalizedEmail, passwordHash: hashLocalPassword(password) };
        accounts.push(account);
        saveLocalAuthAccounts(accounts);
        setLocalAuthSession(account);
        updateAuthSession(getLocalAuthSession());
        authFeedback.textContent = "Demo hesabın oluşturuldu.";
        authForm.reset();
        return;
      }

      const account = accounts.find((item) => item.email === normalizedEmail);
      if (!account || account.passwordHash !== hashLocalPassword(password)) {
        authFeedback.textContent = "E-posta veya şifre hatalı.";
        authFeedback.classList.add("error");
        return;
      }
      setLocalAuthSession(account);
      updateAuthSession(getLocalAuthSession());
      authFeedback.textContent = "Demo hesabına giriş yaptın.";
      authForm.reset();
      return;
    }

    if (authMode === "signup") {
      const { data, error } = await supabaseClient.auth.signUp({
        email,
        password,
        options: { data: { display_name: authNameInput.value.trim() } }
      });
      if (error) {
        console.error("Kayıt isteği başarısız:", error);
        authFeedback.textContent = "Kayıt tamamlanamadı. E-posta adresini ve parola koşullarını kontrol et.";
        authFeedback.classList.add("error");
        return;
      }

      if (data.session) {
        updateAuthSession(data.session);
      } else {
        authFeedback.textContent = "Kayıt isteğin alındı. Giriş yapmadan önce e-postana gelen doğrulama bağlantısını kullan.";
      }
    } else {
      const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
      if (error) {
        console.error("Giriş isteği başarısız:", error);
        authFeedback.textContent = "Giriş yapılamadı. E-posta ve şifreni kontrol et.";
        authFeedback.classList.add("error");
        return;
      }
      updateAuthSession(data.session);
    }
  } catch (error) {
    console.error("Hesap işlemi sırasında beklenmeyen hata:", error);
    authFeedback.textContent = "İşlem tamamlanamadı. Bağlantını kontrol edip tekrar dene.";
    authFeedback.classList.add("error");
  } finally {
    authSubmit.disabled = !supabaseClient && !localAuthMode;
  }
});

listen(document.querySelector("#auth-signout"), "click", async () => {
  if (localAuthMode) {
    setLocalAuthSession(null);
    authFormView.hidden = false;
    authAccountView.hidden = true;
    authStatus.textContent = "Yerel demo";
    authStatus.className = "auth-status ready";
    authFeedback.textContent = "Çıkış yaptın.";
    authFeedback.classList.remove("error");
    setAuthMode(authMode);
    return;
  }
  if (!supabaseClient) return;
  try {
    const { error } = await supabaseClient.auth.signOut();
    if (error) {
      console.error("Oturum kapatılamadı:", error);
      authFeedback.textContent = "Çıkış yapılamadı. Biraz sonra tekrar dene.";
      authFeedback.classList.add("error");
    }
  } catch (error) {
    console.error("Oturum kapatılırken beklenmeyen hata:", error);
    authFeedback.textContent = "Çıkış yapılamadı. Bağlantını kontrol edip tekrar dene.";
    authFeedback.classList.add("error");
  }
});

listen(chatForm, "submit", async (event) => {
  event.preventDefault();
  if ((!supabaseClient && !isLocalDemoMode) || !chatForm.reportValidity()) return;

  const nickname = chatNicknameInput.value.trim();
  const message = chatMessageInput.value.trim();
  if (!nickname || !message) return;

  chatSendButton.disabled = true;
  chatFeedback.textContent = "";
  try {
    try {
      localStorage.setItem("yesiltabak-chat-nickname", nickname);
    } catch (storageError) {
      console.error("Sohbet takma adı kaydedilemedi:", storageError);
    }

    if (isLocalDemoMode) {
      const localMessage = {
        id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        nickname,
        message,
        created_at: new Date().toISOString()
      };
      addChatMessage(localMessage);
      try {
        const saved = JSON.parse(localStorage.getItem(LOCAL_CHAT_KEY) || "[]");
        const history = Array.isArray(saved) ? saved : [];
        localStorage.setItem(LOCAL_CHAT_KEY, JSON.stringify([...history, localMessage].slice(-50)));
      } catch (storageError) {
        console.error("Ön izleme mesajı kaydedilemedi:", storageError);
        chatFeedback.textContent = "Mesaj yalnızca bu oturumda görünecek; tarayıcıya kaydedilemedi.";
      }
    } else {
      const { error } = await supabaseClient.from("chat_messages").insert({ nickname, message });
      if (error) {
        console.error("Sohbet mesajı gönderilemedi:", error);
        chatFeedback.textContent = "Mesaj gönderilemedi. Bağlantını veya mesaj uzunluğunu kontrol et.";
        return;
      }
    }

    chatMessageInput.value = "";
    chatMessageInput.focus();
  } catch (error) {
    console.error("Sohbet mesajı gönderilirken beklenmeyen hata:", error);
    chatFeedback.textContent = "Mesaj gönderilemedi. Biraz sonra tekrar dene.";
  } finally {
    chatSendButton.disabled = false;
  }
});

listen(calculatorForm, "submit", (event) => {
  event.preventDefault();
  if (!calculatorForm.reportValidity()) return;

  const formData = new FormData(calculatorForm);
  const age = Number(formData.get("age"));
  const height = Number(formData.get("height"));
  const weight = Number(formData.get("weight"));
  const activity = Number(formData.get("activity"));
  const gender = String(formData.get("gender"));
  const goal = String(formData.get("goal"));

  const bmr = 10 * weight + 6.25 * height - 5 * age + (gender === "male" ? 5 : -161);
  const maintenance = Math.round(bmr * activity);
  const adjustments = { lose: -400, maintain: 0, gain: 300 };
  calorieGoal = Math.max(1200, maintenance + adjustments[goal]);

  try {
    localStorage.setItem(GOAL_KEY, String(calorieGoal));
  } catch (error) {
    console.error("Kalori hedefi kaydedilemedi:", error);
    alert("Kalori hedefin tarayıcıya kaydedilemedi.");
  }

  const goalText = { lose: "kilo verme", maintain: "kiloyu koruma", gain: "kilo alma" }[goal];
  calorieResult.innerHTML = `<span class="result-icon" aria-hidden="true">✓</span><p>Tahmini günlük ihtiyacın <strong>${formatNumber(calorieGoal)} kcal</strong>.<br><span>${formatNumber(maintenance)} kcal koruma · ${goalText} hedefi</span></p>`;
  renderFoods();
});

const todayLabel = document.querySelector("#today-label");
if (todayLabel) {
  todayLabel.textContent = new Intl.DateTimeFormat("tr-TR", {
    day: "numeric", month: "long", weekday: "long"
  }).format(new Date());
}

if (document.querySelector("#daily-motivation")) {
  let previousMotivation = "";
  try {
    previousMotivation = localStorage.getItem(MOTIVATION_KEY) || "";
  } catch (error) {
    console.error("Önceki motivasyon mesajı okunamadı:", error);
  }
  const newMotivations = dailyMotivations.filter((message) => message !== previousMotivation);
  const motivation = newMotivations[Math.floor(Math.random() * newMotivations.length)] || dailyMotivations[0];
  document.querySelector("#daily-motivation").textContent = motivation;
  try {
    localStorage.setItem(MOTIVATION_KEY, motivation);
  } catch (error) {
    console.error("Motivasyon mesajı kaydedilemedi:", error);
  }
}

if (foodList) {
  renderFoods();
  initializeFoodCatalog();
}
if (calendarGrid) renderHabitCalendar();
if (plannedMealsList) renderWeeklyPlanner();
if (document.querySelector("#report-chart")) renderProgressReport();
if (achievementGrid) renderAchievements();
if (chatForm) initializeChat();
if (authForm) initializeAuth();
