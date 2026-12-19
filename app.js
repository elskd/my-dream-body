(function () {
  "use strict";

  var KEY = "my-dream-body-v1";
  var today = new Date();
  var iso = function (offset) {
    var d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() + (offset || 0));
    return d.toISOString().slice(0, 10);
  };

  var images = {
    salmon: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=85",
    bowl: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=900&q=85",
    toast: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?auto=format&fit=crop&w=900&q=85",
    pasta: "https://images.unsplash.com/photo-1551892374-ecf8754cf8b0?auto=format&fit=crop&w=900&q=85",
    salad: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85",
    training: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1000&q=85"
  };

  // Correct old demo thumbnails at display time; user-supplied URLs stay unchanged.
  var demoFoodPhotos = {
    // Unsplash, https://unsplash.com/photos/egg-omelet-4gmBIFraSuE
    "Омлет с сыром и авокадо": {previous: images.toast, src: "https://images.unsplash.com/photo-1563690449029-d6e1b8d6003d?auto=format&fit=crop&w=800&q=82"},
    // Unsplash, https://unsplash.com/photos/a-bowl-of-rice-topped-with-glazed-chicken-and-vegetables-HnBGb_Kipdg
    "Курица с рисом и овощами": {previous: images.bowl, src: "https://images.unsplash.com/photo-1775039983749-aa6003c8ecf9?auto=format&fit=crop&w=800&q=82"},
    // Unsplash, https://unsplash.com/photos/a-bowl-of-yogurt-with-blackberries-and-granola-qj_zfYm-sdI
    "Греческий йогурт с ягодами": {previous: images.bowl, src: "https://images.unsplash.com/photo-1692071106919-01bc0b9b0919?auto=format&fit=crop&w=800&q=82"},
    // Unsplash, https://unsplash.com/photos/salmon-with-potatoes-and-lentils-on-a-plate-Ee5FZp9MJlI
    "Лосось с картофелем": {previous: images.salmon, src: "https://images.unsplash.com/photo-1746633570365-ee0ff8a2543f?auto=format&fit=crop&w=800&q=82"},
    // Unsplash, https://unsplash.com/photos/tuna-salad-on-toast-with-sliced-radishes-Sjvt8ubS6JY
    "Тост с тунцом и авокадо": {previous: images.toast, src: "https://images.unsplash.com/photo-1779914942318-494c24cd8530?auto=format&fit=crop&w=800&q=82"},
    // Unsplash, https://unsplash.com/photos/pasta-dish-on-white-ceramic-plate-qxvhDhjFy4o
    "Паста с курицей": {previous: images.pasta, src: "https://images.unsplash.com/photo-1612152328178-4a6c83d96429?auto=format&fit=crop&w=800&q=82"},
    // Unsplash, https://unsplash.com/photos/flat-lay-photography-of-vegetable-salad-with-tuna-cDtOk0XKf3Y
    "Салат с тунцом": {previous: images.salad, src: "https://images.unsplash.com/photo-1557736398-a966fe2f0e20?auto=format&fit=crop&w=800&q=82"},
    // Unsplash, https://unsplash.com/photos/a-piece-of-raw-tuna-sitting-on-top-of-a-wooden-cutting-board-v13H4K-ZUf8
    "Тунец": {previous: images.salmon, src: "https://images.unsplash.com/photo-1682457569891-53e4f6ef9271?auto=format&fit=crop&w=800&q=82"},
    // Unsplash, https://unsplash.com/photos/an-avocado-cut-in-half-on-a-white-surface-KbTWIRTY6BE
    "Авокадо": {previous: images.toast, src: "https://images.unsplash.com/photo-1704960961394-e16e8364c616?auto=format&fit=crop&w=800&q=82"},
    // Unsplash, https://unsplash.com/photos/a-bowl-of-yogurt-and-a-spoon-on-a-place-mat-NNFhIUlwt2o
    "Греческий йогурт": {previous: images.bowl, src: "https://images.unsplash.com/photo-1675919857284-5c2f75578eb1?auto=format&fit=crop&w=800&q=82"},
    // Unsplash, https://unsplash.com/photos/a-bowl-of-rice-on-a-white-background-3zplOwmV6v0
    "Рис": {previous: images.bowl, src: "https://images.unsplash.com/photo-1704916029292-ec7b5976204c?auto=format&fit=crop&w=800&q=82"}
  };
  function foodImage(item){
    var demo=demoFoodPhotos[item.name];
    return demo && item.image===demo.previous ? demo.src : (item.image||images.bowl);
  }

  function seed() {
    return {
      profile: { name: "Эля", target: 52, goal: "Плавное снижение веса", calories: 1500, protein: 110, fat: 55, carbs: 145 },
      meals: [
        { id: "m1", name: "Омлет с сыром и авокадо", date: iso(), kcal: 390, p: 27, f: 27, c: 12, eaten: true, image: demoFoodPhotos["Омлет с сыром и авокадо"].src },
        { id: "m2", name: "Курица с рисом и овощами", date: iso(), kcal: 430, p: 38, f: 10, c: 46, eaten: true, image: demoFoodPhotos["Курица с рисом и овощами"].src },
        { id: "m3", name: "Греческий йогурт с ягодами", date: iso(), kcal: 180, p: 18, f: 4, c: 18, eaten: false, image: demoFoodPhotos["Греческий йогурт с ягодами"].src },
        { id: "m4", name: "Лосось с картофелем", date: iso(), kcal: 470, p: 34, f: 22, c: 34, eaten: false, image: demoFoodPhotos["Лосось с картофелем"].src }
      ],
      dishes: [
        { id: "d1", name: "Омлет с сыром и авокадо", kcal: 390, p: 27, f: 27, c: 12, tag: "Завтрак", image: demoFoodPhotos["Омлет с сыром и авокадо"].src },
        { id: "d2", name: "Курица с рисом и овощами", kcal: 430, p: 38, f: 10, c: 46, tag: "Высокий белок", image: demoFoodPhotos["Курица с рисом и овощами"].src },
        { id: "d3", name: "Греческий йогурт с ягодами", kcal: 180, p: 18, f: 4, c: 18, tag: "Перекус", image: demoFoodPhotos["Греческий йогурт с ягодами"].src },
        { id: "d4", name: "Тост с тунцом и авокадо", kcal: 360, p: 31, f: 15, c: 28, tag: "Высокий белок", image: demoFoodPhotos["Тост с тунцом и авокадо"].src },
        { id: "d5", name: "Паста с курицей", kcal: 510, p: 35, f: 14, c: 58, tag: "Ужин", image: demoFoodPhotos["Паста с курицей"].src },
        { id: "d6", name: "Салат с тунцом", kcal: 290, p: 30, f: 12, c: 15, tag: "Лёгкий", image: demoFoodPhotos["Салат с тунцом"].src }
      ],
      products: [
        { id: "p1", name: "Тунец", kcal: 132, p: 29, f: 1, c: 0, tag: "Белок", image: demoFoodPhotos["Тунец"].src },
        { id: "p2", name: "Авокадо", kcal: 160, p: 2, f: 15, c: 9, tag: "Полезные жиры", image: demoFoodPhotos["Авокадо"].src },
        { id: "p3", name: "Греческий йогурт", kcal: 73, p: 10, f: 2, c: 4, tag: "Белок", image: demoFoodPhotos["Греческий йогурт"].src },
        { id: "p4", name: "Рис", kcal: 130, p: 3, f: 0, c: 28, tag: "Углеводы", image: demoFoodPhotos["Рис"].src }
      ],
      fridge: [
        { id: "p1", have: true }, { id: "p2", have: true }, { id: "p3", have: true }, { id: "p4", have: false }
      ],
      exercises: [
        { id: "e1", name: "Приседания с гантелями", muscle: "Ноги · ягодицы", equipment: "Гантели", sets: 4, reps: 12 },
        { id: "e2", name: "Ягодичный мост", muscle: "Ягодицы", equipment: "Скамья", sets: 4, reps: 12 },
        { id: "e3", name: "Тяга гантели", muscle: "Спина", equipment: "Гантель", sets: 3, reps: 10 },
        { id: "e4", name: "Жим гантелей лёжа", muscle: "Грудь · руки", equipment: "Гантели", sets: 3, reps: 10 }
      ],
      workouts: [
        { id: "w1", name: "Ягодицы + ноги", exerciseIds: ["e1", "e2"], minutes: 45, image: images.training },
        { id: "w2", name: "Верх тела", exerciseIds: ["e3", "e4"], minutes: 35, image: images.training }
      ],
      workoutPlan: [{ id: "wp1", date: iso(), workoutId: "w1", done: false }],
      logs: [
        { id: "l1", exerciseId: "e1", date: iso(-21), weight: 8, reps: 10 },
        { id: "l2", exerciseId: "e1", date: iso(-14), weight: 10, reps: 10 },
        { id: "l3", exerciseId: "e1", date: iso(-7), weight: 12, reps: 10 },
        { id: "l4", exerciseId: "e1", date: iso(), weight: 14, reps: 10 }
      ],
      weights: [{ date: iso(-21), value: 55.1 }, { date: iso(-14), value: 54.5 }, { date: iso(-7), value: 53.7 }, { date: iso(), value: 53.2 }],
      measures: [{ date: iso(-21), waist: 70, hips: 98, chest: 91 }, { date: iso(-14), waist: 69, hips: 97, chest: 90 }, { date: iso(-7), waist: 68, hips: 97, chest: 90 }, { date: iso(), waist: 67, hips: 96, chest: 89 }],
      settings: { nutrition: true, training: true, progress: true }
    };
  }

  var state = null;
  try { state = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { state = null; }
  if (!state || !state.profile || !state.meals || !state.dishes || !state.exercises) state = seed();

  var page = "home";
  var sub = { nutrition: "plan", training: "plan" };

  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (x) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[x];
    });
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }
  function currentMeals() { return state.meals.filter(function (m) { return m.date === iso(); }); }
  function totals() {
    return currentMeals().reduce(function (a, m) {
      if (m.eaten) { a.k += m.kcal; a.p += m.p; a.f += m.f; a.c += m.c; }
      return a;
    }, { k: 0, p: 0, f: 0, c: 0 });
  }
  function pct(a, b) { return Math.max(0, Math.min(100, b ? a / b * 100 : 0)); }
  function navIcon(name) {
    var paths = {
      home: '<path d="M3 10.7 12 3l9 7.7v8.1a1.2 1.2 0 0 1-1.2 1.2h-5.1v-6.1h-5.4V20H4.2A1.2 1.2 0 0 1 3 18.8z"/>',
      food: '<path d="M7 3v7M4.5 3v7M9.5 3v7M7 10v11M16 3v18M16 3c2.2 0 3.5 1.8 3.5 4.1S18.2 11 16 11"/>',
      gym: '<path d="M6 7v10M3.5 9v6M18 7v10M20.5 9v6M6 12h12"/>',
      chart: '<path d="M4 19V9M9.3 19V5M14.7 19v-7M20 19V3"/><path d="M3 21h18"/>',
      user: '<circle cx="12" cy="8" r="3.5"/><path d="M5 21c.7-4 2.9-6 7-6s6.3 2 7 6"/>'
    };
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' + paths[name] + '</svg>';
  }
  function iconButton(icon, label) { return '<button class="iconBtn" title="' + esc(label) + '">' + icon + '</button>'; }


  function shell(content){
    var items=[["home","Главная","home"],["nutrition","Питание","food"],["training","Тренировки","gym"],["progress","Прогресс","chart"],["settings","Профиль","user"]].filter(x=>x[0]==="home"||x[0]==="settings"||state.settings[x[0]]!==false);
    var nav=items.map(x=>'<button class="navItem '+(page===x[0]?"active":"")+'" '+(page===x[0]?'aria-current="page"':'')+' onclick="MDB.go(\''+x[0]+'\')"><span class="navIcon">'+navIcon(x[2])+'</span><span>'+x[1]+'</span></button>').join("");
    return '<div class="appShell"><aside class="desktopNav"><div class="logo">My Dream Body</div><div class="navLinks">'+nav+'</div></aside><main class="pageMain">'+content+'</main><nav class="mobileNav">'+nav+'</nav></div>';
  }
  function title(name){return '<div class="pageTitle"><h1>'+esc(name)+'</h1>'+(name==="Главная"?'<span class="muted">'+new Date().toLocaleDateString("ru-RU",{day:"numeric",month:"long"})+'</span>':'')+'</div>';}
  function nutrientSummary(t, p){
    var macros=[["Белки",t.p,p.protein],["Жиры",t.f,p.fat],["Углеводы",t.c,p.carbs]];
    return '<section class="panel nutrientSummary"><div class="summaryTop"><div><h2>Калории за день</h2><p class="summaryValue">'+t.k+' <span>/ '+p.calories+' ккал</span></p></div><div class="summaryRemain"><small>Осталось</small><strong>'+Math.max(0,p.calories-t.k)+' <span>ккал</span></strong></div></div><div class="pinkTrack summaryTrack"><i style="width:'+pct(t.k,p.calories)+'%"></i></div><div class="macroGrid">'+macros.map((x,i)=>'<div class="macroCell macro'+i+'"><div class="macroLabel"><i></i>'+x[0]+'</div><strong>'+x[1]+' <small>/ '+x[2]+' г</small></strong><div class="miniTrack"><i style="width:'+pct(x[1],x[2])+'%"></i></div></div>').join("")+'</div></section>';
  }
  function home(){
    var t=totals(),p=state.profile,meals=currentMeals(),planned=state.workoutPlan.find(x=>x.date===iso()),w=planned&&state.workouts.find(x=>x.id===planned.workoutId);
    var done=meals.filter(m=>m.eaten).length;
    var mealCards=renderMealCards(meals,iso(),false);
    return shell('<div class="pageTitle homeTitle"><div><small class="homeDate">'+new Date().toLocaleDateString("ru-RU",{weekday:"long",day:"numeric",month:"long"})+'</small><h1>Сегодня</h1></div><button class="profileShortcut" aria-label="Настройки профиля" onclick="MDB.go(\'settings\')">'+(p.avatar?'<img src="'+esc(p.avatar)+'" alt="">':esc((p.name||"Э").charAt(0).toUpperCase()))+'</button></div><div class="homeGrid"><div class="homeSummary">'+nutrientSummary(t,p)+'</div><section class="homeMealsSection"><div class="sectionTop dailyTitle"><div><h2>Рацион</h2><small>'+done+' из '+meals.length+' отмечено</small></div><button class="textAction actionPill" onclick="MDB.openMealPlan()">Весь план <span>›</span></button></div>'+mealCards+'<button class="primaryWide addMealWide" onclick="MDB.addTodayMeal(\'snack\')">+ Добавить блюдо</button></section><section class="panel homeWorkout"><h2>Тренировка</h2>'+(w?'<div class="workoutIntro"><span class="gymTile">'+navIcon("gym")+'</span><div><strong>'+esc(w.name)+'</strong><small>'+w.exerciseIds.length+' упражнений · '+w.minutes+' мин</small></div></div><button class="primaryWide" onclick="MDB.startWorkout(\''+esc(w.id)+'\')">'+(planned.done?'Повторить тренировку':'Начать тренировку')+'</button>':'<p class="muted">Сегодня нет тренировки</p><button class="outlineBtn" onclick="MDB.go(\'training\')">Открыть план</button>')+'</section></div>');
  }
  function addTodayMeal(type){planDate=iso();choosePlanMeal(type);}
  function nutrition() {
    var tab = sub.nutrition;
    var tabs = [["plan","План"],["kbu","КБЖУ"],["dishes","Блюда"],["products","Продукты"],["fridge","Холодильник"],["shopping","Покупки"]];
    tabs=visibleTabs("nutrition",tabs);if(!tabs.some(x=>x[0]===tab))tab=sub.nutrition=tabs[0][0];
    var nav = tabs.map(function (x) { return '<button class="' + (tab === x[0] ? "selected" : "") + '" onclick="MDB.setSub(\'nutrition\',\'' + x[0] + '\')">' + x[1] + '</button>'; }).join("");
    var body = tab === "plan" ? mealPlan() : tab === "kbu" ? kbu() : tab === "dishes" ? cardsLibrary(state.dishes, "Блюда", "dish") : tab === "products" ? cardsLibrary(state.products, "Продукты", "product") : fridge(tab === "shopping");
    return shell(title("Питание", "Собери рацион заранее — и оставь голове меньше решений.") + '<div class="segmented">' + nav + '</div>' + body);
  }

  var planDate = iso(), planView = "day";
  var mealTypes = [["breakfast","Завтрак"],["lunch","Обед"],["dinner","Ужин"],["snack","Перекус"]];
  function shiftDate(date,n){var d=new Date(date+"T12:00:00");d.setDate(d.getDate()+n);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
  function selectPlanDate(d){if(/^\d{4}-\d{2}-\d{2}$/.test(d)){planDate=d;render();}}
  function mealType(m){if(m.type)return m.type;return ({m1:"breakfast",m2:"lunch",m3:"snack",m4:"dinner"})[m.id]||"snack";}
  function planSum(list){return list.reduce(function(a,m){["kcal","p","f","c"].forEach(function(k){a[k]+=Number(m[k])||0;});return a;},{kcal:0,p:0,f:0,c:0});}

  function mealDateLabel(date,full){return new Date(date+"T12:00:00").toLocaleDateString("ru-RU",full?{weekday:"long",day:"numeric",month:"long"}:{day:"numeric",month:"long"});}
  function formatN(n){return Number((Number(n)||0).toFixed(1)).toLocaleString("ru-RU");}
  function mealMacroText(m){return formatN(m.kcal)+' ккал <span>· Б '+formatN(m.p)+' · Ж '+formatN(m.f)+' · У '+formatN(m.c)+'</span>';}
  function mealActionButton(m){return '<button class="mealMore" aria-label="Действия: '+esc(m.name)+'" data-id="'+esc(m.id)+'" onclick="MDB.mealActions(this.dataset.id)">⋯</button>';}
  function renderMealCards(list,date,editable){
    return '<div class="homeMeals mealCards panel">'+mealTypes.map(type=>{
      var a=list.filter(m=>mealType(m)===type[0]);
      return '<div class="mealGroup dailyMealGroup">'+(a.length?a.map(m=>{
        var tag=m.tag||state.dishes.find(d=>d.name===m.name)?.tag||"";
        return '<article class="mealRow"><img src="'+esc(foodImage(m))+'" alt="" loading="lazy"><div class="mealCardText"><div class="mealTags"><small class="mealCategory">'+type[1]+'</small>'+(tag&&tag!==type[1]?'<small class="mealExtraTag">'+esc(tag)+'</small>':'')+'</div><strong>'+esc(m.name)+'</strong><small class="mealNutrition">'+mealMacroText(m)+'</small></div><div class="mealCardControls">'+(editable?mealActionButton(m):'')+'<button aria-label="'+(m.eaten?'Снять отметку':'Отметить блюдо')+'" aria-pressed="'+!!m.eaten+'" class="mealCheck '+(m.eaten?'done':'')+'" data-id="'+esc(m.id)+'" onclick="MDB.eat(this.dataset.id)">'+(m.eaten?'✓':'')+'</button></div></article>';
      }).join(""):'<article class="mealRow emptyMeal"><div class="emptyMealPhoto" aria-hidden="true">'+navIcon("food")+'</div><div class="mealCardText"><div class="mealTags"><small class="mealCategory">'+type[1]+'</small></div><strong>Не запланировано</strong></div><div class="mealCardControls"><button class="editorialAdd" aria-label="Добавить: '+type[1]+'" onclick="MDB.choosePlanMeal(\''+type[0]+'\',\''+date+'\')">+</button></div></article>')+'</div>';
    }).join("")+'</div>';
  }
  function plannedSummary(list){
    var t=planSum(list);
    return '<section class="panel plannedSummary"><div class="sectionTop"><h2>КБЖУ по плану</h2><small>Все блюда за день</small></div><div class="fourStats">'+[["Калории",t.kcal,"ккал"],["Белки",t.p,"г"],["Жиры",t.f,"г"],["Углеводы",t.c,"г"]].map(x=>'<div><small>'+x[0]+'</small><strong>'+formatN(x[1])+' <span>'+x[2]+'</span></strong></div>').join("")+'</div></section>';
  }
  function openMealPlan(){page="nutrition";sub.nutrition="plan";planDate=iso();planView="day";render();}
  function setPlanView(view){if(view==="day"||view==="week"){planView=view;render();}}
  function openPlanDay(date){planDate=date;planView="day";render();}
  function mealPlan(){
    var list=state.meals.filter(m=>m.date===planDate), day=new Date(planDate+"T12:00:00"),monday=shiftDate(planDate,-((day.getDay()+6)%7)),sunday=shiftDate(monday,6),week=planView==="week",step=week?7:1;
    var toolbar='<div class="planToolbar"><div class="planViewSwitch" aria-label="Отображение плана"><button class="'+(!week?'selected':'')+'" aria-pressed="'+!week+'" onclick="MDB.setPlanView(\'day\')">День</button><button class="'+(week?'selected':'')+'" aria-pressed="'+week+'" onclick="MDB.setPlanView(\'week\')">Неделя</button></div><div class="planDateControls"><button class="roundIcon planArrow" aria-label="Предыдущий '+(week?'период':'день')+'" onclick="MDB.selectPlanDate(\''+shiftDate(planDate,-step)+'\')">‹</button><div class="planDateInline">'+(week?'<strong>'+mealDateLabel(monday,false)+' — '+mealDateLabel(sunday,false)+'</strong>':'<input aria-label="Выбрать дату" type="date" value="'+planDate+'" onchange="MDB.selectPlanDate(this.value)">')+'</div><button class="roundIcon planArrow" aria-label="Следующий '+(week?'период':'день')+'" onclick="MDB.selectPlanDate(\''+shiftDate(planDate,step)+'\')">›</button><button class="textAction planToday" onclick="MDB.selectPlanDate(\''+iso()+'\')">'+(week?'Текущая неделя':'Сегодня')+'</button></div></div>';
    if(!week)return toolbar+plannedSummary(list)+'<div class="sectionTop planSectionTitle"><h2>Приёмы пищи</h2><small>'+list.filter(m=>m.eaten).length+' из '+list.length+' отмечено</small></div>'+renderMealCards(list,planDate,true)+'<button class="primaryWide" onclick="MDB.choosePlanMeal(\'snack\',\''+planDate+'\')">+ Добавить блюдо</button>';
    return toolbar+'<div class="weeklyMealPlan">'+Array.from({length:7},(_,i)=>{
      var date=shiftDate(monday,i),meals=state.meals.filter(m=>m.date===date),t=planSum(meals);
      return '<section class="weeklyMealDay"><div class="sectionTop weeklyDayHeader"><div><button class="weekDayLink" onclick="MDB.openPlanDay(\''+date+'\')">'+mealDateLabel(date,true)+(date===iso()?'<span>Сегодня</span>':'')+' <span class="weekChevron">›</span></button><small class="weeklyDayTotal">'+mealMacroText(t)+'</small></div><button class="editorialAdd" aria-label="Добавить блюдо: '+mealDateLabel(date,true)+'" onclick="MDB.choosePlanMeal(\'snack\',\''+date+'\')">+</button></div>'+(meals.length?renderMealCards(meals,date,true):'<button class="weekEmptyMeal" onclick="MDB.choosePlanMeal(\'breakfast\',\''+date+'\')">+ Запланировать блюдо</button>')+'</section>';
    }).join("")+'</div>';
  }
  var pickerContext=null;
  function dishPickerList(query){
    var q=String(query||"").trim().toLowerCase(),list=state.dishes.filter(d=>[d.name,d.tag].some(v=>String(v||"").toLowerCase().includes(q)));
    return list.length?list.map(d=>'<button class="dishPickerItem" data-id="'+esc(d.id)+'" onclick="MDB.pickDish(this.dataset.id)"><img src="'+esc(foodImage(d))+'" alt="" loading="lazy"><span class="dishPickerText"><strong>'+esc(d.name)+'</strong><small>'+mealMacroText(d)+'</small></span><span class="dishPickerPlus" aria-hidden="true">+</span></button>').join(""):'<p class="planEmpty">Блюда не найдены</p>';
  }
  function choosePlanMeal(type,date){
    var target=date||planDate;
    pickerContext={type:type,date:target};
    closeModal();
    document.body.insertAdjacentHTML("beforeend",'<div class="modalShade"><section class="modalBox dishPicker" role="dialog" aria-modal="true" aria-labelledby="dishPickerTitle"><div class="modalTitle"><div><h2 id="dishPickerTitle">Добавить в рацион</h2><small>'+mealDateLabel(target,true)+'</small></div><button type="button" class="roundIcon" aria-label="Закрыть" onclick="MDB.closeModal()">×</button></div><div class="pickerMealTypes" aria-label="Приём пищи">'+mealTypes.map(t=>'<button type="button" class="'+(type===t[0]?'selected':'')+'" aria-pressed="'+(type===t[0])+'" data-type="'+t[0]+'" onclick="MDB.pickerType(this.dataset.type)">'+t[1]+'</button>').join("")+'</div><input class="dishPickerSearch" type="search" aria-label="Поиск блюда" placeholder="Поиск блюда" oninput="MDB.filterDishPicker(this.value)"><div class="dishPickerList" id="dishPickerList">'+dishPickerList("")+'</div><button class="outlineBtn" onclick="MDB.manualPickerMeal()">+ Ввести вручную</button></section></div>');
  }
  function pickerType(type){if(!pickerContext||!mealTypes.some(t=>t[0]===type))return;pickerContext.type=type;document.querySelectorAll(".pickerMealTypes button").forEach(b=>{var active=b.dataset.type===type;b.classList.toggle("selected",active);b.setAttribute("aria-pressed",active);});}
  function filterDishPicker(q){var el=document.getElementById("dishPickerList");if(el)el.innerHTML=dishPickerList(q);}
  function newMealId(){return "m"+Date.now()+"-"+Math.random().toString(36).slice(2,8);}
  function pickDish(id){var d=state.dishes.find(x=>x.id===id),ctx=pickerContext;if(!d||!ctx)return;state.meals.push(Object.assign({},d,{id:newMealId(),date:ctx.date,type:ctx.type,eaten:false}));save();pickerContext=null;closeModal();render();}
  function manualPickerMeal(){var ctx=pickerContext;if(!ctx)return;pickerContext=null;closeModal();planMealForm(null,ctx.type,ctx.date);}
  function mealActions(id){var m=state.meals.find(x=>x.id===id);if(!m)return;document.body.insertAdjacentHTML("beforeend",'<div class="modalShade"><section class="modalBox mealOptions" role="dialog" aria-modal="true" aria-label="Действия с блюдом"><div class="modalTitle"><h2>'+esc(m.name)+'</h2><button class="roundIcon" aria-label="Закрыть" onclick="MDB.closeModal()">×</button></div><button class="outlineBtn" data-id="'+esc(id)+'" onclick="MDB.closeModal();MDB.editPlanMeal(this.dataset.id)">Изменить блюдо</button><button class="outlineBtn" onclick="MDB.closeModal();MDB.choosePlanMeal(\''+mealType(m)+'\',\''+m.date+'\')">+ Добавить к приёму пищи</button><button class="outlineBtn deleteMealAction" data-id="'+esc(id)+'" onclick="MDB.closeModal();MDB.deletePlanMeal(this.dataset.id)">Удалить из рациона</button></section></div>');}
  function planMealForm(m,type,date){
    var target=date||m?.date||planDate;
    modal(m?"Редактировать блюдо":"Новое блюдо",[{label:"Название",name:"name",required:true,value:m?m.name:""},{label:"Приём пищи",name:"type",type:"choices",value:m?mealType(m):type,options:mealTypes},{label:"Калории",name:"kcal",type:"number",required:true,value:m?m.kcal:""},{label:"Белки",name:"p",type:"number",value:m?m.p:""},{label:"Жиры",name:"f",type:"number",value:m?m.f:""},{label:"Углеводы",name:"c",type:"number",value:m?m.c:""}],function(f){var values={name:f.get("name"),type:f.get("type"),kcal:Math.max(0,+f.get("kcal")||0),p:Math.max(0,+f.get("p")||0),f:Math.max(0,+f.get("f")||0),c:Math.max(0,+f.get("c")||0)};if(m){Object.assign(m,values);}else{state.meals.push(Object.assign(values,{id:newMealId(),date:target,eaten:false,image:images.bowl}));}save();});
    document.querySelectorAll("#mdbForm input[type=number]").forEach(function(el){el.min="0";el.step="any";});
  }
  function editPlanMeal(id){var m=state.meals.find(function(x){return x.id===id;});if(m)planMealForm(m,mealType(m));}
  function deletePlanMeal(id){if(confirm("Удалить блюдо из плана?")){state.meals=state.meals.filter(function(m){return m.id!==id;});save();render();}}

  function kbu(){
    var t=totals(),p=state.profile,remaining=[p.calories-t.k,p.protein-t.p,p.fat-t.f,p.carbs-t.c];
    return '<div class="nutrientOverview">'+nutrientSummary(t,p)+'<section class="panel remainingPink"><h3>Остаток на сегодня</h3><div class="fourStats">'+["Ккал","Белки","Жиры","Углеводы"].map((n,i)=>'<div><small>'+n+'</small><strong>'+Math.max(0,remaining[i])+'</strong></div>').join("")+'</div></section></div><h3>Подходящие блюда</h3><section class="panel suggestionPanel">'+(state.dishes.filter(d=>[d.kcal,d.p,d.f,d.c].every((v,i)=>v<=remaining[i])).map(d=>'<div class="suggestion"><img src="'+esc(foodImage(d))+'"><div><strong>'+esc(d.name)+'</strong><span>'+d.kcal+' ккал · Б '+d.p+' · Ж '+d.f+' · У '+d.c+'</span></div><button class="primaryBtn" onclick="MDB.addDish(\''+d.id+'\')">+</button></div>').join("")||'<p>Нет блюд, подходящих под оставшиеся КБЖУ.</p>')+'</section>';
  }

  var libraryTag={dish:"Все",product:"Все"},librarySearch={dish:"",product:""};
  function filterLibrary(kind,key,value){(key==="tag"?libraryTag:librarySearch)[kind]=value;render();}
  function libraryForm(kind,id){
    var list=kind==="dish"?state.dishes:state.products,x=list.find(a=>a.id===id)||{};
    var fields=[["Название","name"],["Фото (URL)","image"],["Калории","kcal"],["Белки","p"],["Жиры","f"],["Углеводы","c"],["Тег","tag"]].concat(kind==="dish"?[["Время, мин","minutes"],["Ингредиенты","ingredients"],["Приготовление","recipe"]]:[["Цена, ₽","price"],["Магазин","store"]]);
    modal(id?"Редактировать":kind==="dish"?"Создать блюдо":"Добавить продукт",fields.map(a=>({label:a[0],name:a[1],value:x[a[1]]||"",required:a[1]==="name",type:["kcal","p","f","c","minutes","price"].includes(a[1])?"number":"text"})),f=>{var obj={};fields.forEach(a=>obj[a[1]]=["kcal","p","f","c","minutes","price"].includes(a[1])?Math.max(0,+f.get(a[1])||0):f.get(a[1]));obj.image=obj.image||images.bowl;if(id)Object.assign(x,obj);else list.push(Object.assign(obj,{id:kind[0]+Date.now()}));save();});
  }
  function ration(id){var x=state.fridge.find(a=>a.id===id);if(x)state.fridge=state.fridge.filter(a=>a.id!==id);else state.fridge.push({id:id,have:true});save();render();}
  function cardsLibrary(list,heading,kind){
    var dish=kind==="dish",tags=["Все"].concat([...new Set(list.map(x=>x.tag).filter(Boolean))]),filtered=list.filter(x=>(libraryTag[kind]==="Все"||x.tag===libraryTag[kind])&&x.name.toLowerCase().includes(librarySearch[kind].toLowerCase()));
    return '<div class="sectionTop"><h3>Мои '+(dish?'блюда':'продукты')+' <small>'+list.length+'</small></h3></div><form class="librarySearch" onsubmit="event.preventDefault();MDB.filterLibrary(\''+kind+'\',\'search\',this.elements.q.value)"><input name="q" placeholder="Поиск" value="'+esc(librarySearch[kind])+'"><button>Найти</button></form><div class="filterPills">'+tags.map(t=>'<button data-tag="'+esc(t)+'" class="'+(libraryTag[kind]===t?'selected':'')+'" onclick="MDB.filterLibrary(\''+kind+'\',\'tag\',this.dataset.tag)">'+esc(t)+'</button>').join("")+'</div><div class="'+(dish?'recipeGrid':'panel productList')+'">'+filtered.map(x=>dish?'<article class="recipeCard"><img src="'+esc(foodImage(x))+'" onclick="MDB.dishDetail(\''+esc(x.id)+'\')"><div><div class="balanceSplit"><small class="pinkText">'+esc(x.tag)+'</small><button class="textAction" onclick="MDB.libraryForm(\'dish\',\''+esc(x.id)+'\')">⋯</button></div><h4 onclick="MDB.dishDetail(\''+esc(x.id)+'\')">'+esc(x.name)+'</h4><p>'+x.kcal+' ккал'+(x.minutes?' · '+x.minutes+' мин':'')+'</p><small>Б '+x.p+' · Ж '+x.f+' · У '+x.c+'</small></div></article>':'<div class="fridgeRow"><img src="'+esc(foodImage(x))+'"><div><strong onclick="MDB.libraryForm(\'product\',\''+esc(x.id)+'\')">'+esc(x.name)+'</strong><span>'+x.kcal+' ккал · Б '+x.p+' · Ж '+x.f+' · У '+x.c+'</span><span>'+esc(x.store||"")+' '+(x.price?x.price+' ₽':'')+'</span></div><button class="mealCheck '+(state.fridge.some(a=>a.id===x.id)?'done':'')+'" onclick="MDB.ration(\''+esc(x.id)+'\')">'+(state.fridge.some(a=>a.id===x.id)?'✓':'+')+'</button></div>').join("")+'</div><button class="primaryWide" onclick="MDB.libraryForm(\''+kind+'\')">+ '+(dish?'Создать блюдо':'Добавить продукт')+'</button>';
  }
  function dishDetail(id){var x=state.dishes.find(a=>a.id===id);if(!x)return;document.getElementById("app").innerHTML=shell('<button class="textAction backAction" onclick="MDB.setSub(\'nutrition\',\'dishes\')">← Блюда</button><section class="panel recipeDetail"><img src="'+esc(foodImage(x))+'"><small class="pinkText">'+esc(x.tag)+'</small><h2>'+esc(x.name)+'</h2>'+(x.minutes?'<p>'+esc(x.minutes)+' мин</p>':'')+'<div class="fourStats">'+[["Ккал",x.kcal],["Белки",x.p],["Жиры",x.f],["Углеводы",x.c]].map(a=>'<div><small>'+a[0]+'</small><strong>'+a[1]+'</strong></div>').join("")+'</div><h3>Ингредиенты</h3><p>'+esc(x.ingredients||"Не указаны")+'</p><h3>Приготовление</h3><p>'+esc(x.recipe||"Не указано")+'</p><button class="primaryWide" onclick="MDB.addDish(\''+esc(id)+'\')">Добавить в план</button><button class="wideAction" onclick="MDB.libraryForm(\'dish\',\''+esc(id)+'\')">Редактировать</button></section>');}
  function fridge(shopping){
    var list=state.fridge.map(r=>({r:r,p:state.products.find(x=>x.id===r.id)})).filter(x=>x.p),have=list.filter(x=>x.r.have),buy=list.filter(x=>!x.r.have),cost=a=>a.reduce((s,x)=>s+(+x.p.price||0),0);
    return '<h3>'+(shopping?'Список покупок':'Мой холодильник')+'</h3>'+(shopping?'<section class="panel pinkBalance"><small>Осталось купить</small><p class="balanceNumber">'+cost(buy)+' ₽</p><div class="pinkTrack"><i style="width:'+pct(have.length,list.length)+'%"></i></div><small>В наличии '+have.length+' из '+list.length+' · Всего '+cost(list)+' ₽</small></section>':'<div class="stockStats"><div class="panel"><small>В наличии</small><h2>'+have.length+'</h2></div><div class="panel remainingPink"><small>Нужно купить</small><h2>'+buy.length+'</h2></div></div>')+ (shopping?[["Нужно купить",buy],["В наличии",have]]:[["В наличии",have],["Закончилось",buy]]).map(g=>'<h3>'+g[0]+'</h3><section class="panel">'+(g[1].map(x=>'<div class="fridgeRow stockRow"><div><strong>'+esc(x.p.name)+'</strong><span>'+esc(x.p.store||x.p.tag||"")+'</span></div>'+(shopping?'<span>'+(x.p.price?x.p.price+' ₽':'')+'</span><button class="mealCheck '+(x.r.have?'done':'')+'" onclick="MDB.toggleFridge(\''+esc(x.p.id)+'\')">'+(x.r.have?'✓':'')+'</button>':'<button aria-label="Наличие" class="stockSwitch '+(x.r.have?'on':'')+'" onclick="MDB.toggleFridge(\''+esc(x.p.id)+'\')"><i></i></button>')+'</div>').join("")||'<p class="planEmpty">Нет продуктов</p>')+'</section>').join("")+'<button class="primaryWide" onclick="MDB.setSub(\'nutrition\',\''+(shopping?'products':'shopping')+'\')">'+(shopping?'+ Добавить из продуктов':'Список покупок · '+buy.length)+'</button>';
  }
  function training() {
    var tab=sub.training, tabs=[["plan","План"],["exercises","Упражнения"],["workouts","Мои тренировки"],["progress","Силовой прогресс"]];
    tabs=visibleTabs("training",tabs);if(!tabs.some(x=>x[0]===tab))tab=sub.training=tabs[0][0];
    var nav=tabs.map(function(x){return '<button class="'+(tab===x[0]?"selected":"")+'" onclick="MDB.setSub(\'training\',\''+x[0]+'\')">'+x[1]+'</button>';}).join("");
    var body=tab==="plan"?trainPlan():tab==="exercises"?exerciseLibrary():tab==="workouts"?workoutLibrary():trainProgress();
    return shell(title("Тренировки","Сила растёт там, где появляется система.")+'<div class="segmented">'+nav+'</div>'+body);
  }

  var trainDate=iso(), exerciseQuery="", muscleFilter="Все", selectedExercise="", activeWorkout=null;
  function trainWeek(d){trainDate=d;render();}
  function trainPlan(){
    var monday=shiftDate(trainDate,-((new Date(trainDate+"T12:00:00").getDay()+6)%7)),dates=Array.from({length:7},(_,i)=>shiftDate(monday,i)),planned=state.workoutPlan.filter(x=>dates.includes(x.date)),done=planned.filter(x=>x.done).length;
    return '<div class="editorialCalendar panel trainCalendar"><div class="balanceSplit"><div><small>Неделя</small><h2>'+new Date(monday+"T12:00:00").toLocaleDateString("ru-RU",{day:"numeric",month:"short"})+' — '+new Date(dates[6]+"T12:00:00").toLocaleDateString("ru-RU",{day:"numeric",month:"long"})+'</h2></div><input aria-label="Выбрать дату" type="date" value="'+trainDate+'" onchange="MDB.trainWeek(this.value)"></div><div class="planCalendar"><button aria-label="Предыдущая неделя" onclick="MDB.trainWeek(\''+shiftDate(monday,-7)+'\')">‹</button><div class="planDays">'+dates.map(d=>'<button class="planDay '+(d===trainDate?'chosen':'')+'" onclick="MDB.trainWeek(\''+d+'\')"><span>'+new Date(d+"T12:00:00").toLocaleDateString("ru-RU",{weekday:"short"})+'</span><b>'+Number(d.slice(-2))+'</b><small class="pinkText">'+(planned.some(x=>x.date===d)?'●':' ')+'</small></button>').join("")+'</div><button aria-label="Следующая неделя" onclick="MDB.trainWeek(\''+shiftDate(monday,7)+'\')">›</button></div></div><div class="trainLayout"><section class="panel weekStats"><h3>Тренировки за неделю</h3><h2>'+done+' / '+planned.length+'</h2><div class="pinkTrack"><i style="width:'+pct(done,planned.length)+'%"></i></div></section><section class="panel trainingPlan"><h3>План на неделю</h3><div class="trainingList">'+dates.map(d=>'<div class="trainingDayGroup"><div class="sectionTop"><div><strong>'+new Date(d+"T12:00:00").toLocaleDateString("ru-RU",{weekday:"long"})+'</strong><small class="trainingDateLabel">'+new Date(d+"T12:00:00").toLocaleDateString("ru-RU",{day:"numeric",month:"long"})+'</small></div><button class="textAction" onclick="MDB.planWorkout(\''+d+'\')">+ Добавить</button></div>'+(planned.filter(x=>x.date===d).map(x=>{var w=state.workouts.find(z=>z.id===x.workoutId);return '<div class="planMeal"><span class="gymTile">'+navIcon("gym")+'</span><div onclick="MDB.workoutDetail(\''+esc(x.workoutId)+'\')"><strong>'+esc(w?w.name:"Тренировка")+'</strong><span>'+(w?w.exerciseIds.length:0)+' упражнений · '+(w?w.minutes:0)+' мин</span></div><button class="mealCheck '+(x.done?'done':'')+'" onclick="MDB.doneWorkout(\''+esc(x.id)+'\')">'+(x.done?'✓':'')+'</button></div>';}).join("")||'<p class="planEmpty">Нет тренировок</p>')+'</div>').join("")+'</div></section></div>';
  }
  function exerciseFilter(key,v){if(key==="query")exerciseQuery=v;else muscleFilter=v;render();}
  function exerciseLibrary(){var list=state.exercises.filter(x=>x.name.toLowerCase().includes(exerciseQuery.toLowerCase())&&(muscleFilter==="Все"||x.muscle.includes(muscleFilter)));return '<h3>Мои упражнения <small>'+state.exercises.length+'</small></h3><form class="librarySearch" onsubmit="event.preventDefault();MDB.exerciseFilter(\'query\',this.elements.q.value)"><input name="q" placeholder="Поиск" value="'+esc(exerciseQuery)+'"><button>Найти</button></form><div class="filterPills">'+["Все","Ягодицы","Ноги","Спина","Плечи","Руки"].map(x=>'<button class="'+(muscleFilter===x?'selected':'')+'" onclick="MDB.exerciseFilter(\'muscle\',\''+x+'\')">'+x+'</button>').join("")+'</div><section class="panel">'+list.map(x=>'<div class="exerciseLine" onclick="MDB.exerciseDetail(\''+esc(x.id)+'\')">'+exercisePhoto(x)+'<div><strong>'+esc(x.name)+'</strong><p>'+esc(x.muscle)+' · '+esc(x.equipment)+'</p><small class="pinkText">'+x.sets+' × '+x.reps+'</small></div><span>›</span></div>').join("")+'</section><button class="primaryWide" onclick="MDB.exerciseForm()">+ Создать упражнение</button>';}
  function exercisePhoto(x){return x.image?'<img class="exercisePhoto" src="'+esc(x.image)+'">':'<span class="gymTile exercisePhoto">'+navIcon("gym")+'</span>';}
  function exerciseForm(id){var x=state.exercises.find(a=>a.id===id)||{};modal(id?"Редактировать упражнение":"Новое упражнение",[["Название","name"],["Группа мышц","muscle"],["Оборудование","equipment"],["Фото (URL)","image"],["Подходы","sets"],["Повторения","reps"]].map(a=>({label:a[0],name:a[1],value:x[a[1]],required:a[1]==="name",type:["sets","reps"].includes(a[1])?"number":"text"})),f=>{var obj={name:f.get("name"),muscle:f.get("muscle"),equipment:f.get("equipment"),image:f.get("image"),sets:Math.max(1,+f.get("sets")||3),reps:Math.max(1,+f.get("reps")||10)};if(id)Object.assign(x,obj);else state.exercises.push(Object.assign(obj,{id:"e"+Date.now()}));save();});}
  function exerciseDetail(id){var x=state.exercises.find(a=>a.id===id);if(!x)return;document.getElementById("app").innerHTML=shell('<button class="textAction backAction" onclick="MDB.setSub(\'training\',\'exercises\')">← Упражнения</button><section class="panel recipeDetail">'+exercisePhoto(x)+'<small class="pinkText">'+esc(x.muscle)+'</small><h2>'+esc(x.name)+'</h2><p>'+esc(x.equipment)+'</p><div class="stockStats"><div class="panel">Подходы<h2>'+x.sets+'</h2></div><div class="panel">Повторения<h2>'+x.reps+'</h2></div></div><button class="wideAction" onclick="MDB.exerciseForm(\''+esc(id)+'\')">Изменить</button></section>');}
  function workoutLibrary(){return '<h3>Мои программы <small>'+state.workouts.length+'</small></h3><section class="panel">'+state.workouts.map(w=>'<div class="programLine"><div class="exerciseLine" onclick="MDB.workoutDetail(\''+esc(w.id)+'\')"><span class="gymTile">'+navIcon("gym")+'</span><div><small class="pinkText">'+esc(w.group||"")+'</small><strong>'+esc(w.name)+'</strong><p>'+w.exerciseIds.length+' упражнений · '+w.exerciseIds.reduce((s,id)=>s+(state.exercises.find(x=>x.id===id)?.sets||0),0)+' подходов</p><small>Последняя тренировка: '+esc(w.lastDate||"—")+'</small></div><span>›</span></div><div class="programActions"><button class="outlineBtn" onclick="MDB.scheduleProgram(\''+esc(w.id)+'\')">В план</button><button class="outlineBtn pinkSoft" onclick="MDB.startWorkout(\''+esc(w.id)+'\')">Начать</button></div></div>').join("")+'</section><button class="primaryWide" onclick="MDB.workoutForm()">+ Создать тренировку</button>';}
  function scheduleProgram(id){modal("В план",[{label:"Дата",name:"date",type:"date",value:iso(),required:true}],f=>{state.workoutPlan.push({id:"wp"+Date.now(),date:f.get("date"),workoutId:id,done:false});save();});}
  function workoutForm(id){var w=state.workouts.find(x=>x.id===id)||{exerciseIds:[]};modal(id?"Изменить программу":"Создать тренировку",[{label:"Название",name:"name",value:w.name,required:true},{label:"Группа",name:"group",value:w.group},{label:"Длительность, мин",name:"minutes",type:"number",value:w.minutes}].concat(Array.from({length:Math.max(state.exercises.length,w.exerciseIds.length)},(_,i)=>({label:"Упражнение "+(i+1),name:"e"+i,type:"select",options:[["","Не выбрано"]].concat(state.exercises.map(x=>[x.id,x.name])),value:w.exerciseIds[i]||""}))),f=>{var obj={name:f.get("name"),group:f.get("group"),minutes:+f.get("minutes")||30,exerciseIds:Array.from({length:Math.max(state.exercises.length,w.exerciseIds.length)},(_,i)=>f.get("e"+i)).filter(Boolean)};if(id)Object.assign(w,obj);else state.workouts.push(Object.assign(obj,{id:"w"+Date.now()}));save();});}
  function lastLog(id){return state.logs.filter(x=>x.exerciseId===id).sort((a,b)=>a.date.localeCompare(b.date)).at(-1);}
  function workoutDetail(id){var w=state.workouts.find(x=>x.id===id);if(!w)return;document.getElementById("app").innerHTML=shell('<button class="textAction backAction" onclick="MDB.setSub(\'training\',\'workouts\')">← Мои тренировки</button><div class="programDetail"><section class="panel"><small>'+esc(w.group||"")+'</small><h2>'+esc(w.name)+'</h2><p>'+w.exerciseIds.length+' упражнений · '+w.minutes+' мин</p><div class="lastTraining"><small>Последняя тренировка</small><span class="pinkText">'+esc(w.lastDate||"—")+'</span></div><div class="programActions"><button class="primaryWide" onclick="MDB.startWorkout(\''+esc(id)+'\')">Начать тренировку</button><button class="outlineBtn" onclick="MDB.scheduleProgram(\''+esc(id)+'\')">＋</button></div></section><section class="panel"><div class="sectionTop"><h3>Упражнения</h3><button class="textAction" onclick="MDB.workoutForm(\''+esc(id)+'\')">Изменить</button></div>'+w.exerciseIds.map(eid=>{var x=state.exercises.find(z=>z.id===eid),l=lastLog(eid);return x?'<div class="exerciseLine">'+exercisePhoto(x)+'<div><strong>'+esc(x.name)+'</strong><p class="pinkText">'+(l?l.weight+' кг':'—')+' <small>последний вес</small></p><small class="setPill">'+x.sets+' × '+x.reps+'</small></div></div>':"";}).join("")+'</section></div>');}
  function startWorkout(id){var w=state.workouts.find(x=>x.id===id);if(!w||!w.exerciseIds.length)return;activeWorkout={id:id,rows:w.exerciseIds.map(eid=>{var e=state.exercises.find(x=>x.id===eid),l=lastLog(eid);return e?{id:eid,open:false,sets:Array.from({length:e.sets},()=>({weight:l?l.weight:0,reps:e.reps,done:false}))}:null;}).filter(Boolean)};if(activeWorkout.rows.length)activeWorkout.rows[0].open=true;workoutRun();}
  function workoutRun(){var a=activeWorkout;if(!a)return;var w=state.workouts.find(x=>x.id===a.id),all=a.rows.flatMap(x=>x.sets),done=all.filter(x=>x.done).length;document.getElementById("app").innerHTML=shell('<h2>'+esc(w.name)+'</h2><section class="panel pinkBalance"><h3>Тренировка</h3><p>'+a.rows.filter(x=>x.sets.every(s=>s.done)).length+' / '+a.rows.length+' упражнений · '+done+' / '+all.length+' подходов</p><div class="pinkTrack"><i style="width:'+pct(done,all.length)+'%"></i></div></section>'+a.rows.map((x,i)=>{var e=state.exercises.find(z=>z.id===x.id);return '<section class="panel runCard"><div class="exerciseLine" onclick="MDB.runToggle('+i+')"><span class="gymTile">'+(x.sets.every(s=>s.done)?'✓':i+1)+'</span><div><strong>'+esc(e.name)+'</strong><p>'+x.sets.filter(s=>s.done).length+' / '+x.sets.length+' подходов · '+e.reps+' повторов</p></div><span>'+(x.open?'⌃':'⌄')+'</span></div>'+(x.open?'<small>Предыдущий вес: '+(lastLog(x.id)?.weight??"—")+'</small><div class="setGrid"><small>Подход</small><small>Вес, кг</small><small>Повторы</small><small>Готово</small>'+x.sets.map((s,j)=>'<span>'+(j+1)+'</span><input type="number" min="0" step="0.1" value="'+s.weight+'" onchange="MDB.runValue('+i+','+j+',\'weight\',this.value)"><input type="number" min="1" value="'+s.reps+'" onchange="MDB.runValue('+i+','+j+',\'reps\',this.value)"><button class="mealCheck '+(s.done?'done':'')+'" onclick="MDB.runCheck('+i+','+j+')">'+(s.done?'✓':'')+'</button>').join("")+'</div><button class="textAction" onclick="MDB.runAdd('+i+')">+ Добавить подход</button>':'')+'</section>';}).join("")+'<button class="primaryWide" onclick="MDB.finishWorkout()">Завершить тренировку</button>');}
  function runToggle(i){activeWorkout.rows[i].open=!activeWorkout.rows[i].open;workoutRun();}
  function runValue(i,j,k,v){activeWorkout.rows[i].sets[j][k]=Math.max(k==="reps"?1:0,+v||0);}
  function runCheck(i,j){var s=activeWorkout.rows[i].sets[j];s.done=!s.done;workoutRun();}
  function runAdd(i){var a=activeWorkout.rows[i].sets;a.push({...a.at(-1),done:false});workoutRun();}
  function finishWorkout(){var a=activeWorkout;if(!a)return;var rows=a.rows.filter(x=>x.sets.some(s=>s.done));if(!rows.length)return;var w=state.workouts.find(x=>x.id===a.id);rows.forEach((x,i)=>{var sets=x.sets.filter(s=>s.done),weight=Math.max(...sets.map(s=>s.weight));state.logs.push({id:"l"+Date.now()+"-"+i,exerciseId:x.id,date:iso(),weight:weight,reps:sets.find(s=>s.weight===weight).reps,sets:sets});});w.lastDate=iso();var p=state.workoutPlan.find(x=>x.workoutId===a.id&&x.date===iso()&&!x.done);if(p)p.done=true;save();activeWorkout=null;document.getElementById("app").innerHTML=shell('<section class="panel pinkBalance"><h2>✓ Тренировка завершена</h2><p>'+rows.length+' упражнений · '+rows.reduce((n,x)=>n+x.sets.filter(s=>s.done).length,0)+' подходов</p>'+rows.map(x=>'<p>'+esc(state.exercises.find(e=>e.id===x.id).name)+' · '+lastLog(x.id).weight+' кг</p>').join("")+'<p>Результаты сохранены в силовом прогрессе.</p><button class="primaryWide" onclick="MDB.setSub(\'training\',\'progress\')">Силовой прогресс</button></section>');}
  function chooseExercise(id){selectedExercise=id;render();}
  function trainProgress(){var id=selectedExercise||state.exercises[0]?.id,logs=state.logs.filter(x=>x.exerciseId===id).sort((a,b)=>a.date.localeCompare(b.date)),last=logs.at(-1),min=Math.min(...logs.map(x=>x.weight)),max=Math.max(...logs.map(x=>x.weight));return '<select class="exerciseSelect" onchange="MDB.chooseExercise(this.value)">'+state.exercises.map(x=>'<option value="'+esc(x.id)+'" '+(id===x.id?'selected':'')+'>'+esc(x.name)+'</option>').join("")+'</select><section class="panel pinkBalance"><small>Текущий рабочий вес</small><h2>'+(last?last.weight+' кг':'—')+'</h2>'+(logs.length?'<svg viewBox="0 0 320 120" class="realChart"><polyline fill="none" stroke="var(--accent)" stroke-width="3" points="'+logs.map((x,i)=>(10+i*300/Math.max(1,logs.length-1))+','+(110-(x.weight-min)*100/Math.max(1,max-min))).join(" ")+'"/></svg><div class="balanceSplit"><small>Начальный: '+logs[0].weight+' кг</small><small>Рекорд: '+max+' кг</small></div>':'<p>Пока нет результатов</p>')+'</section><h3>История</h3><section class="panel">'+logs.slice().reverse().map(x=>'<div class="logRow"><div><strong>'+esc(x.date)+'</strong><span>'+(Array.isArray(x.sets)?x.sets.length+' × ':'')+x.reps+' повторов</span></div><b>'+x.weight+' кг</b></div>').join("")+'</section><button class="primaryWide" onclick="MDB.quickAdd(\'log\')">+ Записать результат</button>';}

  var progressTab="overview",weightPeriod="month",measureKey="chest";
  var measureNames={chest:"Грудь",waist:"Талия",hips:"Бёдра"};
  function progressSelect(k,v){if(k==="tab")progressTab=v;else if(k==="period")weightPeriod=v;else measureKey=v;render();}
  function sortedRecords(a){return a.slice().sort((x,y)=>x.date.localeCompare(y.date));}
  function periodRecords(a,p){var days={week:7,month:30,year:365}[p];return days?a.filter(x=>x.date>=shiftDate(iso(),1-days)&&x.date<=iso()):a;}
  function delta(n,unit){return (n>0?"+":"")+Number(n.toFixed(1)).toLocaleString("ru-RU")+" "+unit;}
  function recordChart(a,key){if(!a.length)return '<p>Нет записей за этот период</p>';var values=a.map(x=>+x[key]),lo=Math.min(...values),hi=Math.max(...values),range=Math.max(hi-lo,0.5),points=values.map((v,i)=>[a.length===1?160:20+i*280/(a.length-1),105-(v-lo)*85/range]);return '<svg class="recordChart" viewBox="0 0 320 145" role="img" aria-label="График динамики">'+[20,48,76,105].map(y=>'<path d="M20 '+y+' H300" stroke="var(--line)"/>').join("")+'<polygon fill="var(--soft)" points="'+points.map(p=>p.join(",")).join(" ")+' '+points.at(-1)[0]+',105 '+points[0][0]+',105"/><polyline fill="none" stroke="var(--accent)" stroke-width="2.5" points="'+points.map(p=>p.join(",")).join(" ")+'"/>'+points.map(p=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="3" fill="var(--accent)"/>').join("")+'<text x="20" y="130" font-size="10" fill="var(--muted)">'+esc(a[0].date.slice(5))+'</text><text x="300" y="130" text-anchor="end" font-size="10" fill="var(--muted)">'+esc(a.at(-1).date.slice(5))+'</text></svg>';}
  function progress(){
    var w=sortedRecords(state.weights),m=sortedRecords(state.measures),current=w.at(-1)?.value,start=w[0]?.value,target=state.profile.target,change=current-start,goalPct=start===target?(current===target?100:0):pct(start-current,start-target),mw=periodRecords(w,"month");
    var tabs=[["overview","Обзор"],["weight","Вес"],["measure","Замеры"]];
    tabs=visibleTabs("progress",tabs);if(!tabs.some(x=>x[0]===progressTab))progressTab=tabs[0][0];
    var nav='<div class="segmented">'+tabs.map(x=>'<button class="'+(progressTab===x[0]?'selected':'')+'" onclick="MDB.progressSelect(\'tab\',\''+x[0]+'\')">'+x[1]+'</button>').join("")+'</div>';
    var buttons='<div class="programActions"><button class="primaryWide" onclick="MDB.weightEntry()">+ Записать вес</button><button class="outlineBtn" onclick="MDB.measureEntry()">+ Добавить замеры</button></div>';
    var measureRows=Object.keys(measureNames).map(k=>{var a=m.filter(x=>x[k]!=null&&x[k]>0),last=a.at(-1);return '<div class="logRow"><div><strong>'+measureNames[k]+'</strong><span>'+esc(last?.date||"")+'</span></div><b>'+(last?last[k]+' см':'—')+'</b><small class="pinkText">'+(last?delta(last[k]-a[0][k],"см"):"")+'</small></div>';}).join("");
    var weightHistory=a=>a.slice().reverse().map((x,i)=>'<div class="logRow"><div><strong>'+esc(x.date)+'</strong></div><b>'+x.value+' кг</b><small class="pinkText">'+(a.length-i>1?delta(x.value-a[a.length-i-2].value,"кг"):"")+'</small><button class="textAction" onclick="MDB.weightEntry('+state.weights.indexOf(x)+')">⋯</button></div>').join("");
    var body="";
    if(progressTab==="overview"){body='<div class="progressOverview"><section class="panel pinkBalance progressGoal"><h3>Моя цель</h3><div class="balanceSplit"><div><small>Текущий вес</small><p class="balanceNumber">'+(current??"—")+' кг</p></div><div><small>Цель</small><p>'+target+' кг</p></div></div><div class="pinkTrack"><i style="width:'+(Number.isFinite(goalPct)?goalPct:0)+'%"></i></div><div class="balanceSplit"><small>Старт: '+(start??"—")+' кг</small><small>'+Math.round(goalPct||0)+'% пути</small></div><div class="balanceSplit goalFoot"><div><small>Изменение веса</small><p>'+(w.length?delta(change,"кг"):"—")+'</p></div><div><small>Осталось</small><p>'+(w.length?Math.abs(current-target).toFixed(1)+' кг':"—")+'</p></div></div></section><section class="panel progressTrend"><div class="sectionTop"><h3>Динамика веса</h3><button class="textAction" onclick="MDB.progressSelect(\'tab\',\'weight\')">Подробнее</button></div><div class="balanceSplit"><small>Последние 30 дней</small><span class="pinkText">'+(mw.length?delta(mw.at(-1).value-mw[0].value,"кг"):"")+'</span></div>'+recordChart(mw,"value")+'</section></div><div class="progressColumns"><section class="panel measureOverview"><div class="sectionTop"><h3>Последние замеры</h3><button class="textAction" onclick="MDB.progressSelect(\'tab\',\'measure\')">Все замеры</button></div>'+measureRows+'</section><section class="panel desktopWeightHistory"><h3>История веса</h3>'+weightHistory(w.slice(-4))+'</section></div>'+buttons;}
    else if(progressTab==="weight"){var a=periodRecords(w,weightPeriod);body='<section class="panel pinkBalance"><small>Текущий вес</small><div class="balanceSplit"><h2>'+(current??"—")+' кг</h2><span class="setPill pinkText">'+(a.length?delta(a.at(-1).value-a[0].value,"кг"):"—")+'</span></div><div class="filterPills">'+[["week","Неделя"],["month","Месяц"],["year","Год"],["all","Всё"]].map(x=>'<button class="'+(weightPeriod===x[0]?'selected':'')+'" onclick="MDB.progressSelect(\'period\',\''+x[0]+'\')">'+x[1]+'</button>').join("")+'</div>'+recordChart(a,"value")+'<div class="pinkMacros">'+[["Начальный",a[0]?.value],["Средний",a.length?Number((a.reduce((s,x)=>s+x.value,0)/a.length).toFixed(1)):null],["Минимальный",a.length?Math.min(...a.map(x=>x.value)):null]].map(x=>'<div><small>'+x[0]+'</small><p>'+(x[1]??"—")+'</p></div>').join("")+'</div></section><h3>История веса</h3><section class="panel">'+weightHistory(a)+'</section><button class="primaryWide" onclick="MDB.weightEntry()">+ Записать вес</button>';}
    else{var a=m.filter(x=>x[measureKey]!=null&&x[measureKey]>0),last=a.at(-1);body='<h3>Мои замеры</h3><section class="panel">'+measureRows+'</section><button class="primaryWide" onclick="MDB.measureEntry()">+ Добавить замеры</button><h3>Динамика замеров</h3><section class="panel pinkBalance"><div class="filterPills">'+Object.keys(measureNames).map(k=>'<button class="'+(measureKey===k?'selected':'')+'" onclick="MDB.progressSelect(\'measure\',\''+k+'\')">'+measureNames[k]+'</button>').join("")+'</div><div class="balanceSplit"><h2>'+(last?last[measureKey]+' см':'—')+'</h2><span class="pinkText">'+(last?delta(last[measureKey]-a[0][measureKey],"см"):"")+'</span></div>'+recordChart(periodRecords(a,"month"),measureKey)+'<small>Последний месяц</small></section><h3>История · '+measureNames[measureKey]+'</h3><section class="panel">'+a.slice().reverse().map(x=>'<div class="logRow"><div><strong>'+esc(x.date)+'</strong></div><b>'+x[measureKey]+' см</b><button class="textAction" onclick="MDB.measureEntry('+state.measures.indexOf(x)+')">⋯</button></div>').join("")+'</section>';}
    return shell(title("Прогресс","")+nav+body);
  }
  function customEntry(title,body,saveFn){document.body.insertAdjacentHTML("beforeend",'<div class="modalShade"><div class="modalBox"><div class="modalTitle"><h2>'+title+'</h2><button class="roundIcon" onclick="MDB.closeModal()">×</button></div><form id="mdbForm">'+body+'<button class="primaryWide">Сохранить</button></form></div></div>');document.getElementById("mdbForm").onsubmit=e=>{e.preventDefault();if(saveFn(new FormData(e.target))===false)return;save();closeModal();render();};}
  function weightEntry(index){var x=state.weights[index],last=sortedRecords(state.weights).at(-1);customEntry("Записать вес",'<div class="weightEntry"><small>Твой вес сегодня</small><div class="weightStepper"><button type="button" onclick="MDB.stepWeight(-0.1)">−</button><input id="weightValue" name="value" type="number" step="0.1" min="0.1" required value="'+(x?.value??last?.value??"")+'"><button type="button" onclick="MDB.stepWeight(0.1)">+</button></div><small>Предыдущий вес: '+(last?last.value.toLocaleString("ru-RU")+' кг':"—")+'</small></div><label>Дата взвешивания<input type="date" name="date" required value="'+(x?.date||iso())+'"></label>',f=>{var v={date:f.get("date"),value:+f.get("value")};if(x)Object.assign(x,v);else state.weights.push(v);});}
  function stepWeight(n){var el=document.getElementById("weightValue");el.value=Math.max(0.1,Math.round((+el.value+n)*10)/10).toFixed(1);}
  function measureEntry(index){var x=state.measures[index],last=sortedRecords(state.measures).at(-1);customEntry("Новые замеры",'<div class="measureEntry"><svg viewBox="0 0 100 180" aria-hidden="true"><path d="M38 10 Q50 0 62 10 L65 30 Q80 40 77 63 L65 85 Q64 100 78 120 L72 166 L55 166 L50 125 L45 166 L28 166 L22 120 Q36 100 35 85 L23 63 Q20 40 35 30Z" fill="var(--soft)" stroke="var(--accent)"/>'+[53,85,116].map(y=>'<path d="M22 '+y+' H78" stroke="var(--accent)" stroke-dasharray="4 3"/>').join("")+'</svg><div>'+Object.keys(measureNames).map(k=>'<label>'+measureNames[k]+'<input name="'+k+'" type="number" step="0.1" min="0.1" placeholder="см" value="'+(x?.[k]||"")+'"><small>Предыдущий: '+(last?.[k]||"—")+' см</small></label>').join("")+'</div></div><label>Дата<input type="date" name="date" required value="'+(x?.date||iso())+'"></label>',f=>{var v={date:f.get("date")};Object.keys(measureNames).forEach(k=>{if(f.get(k)!=="")v[k]=+f.get(k);});if(Object.keys(v).length===1)return false;if(x)Object.assign(x,v);else state.measures.push(v);});}

  var settingPage="",tagKind="dish",appearanceDraft=null;
  var settingItems=[["personal","Личные данные","user"],["goals","Цели и КБЖУ","chart"],["appearance","Внешний вид","home"],["sections","Управление разделами","gym"],["dishTags","Теги блюд","food"],["productTags","Теги продуктов","food"]];
  var sectionGroups=[["nutrition","Питание",[["plan","План питания"],["kbu","КБЖУ"],["dishes","Блюда"],["products","Продукты"],["fridge","Холодильник"],["shopping","Список покупок"]]],["training","Тренировки",[["plan","План тренировок"],["exercises","Упражнения"],["workouts","Мои тренировки"],["progress","Силовой прогресс"]]],["progress","Прогресс",[["overview","Обзор"],["weight","Вес"],["measure","Замеры тела"]]]];
  var colors=[["#C77898","Розовый"],["#A394C5","Лавандовый"],["#94435C","Бордовый"],["#83A895","Зелёный"],["#8CA7C4","Голубой"],["#555555","Графитовый"]];
  function settingOpen(k){settingPage=k;appearanceDraft=null;if(k==="dishTags"||k==="productTags")tagKind=k==="dishTags"?"dish":"product";render();}
  function settingRow(x){return '<button class="settingsLink '+(settingPage===x[0]?'chosen':'')+'" onclick="MDB.settingOpen(\''+x[0]+'\')"><span class="settingsIcon">'+navIcon(x[2])+'</span><span>'+x[1]+'</span><span>›</span></button>';}
  function tagsFor(k){var list=k==="dish"?state.dishes:state.products;return [...new Set((state.settings.tags?.[k]||[]).concat(list.map(x=>x.tag).filter(Boolean)))];}
  function tagEdit(old){var k=tagKind;modal(old?"Изменить тег":"Добавить тег",[{label:"Название тега",name:"tag",value:old||"",required:true}],f=>{var n=f.get("tag").trim();if(!n)return;state.settings.tags=state.settings.tags||{};state.settings.tags[k]=tagsFor(k).filter(t=>t!==old).concat(n);if(old)(k==="dish"?state.dishes:state.products).forEach(x=>{if(x.tag===old)x.tag=n;});save();});}
  function tagDelete(t){if(!confirm("Удалить тег? Блюда и продукты сохранятся."))return;state.settings.tags=state.settings.tags||{};state.settings.tags[tagKind]=tagsFor(tagKind).filter(x=>x!==t);(tagKind==="dish"?state.dishes:state.products).forEach(x=>{if(x.tag===t)x.tag="";});save();render();}
  function tagSwitch(k){tagKind=k;settingPage=k==="dish"?"dishTags":"productTags";render();}
  function appearanceChange(k,v){appearanceDraft=appearanceDraft||{theme:state.settings.theme||"light",accent:state.settings.accent||colors[0][0]};appearanceDraft[k]=v;render();}
  function appearanceSave(){if(appearanceDraft)Object.assign(state.settings,appearanceDraft);save();appearanceDraft=null;render();}
  function applyAppearance(){if(typeof document.documentElement==="undefined")return;var el=document.documentElement;el.dataset.theme=state.settings.theme||"light";el.style.setProperty("--chosen-accent",state.settings.accent||colors[0][0]);}
  function sectionVisible(group,key){return state.settings.hiddenTabs?.[group]?.[key]!==true;}
  function visibleTabs(group,tabs){var list=tabs.filter(x=>sectionVisible(group,x[0]));return list.length?list:tabs.slice(0,1);}
  function saveSettingsForm(e,kind){e.preventDefault();var f=new FormData(e.target),p=state.profile;if(kind==="personal"){p.name=f.get("name").trim()||p.name;p.birth=f.get("birth");p.height=+f.get("height")||null;p.avatar=f.get("avatar");}else if(kind==="goals"){p.goal=f.get("goal");["target","calories","protein","fat","carbs"].forEach(k=>p[k]=+f.get(k));}else{state.settings.hiddenTabs=state.settings.hiddenTabs||{};sectionGroups.forEach(g=>{state.settings.hiddenTabs[g[0]]={};g[2].forEach(t=>state.settings.hiddenTabs[g[0]][t[0]]=!f.has(g[0]+"-"+t[0]));if(g[2].every(t=>state.settings.hiddenTabs[g[0]][t[0]]))state.settings.hiddenTabs[g[0]][g[2][0][0]]=false;});}save();render();}
  function settings(){
    var p=state.profile,avatar=p.avatar?'<img class="settingsAvatar" src="'+esc(p.avatar)+'">':'<span class="settingsAvatar">'+esc(p.name.charAt(0))+'</span>',menu='<section class="panel settingsProfile" onclick="MDB.settingOpen(\'personal\')">'+avatar+'<div><h3>'+esc(p.name)+'</h3><small>Мой профиль</small></div><span>›</span></section><small class="settingsGroupLabel">ПЕРСОНАЛИЗАЦИЯ</small><section class="panel settingsMenu">'+settingItems.slice(0,4).map(settingRow).join("")+'</section><small class="settingsGroupLabel">БИБЛИОТЕКА</small><section class="panel settingsMenu">'+settingItems.slice(4).map(settingRow).join("")+'</section><p class="versionLabel">My Dream Body<br>Версия 2.0</p>';
    var field=(label,key,type="text",value=p[key])=>'<label>'+label+'<input name="'+key+'" type="'+type+'" value="'+esc(value??"")+'" '+(type==="number"?'min="0" step="any"':'')+'></label>';
    var form=(kind,body)=>'<form class="settingsForm" onsubmit="MDB.saveSettingsForm(event,\''+kind+'\')">'+body+'<button class="primaryWide">Сохранить</button></form>';
    var body="";
    if(settingPage==="personal")body=form("personal",'<div class="avatarCenter">'+avatar+'<small class="pinkText">Изменить фото</small></div><section class="panel">'+field("Имя","name")+field("Дата рождения","birth","date")+field("Рост, см","height","number")+field("Фото (URL)","avatar")+'</section>');
    if(settingPage==="goals"){var goals=["Снижение веса","Поддержание веса","Набор массы"],g=goals.includes(p.goal)?p.goal:p.goal==="Плавное снижение веса"?goals[0]:p.goal; if(!goals.includes(g))goals.push(g);body=form("goals",'<h3>Моя цель</h3><section class="panel">'+goals.map(x=>'<label class="goalRadio"><input type="radio" name="goal" value="'+esc(x)+'" '+(g===x?'checked':'')+'>'+esc(x)+'</label>').join("")+'</section><section class="panel">'+field("Целевой вес, кг","target","number")+'<small>Текущий вес: '+(sortedRecords(state.weights).at(-1)?.value??"—")+' кг</small></section><h3>Дневная норма питания</h3><section class="panel">'+field("Калории","calories","number")+field("Белки, г","protein","number")+field("Жиры, г","fat","number")+field("Углеводы, г","carbs","number")+'</section><p class="settingsNote">Эти значения используются в плане питания и расчёте оставшихся КБЖУ.</p>');}
    if(settingPage==="appearance"){var d=appearanceDraft||{theme:state.settings.theme||"light",accent:state.settings.accent||colors[0][0]};body='<h3>Тема приложения</h3><div class="themeOptions">'+["light","dark"].map(t=>'<button class="themeChoice '+(d.theme===t?'chosen':'')+'" onclick="MDB.appearanceChange(\'theme\',\''+t+'\')"><div class="themeMini '+t+'"><i></i><i></i><i></i></div>'+ (t==="light"?"Светлая":"Тёмная")+(d.theme===t?' ✓':'')+'</button>').join("")+'</div><h3>Акцентный цвет</h3><section class="panel"><div class="colorChoices">'+colors.map(x=>'<button aria-label="'+x[1]+'" style="background:'+x[0]+'" onclick="MDB.appearanceChange(\'accent\',\''+x[0]+'\')">'+(d.accent===x[0]?'✓':'')+'</button>').join("")+'</div><small>'+esc(colors.find(x=>x[0]===d.accent)?.[1]||"")+'</small></section><h3>Предпросмотр</h3><div class="themePreview '+d.theme+'"><small>Калории за день</small><h2>820 / 1500</h2><div class="pinkTrack"><i style="width:55%;background:'+d.accent+'"></i></div><div class="previewButton" style="background:'+d.accent+'">Добавить блюдо</div></div><button class="primaryWide" onclick="MDB.appearanceSave()">Применить</button>';}
    if(settingPage==="sections")body=form("sections",'<p>Выбери, какие подразделы будут отображаться.</p>'+sectionGroups.map(g=>'<h3>'+g[1]+'</h3><section class="panel">'+g[2].map(t=>'<label class="sectionToggle"><span>'+t[1]+'</span><input type="checkbox" name="'+g[0]+'-'+t[0]+'" '+(sectionVisible(g[0],t[0])?'checked':'')+'><i></i></label>').join("")+'</section>').join("")+'<p class="settingsNote">При скрытии раздела все сохранённые данные остаются в приложении. Один подраздел в каждой группе остаётся доступным.</p>');
    if(settingPage==="dishTags"||settingPage==="productTags")body='<div class="segmented"><button class="'+(tagKind==="dish"?'selected':'')+'" onclick="MDB.tagSwitch(\'dish\')">Блюда</button><button class="'+(tagKind==="product"?'selected':'')+'" onclick="MDB.tagSwitch(\'product\')">Продукты</button></div><h3>Мои теги · '+tagsFor(tagKind).length+'</h3><section class="panel">'+tagsFor(tagKind).map(t=>'<div class="settingsTag"><span>'+esc(t)+'</span><button class="textAction" data-tag="'+esc(t)+'" onclick="MDB.tagEdit(this.dataset.tag)">✎</button><button class="textAction" data-tag="'+esc(t)+'" onclick="MDB.tagDelete(this.dataset.tag)">×</button></div>').join("")+'</section><section class="panel"><h3>Добавить тег</h3><button class="primaryWide" onclick="MDB.tagEdit()">+ Добавить тег</button></section>';
    return shell(title("Настройки","")+'<div class="settingsLayout '+(settingPage?'hasDetail':'')+'"><div class="settingsMenuColumn">'+menu+'</div><div class="settingsDetailColumn">'+(settingPage?'<button class="textAction settingsBack" onclick="MDB.settingOpen(\'\')">← Настройки</button><h2>'+esc(settingItems.find(x=>x[0]===settingPage)?.[1]||"")+'</h2>'+body:'<p class="settingsPlaceholder">Выбери раздел настроек</p>')+'</div></div>');
  }
  function modal(titleText, fields, onSave) {
    var form='<form id="mdbForm">'+fields.map(function(f){
      if(f.type==="choices")return '<fieldset class="formChoiceField"><legend>'+esc(f.label)+'</legend><div class="formChoiceRow">'+f.options.map(o=>'<label class="formChoice"><input type="radio" name="'+esc(f.name)+'" value="'+esc(o[0])+'" '+(f.value===o[0]?'checked':'')+'><span>'+esc(o[1])+'</span></label>').join("")+'</div></fieldset>';
      return '<label>'+f.label+(f.type==="select"?'<select name="'+f.name+'">'+f.options.map(function(o){return '<option value="'+esc(o[0])+'" '+(String(f.value)===String(o[0])?'selected':'')+'>'+esc(o[1])+'</option>';}).join("")+'</select>':'<input name="'+f.name+'" type="'+(f.type||"text")+'" value="'+esc(f.value??"")+'" '+(f.required?"required":"")+'>')+'</label>';
    }).join("")+'<button class="primaryWide">Сохранить</button></form>';
    document.body.insertAdjacentHTML("beforeend",'<div class="modalShade"><div class="modalBox"><div class="modalTitle"><div><h2>'+titleText+'</h2></div><button type="button" class="roundIcon" onclick="MDB.closeModal()">×</button></div>'+form+'</div></div>');
    document.getElementById("mdbForm").onsubmit=function(e){e.preventDefault();onSave(new FormData(e.target));closeModal();render();};
  }
  function closeModal(){var x=document.querySelector(".modalShade");if(x)x.remove();}
  function addMealPrompt(date){modal("Добавить блюдо",[{label:"Блюдо",name:"name",required:true},{label:"Дата",name:"date",type:"date",value:date},{label:"Калории",name:"kcal",type:"number",required:true},{label:"Белки",name:"p",type:"number"},{label:"Жиры",name:"f",type:"number"},{label:"Углеводы",name:"c",type:"number"}],function(f){state.meals.push({id:"m"+Date.now(),name:f.get("name"),date:f.get("date"),kcal:+f.get("kcal"),p:+f.get("p")||0,f:+f.get("f")||0,c:+f.get("c")||0,eaten:false,image:images.bowl});save();});}
  function addDish(id){var d=state.dishes.concat(state.products).find(function(x){return x.id===id;});if(d){state.meals.push({id:"m"+Date.now(),name:d.name,date:iso(),kcal:d.kcal,p:d.p,f:d.f,c:d.c,eaten:false,image:d.image});save();render();}}
  function quickAdd(kind){if(kind==="exercise"){modal("Новое упражнение",[{label:"Название",name:"name",required:true},{label:"Группа мышц",name:"muscle"},{label:"Оборудование",name:"equipment"},{label:"Подходы",name:"sets",type:"number"},{label:"Повторения",name:"reps",type:"number"}],function(f){state.exercises.push({id:"e"+Date.now(),name:f.get("name"),muscle:f.get("muscle"),equipment:f.get("equipment"),sets:+f.get("sets")||3,reps:+f.get("reps")||10});save();});return;}
    if(kind==="workout"){modal("Новая тренировка",[{label:"Название",name:"name",required:true},{label:"Длительность, мин",name:"minutes",type:"number"}],function(f){state.workouts.push({id:"w"+Date.now(),name:f.get("name"),minutes:+f.get("minutes")||30,exerciseIds:[],image:images.training});save();});return;}
    if(kind==="log"){modal("Результат",[{label:"Упражнение",name:"exerciseId",type:"select",options:state.exercises.map(function(e){return[e.id,e.name];})},{label:"Вес, кг",name:"weight",type:"number"},{label:"Повторения",name:"reps",type:"number"}],function(f){state.logs.push({id:"l"+Date.now(),exerciseId:f.get("exerciseId"),date:iso(),weight:+f.get("weight"),reps:+f.get("reps")});save();});return;}
    if(kind==="weight"){modal("Новый вес",[{label:"Дата",name:"date",type:"date",value:iso()},{label:"Вес, кг",name:"value",type:"number",required:true}],function(f){state.weights.push({date:f.get("date"),value:+f.get("value")});save();});return;}
    if(kind==="measure"){modal("Новые объёмы",[{label:"Талия, см",name:"waist",type:"number"},{label:"Бёдра, см",name:"hips",type:"number"},{label:"Грудь, см",name:"chest",type:"number"}],function(f){state.measures.push({date:iso(),waist:+f.get("waist"),hips:+f.get("hips"),chest:+f.get("chest")});save();});return;}
    if(kind==="food"||kind==="product"){addMealPrompt(iso());return;}
    if(!kind){addMealPrompt(iso());}
  }
  function planWorkout(date){if(!state.workouts.length)return;modal("Запланировать тренировку",[{label:"Тренировка",name:"workoutId",type:"select",options:state.workouts.map(function(w){return[w.id,w.name];})},{label:"Дата",name:"date",type:"date",value:date}],function(f){state.workoutPlan.push({id:"wp"+Date.now(),date:f.get("date"),workoutId:f.get("workoutId"),done:false});save();});}
  function eat(id){var m=state.meals.find(function(x){return x.id===id;});if(m){m.eaten=!m.eaten;save();render();}}
  function doneWorkout(id){var x=state.workoutPlan.find(function(a){return a.id===id;});if(x){x.done=!x.done;save();render();}}
  function toggleFridge(id){var x=state.fridge.find(function(a){return a.id===id;});if(x){x.have=!x.have;save();render();}}
  function saveProfile(e){e.preventDefault();var f=new FormData(e.target);state.profile.name=f.get("name");state.profile.target=+f.get("target");state.profile.goal=f.get("goal");save();render();}
  function saveTargets(e){e.preventDefault();var f=new FormData(e.target);state.profile.calories=+f.get("cal");state.profile.protein=+f.get("pro");state.profile.fat=+f.get("fat");state.profile.carbs=+f.get("carb");save();render();}
  function toggleSection(k){state.settings[k]=!state.settings[k];save();render();}
  function setSub(k,v){sub[k]=v;render();}
  function go(p){page=p;if(p==="nutrition"&&!sub.nutrition)sub.nutrition="plan";if(p==="training"&&!sub.training)sub.training="plan";render();}
  function render(){applyAppearance();var root=document.getElementById("app");if(!root)return;root.innerHTML=page==="home"?home():page==="nutrition"?nutrition():page==="training"?training():page==="progress"?progress():settings();}
  window.MDB={openMealPlan,setPlanView,openPlanDay,pickerType,filterDishPicker,pickDish,manualPickerMeal,mealActions,addTodayMeal,settingOpen,tagEdit,tagDelete,tagSwitch,appearanceChange,appearanceSave,saveSettingsForm,progressSelect,weightEntry,stepWeight,measureEntry,trainWeek,exerciseFilter,exerciseForm,exerciseDetail,workoutForm,workoutDetail,scheduleProgram,startWorkout,runToggle,runValue,runCheck,runAdd,finishWorkout,chooseExercise,libraryForm:libraryForm,filterLibrary:filterLibrary,ration:ration,dishDetail:dishDetail,selectPlanDate:selectPlanDate,choosePlanMeal:choosePlanMeal,editPlanMeal:editPlanMeal,deletePlanMeal:deletePlanMeal,go:go,setSub:setSub,eat:eat,doneWorkout:doneWorkout,toggleFridge:toggleFridge,addDish:addDish,addMealPrompt:addMealPrompt,quickAdd:quickAdd,planWorkout:planWorkout,saveProfile:saveProfile,saveTargets:saveTargets,toggleSection:toggleSection,closeModal:closeModal};
  render();
})();
