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

  function seed() {
    return {
      profile: { name: "Эля", target: 52, goal: "Плавное снижение веса", calories: 1500, protein: 110, fat: 55, carbs: 145 },
      meals: [
        { id: "m1", name: "Омлет с сыром и авокадо", date: iso(), kcal: 390, p: 27, f: 27, c: 12, eaten: true, image: images.toast },
        { id: "m2", name: "Курица с рисом и овощами", date: iso(), kcal: 430, p: 38, f: 10, c: 46, eaten: true, image: images.bowl },
        { id: "m3", name: "Греческий йогурт с ягодами", date: iso(), kcal: 180, p: 18, f: 4, c: 18, eaten: false, image: images.bowl },
        { id: "m4", name: "Лосось с картофелем", date: iso(), kcal: 470, p: 34, f: 22, c: 34, eaten: false, image: images.salmon }
      ],
      dishes: [
        { id: "d1", name: "Омлет с сыром и авокадо", kcal: 390, p: 27, f: 27, c: 12, tag: "Завтрак", image: images.toast },
        { id: "d2", name: "Курица с рисом и овощами", kcal: 430, p: 38, f: 10, c: 46, tag: "Высокий белок", image: images.bowl },
        { id: "d3", name: "Греческий йогурт с ягодами", kcal: 180, p: 18, f: 4, c: 18, tag: "Перекус", image: images.bowl },
        { id: "d4", name: "Тост с тунцом и авокадо", kcal: 360, p: 31, f: 15, c: 28, tag: "Высокий белок", image: images.toast },
        { id: "d5", name: "Паста с курицей", kcal: 510, p: 35, f: 14, c: 58, tag: "Ужин", image: images.pasta },
        { id: "d6", name: "Салат с тунцом", kcal: 290, p: 30, f: 12, c: 15, tag: "Лёгкий", image: images.salad }
      ],
      products: [
        { id: "p1", name: "Тунец", kcal: 132, p: 29, f: 1, c: 0, tag: "Белок", image: images.salmon },
        { id: "p2", name: "Авокадо", kcal: 160, p: 2, f: 15, c: 9, tag: "Полезные жиры", image: images.toast },
        { id: "p3", name: "Греческий йогурт", kcal: 73, p: 10, f: 2, c: 4, tag: "Белок", image: images.bowl },
        { id: "p4", name: "Рис", kcal: 130, p: 3, f: 0, c: 28, tag: "Углеводы", image: images.bowl }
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

  function shell(content) {
    var items = [
      ["home", "Главная", "home"],
      ["nutrition", "Питание", "food"],
      ["training", "Тренировки", "gym"],
      ["progress", "Прогресс", "chart"],
      ["settings", "Профиль", "user"]
    ].filter(function (x) { return x[0] === "home" || x[0] === "settings" || state.settings[x[0]] !== false; });

    var nav = items.map(function (x) {
      return '<button class="' + (page === x[0] ? "active" : "") + '" onclick="MDB.go(\'' + x[0] + '\')"><span class="navIcon">' + navIcon(x[2]) + '</span><span>' + x[1] + '</span></button>';
    }).join("");

    return '<div class="appShell">' +
      '<aside class="desktopNav"><div class="logo">My Dream Body</div><div class="navLinks">' + nav + '</div><div class="navQuote"><span>YOUR BODY</span><strong>YOUR<br>PROJECT</strong><small>♡</small></div></aside>' +
      '<main class="pageMain"><header class="topHeader"><div class="searchBox">⌕ <span>Найти в My Dream Body</span></div><div class="headerActions">' + iconButton("♡", "Избранное") + iconButton("♧", "Уведомления") + '<button class="profileMini" onclick="MDB.go(\'settings\')"><span>' + esc(state.profile.name.charAt(0)) + '</span>' + esc(state.profile.name) + '</button></div></header>' +
      '<div class="mobileHeader"><div class="logo">my dream <b>body</b></div><button class="roundIcon">♡</button></div>' +
      content +
      '</main><nav class="mobileNav">' + nav + '<button class="addFloat" onclick="MDB.quickAdd()">＋</button></nav></div>';
  }

  function title(title, subtitle) {
    return '<div class="pageTitle"><div><h1>' + title + '</h1></div><button class="todayPill">' + new Date().toLocaleDateString("ru-RU", { day: "numeric", month: "short" }) + ' <span>⌄</span></button></div>';
  }

  function progressRing(value, max) {
    return '<div class="progressRing" style="--value:' + pct(value, max) + '%"><div><strong>' + Math.max(0, Math.round(max - value)) + '</strong><span>ккал осталось</span></div></div>';
  }

  function macroCard(name, value, max, cls) {
    return '<div class="macroCard ' + cls + '"><div class="macroTop"><span>' + name + '</span><b>' + value + '<small> / ' + max + ' г</small></b></div><div class="macroTrack"><i style="width:' + pct(value, max) + '%"></i></div></div>';
  }


  function home(){
    var t=totals(),p=state.profile;
    var balance='<section class="panel pinkBalance"><h3>Калории за день</h3><div class="balanceSplit"><div><small>Съедено</small><p class="balanceNumber">'+t.k+' <small>ккал</small></p></div><div><small>Осталось</small><p>'+Math.max(0,p.calories-t.k)+' ккал</p></div></div><div class="pinkTrack"><i style="width:'+pct(t.k,p.calories)+'%"></i></div><div class="balanceSplit"><small>0 ккал</small><small>'+p.calories+' ккал</small></div><div class="pinkMacros">'+[["Белки",t.p,p.protein],["Жиры",t.f,p.fat],["Углеводы",t.c,p.carbs]].map(x=>'<div><small>'+x[0]+'</small><p>'+x[1]+' <small>/ '+x[2]+' г</small></p><div class="pinkTrack thin"><i style="width:'+pct(x[1],x[2])+'%"></i></div></div>').join("")+'</div></section>';
    var meals=mealTypes.map(t=>'<div class="mealGroup"><small>'+t[1].toUpperCase()+'</small>'+currentMeals().filter(m=>mealType(m)===t[0]).map(m=>'<div class="mealRow"><img src="'+esc(m.image)+'"><div><strong>'+esc(m.name)+'</strong><span>'+m.kcal+' ккал · Б '+m.p+' · Ж '+m.f+' · У '+m.c+'</span></div><button class="mealCheck '+(m.eaten?'done':'')+'" onclick="MDB.eat(\''+m.id+'\')">'+(m.eaten?'✓':'')+'</button></div>').join("")+'</div>').join("");
    var planned=state.workoutPlan.find(x=>x.date===iso()),w=planned&&state.workouts.find(x=>x.id===planned.workoutId);
    return shell(title("Главная","")+balance+'<div class="dashboardGrid pinkDashboard"><section><div class="sectionTop"><h3>Питание сегодня</h3><button onclick="MDB.go(\'nutrition\')">Весь план</button></div><div class="panel">'+meals+'<button class="wideAction" onclick="MDB.go(\'nutrition\')">+ Добавить блюдо</button></div></section><section><h3>Тренировка сегодня</h3><div class="panel">'+(w?'<h3>'+esc(w.name)+'</h3><p>'+w.exerciseIds.length+' упражнений · '+w.minutes+' мин</p>':'<p>Нет тренировок</p>')+'<button class="primaryWide" onclick="MDB.go(\'training\')">В план тренировок</button></div></section></div>');
  }
  function nutrition() {
    var tab = sub.nutrition;
    var tabs = [["plan","План"],["kbu","КБЖУ"],["dishes","Блюда"],["products","Продукты"],["fridge","Холодильник"],["shopping","Покупки"]];
    var nav = tabs.map(function (x) { return '<button class="' + (tab === x[0] ? "selected" : "") + '" onclick="MDB.setSub(\'nutrition\',\'' + x[0] + '\')">' + x[1] + '</button>'; }).join("");
    var body = tab === "plan" ? mealPlan() : tab === "kbu" ? kbu() : tab === "dishes" ? cardsLibrary(state.dishes, "Блюда", "dish") : tab === "products" ? cardsLibrary(state.products, "Продукты", "product") : fridge(tab === "shopping");
    return shell(title("Питание", "Собери рацион заранее — и оставь голове меньше решений.") + '<div class="segmented">' + nav + '</div>' + body);
  }

  var planDate = iso();
  var mealTypes = [["breakfast","Завтрак"],["lunch","Обед"],["dinner","Ужин"],["snack","Перекус"]];
  function shiftDate(date,n){var d=new Date(date+"T12:00:00");d.setDate(d.getDate()+n);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
  function selectPlanDate(d){if(/^\d{4}-\d{2}-\d{2}$/.test(d)){planDate=d;render();}}
  function mealType(m){if(m.type)return m.type;return ({m1:"breakfast",m2:"lunch",m3:"snack",m4:"dinner"})[m.id]||"snack";}
  function planSum(list){return list.reduce(function(a,m){["kcal","p","f","c"].forEach(function(k){a[k]+=Number(m[k])||0;});return a;},{kcal:0,p:0,f:0,c:0});}

  function mealPlan(){
    var list=state.meals.filter(m=>m.date===planDate), t=planSum(list.filter(m=>m.eaten)),p=state.profile,day=new Date(planDate+"T12:00:00"),monday=shiftDate(planDate,-((day.getDay()+6)%7));
    var days=Array.from({length:7},(_,i)=>{var d=shiftDate(monday,i),dt=new Date(d+"T12:00:00");return '<button class="planDay '+(d===planDate?'chosen':'')+'" onclick="MDB.selectPlanDate(\''+d+'\')"><span>'+dt.toLocaleDateString("ru-RU",{weekday:"short"})+'</span><b>'+dt.getDate()+'</b></button>';}).join("");
    return '<div class="editorialCalendar"><div class="balanceSplit"><div><small>Твой план на</small><h2>'+day.toLocaleDateString("ru-RU",{day:"numeric",month:"long"})+'</h2></div><input aria-label="Выбрать дату" type="date" value="'+planDate+'" onchange="MDB.selectPlanDate(this.value)"></div><div class="planCalendar"><button onclick="MDB.selectPlanDate(\''+shiftDate(planDate,-7)+'\')">‹</button><div class="planDays">'+days+'</div><button onclick="MDB.selectPlanDate(\''+shiftDate(planDate,7)+'\')">›</button></div></div><section class="panel pinkBalance"><div class="balanceSplit"><div><small>Осталось сегодня</small><p class="balanceNumber">'+Math.max(0,p.calories-t.kcal)+' <small>ккал</small></p></div><div><small>Съедено</small><p>'+t.kcal+' / '+p.calories+'</p></div></div><div class="pinkTrack"><i style="width:'+pct(t.kcal,p.calories)+'%"></i></div><div class="balanceSplit"><small>Б '+t.p+' / '+p.protein+'</small><small>Ж '+t.f+' / '+p.fat+'</small><small>У '+t.c+' / '+p.carbs+'</small></div></section><div class="planGroups editorialMeals">'+mealTypes.map(type=>'<section class="planGroup"><div class="sectionTop"><small>'+type[1].toUpperCase()+'</small><button class="editorialAdd" onclick="MDB.choosePlanMeal(\''+type[0]+'\')">+</button></div>'+ (list.filter(m=>mealType(m)===type[0]).map(m=>'<div class="editorialMeal"><img src="'+esc(m.image||images.bowl)+'"><div><strong>'+esc(m.name)+'</strong><p class="pinkText">'+m.kcal+' ккал</p><div class="mealMacros">'+[["Б",m.p],["Ж",m.f],["У",m.c]].map(x=>'<div><small>'+x[0]+'</small><span>'+x[1]+'</span></div>').join("")+'</div><button class="textAction" onclick="MDB.editPlanMeal(\''+esc(m.id)+'\')">Изменить</button> <button class="textAction" onclick="MDB.deletePlanMeal(\''+esc(m.id)+'\')">Удалить</button></div><button class="mealCheck '+(m.eaten?'done':'')+'" onclick="MDB.eat(\''+esc(m.id)+'\')">'+(m.eaten?'✓':'')+'</button></div>').join("")||'<p class="planEmpty">Пока ничего не запланировано</p>')+'</section>').join("")+'</div>';
  }
  function choosePlanMeal(type){
    modal("Добавить в рацион",[{label:"Блюдо",name:"dish",type:"select",options:[["","Ввести вручную"]].concat(state.dishes.map(function(d){return [d.id,d.name];}))}],function(f){var d=state.dishes.find(function(x){return x.id===f.get("dish");});if(d){state.meals.push(Object.assign({},d,{id:"m"+Date.now(),date:planDate,type:type,eaten:false}));save();}else{setTimeout(function(){planMealForm(null,type);},0);}});
  }
  function planMealForm(m,type){
    modal(m?"Редактировать блюдо":"Новое блюдо",[{label:"Название",name:"name",required:true,value:m?m.name:""},{label:"Приём пищи",name:"type",type:"select",options:mealTypes.slice().sort(function(a,b){return Number(b[0]===(m?mealType(m):type))-Number(a[0]===(m?mealType(m):type));})},{label:"Калории",name:"kcal",type:"number",required:true,value:m?m.kcal:""},{label:"Белки",name:"p",type:"number",value:m?m.p:""},{label:"Жиры",name:"f",type:"number",value:m?m.f:""},{label:"Углеводы",name:"c",type:"number",value:m?m.c:""}],function(f){var values={name:f.get("name"),type:f.get("type"),kcal:Math.max(0,+f.get("kcal")||0),p:Math.max(0,+f.get("p")||0),f:Math.max(0,+f.get("f")||0),c:Math.max(0,+f.get("c")||0)};if(m){Object.assign(m,values);}else{state.meals.push(Object.assign(values,{id:"m"+Date.now(),date:planDate,eaten:false,image:images.bowl}));}save();});
    document.querySelectorAll("#mdbForm input[type=number]").forEach(function(el){el.min="0";el.step="any";});
  }
  function editPlanMeal(id){var m=state.meals.find(function(x){return x.id===id;});if(m)planMealForm(m,mealType(m));}
  function deletePlanMeal(id){if(confirm("Удалить блюдо из плана?")){state.meals=state.meals.filter(function(m){return m.id!==id;});save();render();}}

  function kbu(){
    var t=totals(),p=state.profile,remaining=[p.calories-t.k,p.protein-t.p,p.fat-t.f,p.carbs-t.c];
    return '<section class="panel pinkBalance"><h3>Калории за день</h3><div class="balanceSplit"><div><small>Съедено</small><p class="balanceNumber">'+t.k+' <small>ккал</small></p></div><div><small>Осталось</small><p>'+Math.max(0,remaining[0])+' ккал</p></div></div><div class="pinkTrack"><i style="width:'+pct(t.k,p.calories)+'%"></i></div><div class="pinkMacros">'+[["Белки",t.p,p.protein],["Жиры",t.f,p.fat],["Углеводы",t.c,p.carbs]].map(x=>'<div><small>'+x[0]+'</small><p>'+x[1]+' / '+x[2]+' г</p><div class="pinkTrack thin"><i style="width:'+pct(x[1],x[2])+'%"></i></div></div>').join("")+'</div></section><section class="panel remainingPink"><h3>Остаток на сегодня</h3><div class="fourStats">'+["Ккал","Белки","Жиры","Углеводы"].map((n,i)=>'<div><small>'+n+'</small><strong>'+Math.max(0,remaining[i])+'</strong></div>').join("")+'</div></section><h3>Подходящие блюда</h3><section class="panel suggestionPanel">'+(state.dishes.filter(d=>[d.kcal,d.p,d.f,d.c].every((v,i)=>v<=remaining[i])).map(d=>'<div class="suggestion"><img src="'+esc(d.image)+'"><div><strong>'+esc(d.name)+'</strong><span>'+d.kcal+' ккал · Б '+d.p+' · Ж '+d.f+' · У '+d.c+'</span></div><button class="primaryBtn" onclick="MDB.addDish(\''+d.id+'\')">+</button></div>').join("")||'<p>Нет блюд, подходящих под оставшиеся КБЖУ.</p>')+'</section>';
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
    return '<div class="sectionTop"><h3>Мои '+(dish?'блюда':'продукты')+' <small>'+list.length+'</small></h3></div><form class="librarySearch" onsubmit="event.preventDefault();MDB.filterLibrary(\''+kind+'\',\'search\',this.elements.q.value)"><input name="q" placeholder="Поиск" value="'+esc(librarySearch[kind])+'"><button>Найти</button></form><div class="filterPills">'+tags.map(t=>'<button data-tag="'+esc(t)+'" class="'+(libraryTag[kind]===t?'selected':'')+'" onclick="MDB.filterLibrary(\''+kind+'\',\'tag\',this.dataset.tag)">'+esc(t)+'</button>').join("")+'</div><div class="'+(dish?'recipeGrid':'panel productList')+'">'+filtered.map(x=>dish?'<article class="recipeCard"><img src="'+esc(x.image)+'" onclick="MDB.dishDetail(\''+esc(x.id)+'\')"><div><div class="balanceSplit"><small class="pinkText">'+esc(x.tag)+'</small><button class="textAction" onclick="MDB.libraryForm(\'dish\',\''+esc(x.id)+'\')">⋯</button></div><h4 onclick="MDB.dishDetail(\''+esc(x.id)+'\')">'+esc(x.name)+'</h4><p>'+x.kcal+' ккал'+(x.minutes?' · '+x.minutes+' мин':'')+'</p><small>Б '+x.p+' · Ж '+x.f+' · У '+x.c+'</small></div></article>':'<div class="fridgeRow"><img src="'+esc(x.image)+'"><div><strong onclick="MDB.libraryForm(\'product\',\''+esc(x.id)+'\')">'+esc(x.name)+'</strong><span>'+x.kcal+' ккал · Б '+x.p+' · Ж '+x.f+' · У '+x.c+'</span><span>'+esc(x.store||"")+' '+(x.price?x.price+' ₽':'')+'</span></div><button class="mealCheck '+(state.fridge.some(a=>a.id===x.id)?'done':'')+'" onclick="MDB.ration(\''+esc(x.id)+'\')">'+(state.fridge.some(a=>a.id===x.id)?'✓':'+')+'</button></div>').join("")+'</div><button class="primaryWide" onclick="MDB.libraryForm(\''+kind+'\')">+ '+(dish?'Создать блюдо':'Добавить продукт')+'</button>';
  }
  function dishDetail(id){var x=state.dishes.find(a=>a.id===id);if(!x)return;document.getElementById("app").innerHTML=shell('<button class="textAction" onclick="MDB.setSub(\'nutrition\',\'dishes\')">← Блюда</button><section class="panel recipeDetail"><img src="'+esc(x.image)+'"><small class="pinkText">'+esc(x.tag)+'</small><h2>'+esc(x.name)+'</h2><p>'+esc(x.minutes||"")+' мин</p><div class="fourStats">'+[["Ккал",x.kcal],["Белки",x.p],["Жиры",x.f],["Углеводы",x.c]].map(a=>'<div><small>'+a[0]+'</small><strong>'+a[1]+'</strong></div>').join("")+'</div><h3>Ингредиенты</h3><p>'+esc(x.ingredients||"Не указаны")+'</p><h3>Приготовление</h3><p>'+esc(x.recipe||"Не указано")+'</p><button class="primaryWide" onclick="MDB.addDish(\''+esc(id)+'\')">Добавить в план</button><button class="wideAction" onclick="MDB.libraryForm(\'dish\',\''+esc(id)+'\')">Редактировать</button></section>');}
  function fridge(shopping){
    var list=state.fridge.map(r=>({r:r,p:state.products.find(x=>x.id===r.id)})).filter(x=>x.p),have=list.filter(x=>x.r.have),buy=list.filter(x=>!x.r.have),cost=a=>a.reduce((s,x)=>s+(+x.p.price||0),0);
    return '<h3>'+(shopping?'Список покупок':'Мой холодильник')+'</h3>'+(shopping?'<section class="panel pinkBalance"><small>Осталось купить</small><p class="balanceNumber">'+cost(buy)+' ₽</p><div class="pinkTrack"><i style="width:'+pct(have.length,list.length)+'%"></i></div><small>В наличии '+have.length+' из '+list.length+' · Всего '+cost(list)+' ₽</small></section>':'<div class="stockStats"><div class="panel"><small>В наличии</small><h2>'+have.length+'</h2></div><div class="panel remainingPink"><small>Нужно купить</small><h2>'+buy.length+'</h2></div></div>')+ (shopping?[["Нужно купить",buy],["В наличии",have]]:[["В наличии",have],["Закончилось",buy]]).map(g=>'<h3>'+g[0]+'</h3><section class="panel">'+(g[1].map(x=>'<div class="fridgeRow"><img src="'+esc(x.p.image)+'"><div><strong>'+esc(x.p.name)+'</strong><span>'+esc(x.p.store||x.p.tag||"")+'</span></div>'+(shopping?'<span>'+(x.p.price?x.p.price+' ₽':'')+'</span><button class="mealCheck '+(x.r.have?'done':'')+'" onclick="MDB.toggleFridge(\''+esc(x.p.id)+'\')">'+(x.r.have?'✓':'')+'</button>':'<button aria-label="Наличие" class="stockSwitch '+(x.r.have?'on':'')+'" onclick="MDB.toggleFridge(\''+esc(x.p.id)+'\')"><i></i></button>')+'</div>').join("")||'<p class="planEmpty">Нет продуктов</p>')+'</section>').join("")+'<button class="primaryWide" onclick="MDB.setSub(\'nutrition\',\''+(shopping?'products':'shopping')+'\')">'+(shopping?'+ Добавить из продуктов':'Список покупок · '+buy.length)+'</button>';
  }
  function training() {
    var tab=sub.training, tabs=[["plan","План"],["exercises","Упражнения"],["workouts","Мои тренировки"],["progress","Силовой прогресс"]];
    var nav=tabs.map(function(x){return '<button class="'+(tab===x[0]?"selected":"")+'" onclick="MDB.setSub(\'training\',\''+x[0]+'\')">'+x[1]+'</button>';}).join("");
    var body=tab==="plan"?trainPlan():tab==="exercises"?exerciseLibrary():tab==="workouts"?workoutLibrary():trainProgress();
    return shell(title("Тренировки","Сила растёт там, где появляется система.")+'<div class="segmented">'+nav+'</div>'+body);
  }

  var trainDate=iso(), exerciseQuery="", muscleFilter="Все", selectedExercise="", activeWorkout=null;
  function trainWeek(d){trainDate=d;render();}
  function trainPlan(){
    var monday=shiftDate(trainDate,-((new Date(trainDate+"T12:00:00").getDay()+6)%7)),dates=Array.from({length:7},(_,i)=>shiftDate(monday,i)),planned=state.workoutPlan.filter(x=>dates.includes(x.date)),done=planned.filter(x=>x.done).length;
    return '<div class="editorialCalendar"><small>Текущая неделя</small><div class="balanceSplit"><button class="textAction" onclick="MDB.trainWeek(\''+shiftDate(monday,-7)+'\')">‹</button><h2>'+new Date(monday+"T12:00:00").toLocaleDateString("ru-RU",{day:"numeric",month:"short"})+' — '+new Date(dates[6]+"T12:00:00").toLocaleDateString("ru-RU",{day:"numeric",month:"long"})+'</h2><button class="textAction" onclick="MDB.trainWeek(\''+shiftDate(monday,7)+'\')">›</button><input type="date" value="'+trainDate+'" onchange="MDB.trainWeek(this.value)"></div><div class="planDays">'+dates.map(d=>'<button class="planDay '+(d===trainDate?'chosen':'')+'" onclick="MDB.trainWeek(\''+d+'\')"><span>'+new Date(d+"T12:00:00").toLocaleDateString("ru-RU",{weekday:"short"})+'</span><b>'+Number(d.slice(-2))+'</b><small class="pinkText">'+(planned.some(x=>x.date===d)?'●':' ')+'</small></button>').join("")+'</div></div><div class="trainLayout"><section class="panel weekStats"><h3>Тренировки за неделю</h3><h2>'+done+' / '+planned.length+'</h2><div class="pinkTrack"><i style="width:'+pct(done,planned.length)+'%"></i></div></section><section><h3>План на неделю</h3><div class="panel">'+dates.map(d=>'<div class="trainingDayGroup"><div class="sectionTop"><div><strong>'+new Date(d+"T12:00:00").toLocaleDateString("ru-RU",{weekday:"long"})+'</strong><small class="trainingDateLabel">'+new Date(d+"T12:00:00").toLocaleDateString("ru-RU",{day:"numeric",month:"long"})+'</small></div><button class="textAction" onclick="MDB.planWorkout(\''+d+'\')">+ Добавить</button></div>'+(planned.filter(x=>x.date===d).map(x=>{var w=state.workouts.find(z=>z.id===x.workoutId);return '<div class="planMeal"><span class="gymTile">'+navIcon("gym")+'</span><div onclick="MDB.workoutDetail(\''+esc(x.workoutId)+'\')"><strong>'+esc(w?w.name:"Тренировка")+'</strong><span>'+(w?w.exerciseIds.length:0)+' упражнений · '+(w?w.minutes:0)+' мин</span></div><button class="mealCheck '+(x.done?'done':'')+'" onclick="MDB.doneWorkout(\''+esc(x.id)+'\')">'+(x.done?'✓':'')+'</button></div>';}).join("")||'<p class="planEmpty">Нет тренировок</p>')+'</div>').join("")+'</div></section></div>';
  }
  function exerciseFilter(key,v){if(key==="query")exerciseQuery=v;else muscleFilter=v;render();}
  function exerciseLibrary(){var list=state.exercises.filter(x=>x.name.toLowerCase().includes(exerciseQuery.toLowerCase())&&(muscleFilter==="Все"||x.muscle.includes(muscleFilter)));return '<h3>Мои упражнения <small>'+state.exercises.length+'</small></h3><form class="librarySearch" onsubmit="event.preventDefault();MDB.exerciseFilter(\'query\',this.elements.q.value)"><input name="q" placeholder="Поиск" value="'+esc(exerciseQuery)+'"><button>Найти</button></form><div class="filterPills">'+["Все","Ягодицы","Ноги","Спина","Плечи","Руки"].map(x=>'<button class="'+(muscleFilter===x?'selected':'')+'" onclick="MDB.exerciseFilter(\'muscle\',\''+x+'\')">'+x+'</button>').join("")+'</div><section class="panel">'+list.map(x=>'<div class="exerciseLine" onclick="MDB.exerciseDetail(\''+esc(x.id)+'\')">'+exercisePhoto(x)+'<div><strong>'+esc(x.name)+'</strong><p>'+esc(x.muscle)+' · '+esc(x.equipment)+'</p><small class="pinkText">'+x.sets+' × '+x.reps+'</small></div><span>›</span></div>').join("")+'</section><button class="primaryWide" onclick="MDB.exerciseForm()">+ Создать упражнение</button>';}
  function exercisePhoto(x){return x.image?'<img class="exercisePhoto" src="'+esc(x.image)+'">':'<span class="gymTile exercisePhoto">'+navIcon("gym")+'</span>';}
  function exerciseForm(id){var x=state.exercises.find(a=>a.id===id)||{};modal(id?"Редактировать упражнение":"Новое упражнение",[["Название","name"],["Группа мышц","muscle"],["Оборудование","equipment"],["Фото (URL)","image"],["Подходы","sets"],["Повторения","reps"]].map(a=>({label:a[0],name:a[1],value:x[a[1]],required:a[1]==="name",type:["sets","reps"].includes(a[1])?"number":"text"})),f=>{var obj={name:f.get("name"),muscle:f.get("muscle"),equipment:f.get("equipment"),image:f.get("image"),sets:Math.max(1,+f.get("sets")||3),reps:Math.max(1,+f.get("reps")||10)};if(id)Object.assign(x,obj);else state.exercises.push(Object.assign(obj,{id:"e"+Date.now()}));save();});}
  function exerciseDetail(id){var x=state.exercises.find(a=>a.id===id);if(!x)return;document.getElementById("app").innerHTML=shell('<button class="textAction" onclick="MDB.setSub(\'training\',\'exercises\')">← Упражнения</button><section class="panel recipeDetail">'+exercisePhoto(x)+'<small class="pinkText">'+esc(x.muscle)+'</small><h2>'+esc(x.name)+'</h2><p>'+esc(x.equipment)+'</p><div class="stockStats"><div class="panel">Подходы<h2>'+x.sets+'</h2></div><div class="panel">Повторения<h2>'+x.reps+'</h2></div></div><button class="wideAction" onclick="MDB.exerciseForm(\''+esc(id)+'\')">Изменить</button></section>');}
  function workoutLibrary(){return '<h3>Мои программы <small>'+state.workouts.length+'</small></h3><section class="panel">'+state.workouts.map(w=>'<div class="programLine"><div class="exerciseLine" onclick="MDB.workoutDetail(\''+esc(w.id)+'\')"><span class="gymTile">'+navIcon("gym")+'</span><div><small class="pinkText">'+esc(w.group||"")+'</small><strong>'+esc(w.name)+'</strong><p>'+w.exerciseIds.length+' упражнений · '+w.exerciseIds.reduce((s,id)=>s+(state.exercises.find(x=>x.id===id)?.sets||0),0)+' подходов</p><small>Последняя тренировка: '+esc(w.lastDate||"—")+'</small></div><span>›</span></div><div class="programActions"><button class="outlineBtn" onclick="MDB.scheduleProgram(\''+esc(w.id)+'\')">В план</button><button class="outlineBtn pinkSoft" onclick="MDB.startWorkout(\''+esc(w.id)+'\')">Начать</button></div></div>').join("")+'</section><button class="primaryWide" onclick="MDB.workoutForm()">+ Создать тренировку</button>';}
  function scheduleProgram(id){modal("В план",[{label:"Дата",name:"date",type:"date",value:iso(),required:true}],f=>{state.workoutPlan.push({id:"wp"+Date.now(),date:f.get("date"),workoutId:id,done:false});save();});}
  function workoutForm(id){var w=state.workouts.find(x=>x.id===id)||{exerciseIds:[]};modal(id?"Изменить программу":"Создать тренировку",[{label:"Название",name:"name",value:w.name,required:true},{label:"Группа",name:"group",value:w.group},{label:"Длительность, мин",name:"minutes",type:"number",value:w.minutes}].concat(Array.from({length:Math.max(state.exercises.length,w.exerciseIds.length)},(_,i)=>({label:"Упражнение "+(i+1),name:"e"+i,type:"select",options:[["","Не выбрано"]].concat(state.exercises.map(x=>[x.id,x.name])),value:w.exerciseIds[i]||""}))),f=>{var obj={name:f.get("name"),group:f.get("group"),minutes:+f.get("minutes")||30,exerciseIds:Array.from({length:Math.max(state.exercises.length,w.exerciseIds.length)},(_,i)=>f.get("e"+i)).filter(Boolean)};if(id)Object.assign(w,obj);else state.workouts.push(Object.assign(obj,{id:"w"+Date.now()}));save();});}
  function lastLog(id){return state.logs.filter(x=>x.exerciseId===id).sort((a,b)=>a.date.localeCompare(b.date)).at(-1);}
  function workoutDetail(id){var w=state.workouts.find(x=>x.id===id);if(!w)return;document.getElementById("app").innerHTML=shell('<button class="textAction" onclick="MDB.setSub(\'training\',\'workouts\')">← Мои тренировки</button><div class="programDetail"><section class="panel"><small>'+esc(w.group||"")+'</small><h2>'+esc(w.name)+'</h2><p>'+w.exerciseIds.length+' упражнений · '+w.minutes+' мин</p><div class="lastTraining"><small>Последняя тренировка</small><span class="pinkText">'+esc(w.lastDate||"—")+'</span></div><div class="programActions"><button class="primaryWide" onclick="MDB.startWorkout(\''+esc(id)+'\')">Начать тренировку</button><button class="outlineBtn" onclick="MDB.scheduleProgram(\''+esc(id)+'\')">＋</button></div></section><section class="panel"><div class="sectionTop"><h3>Упражнения</h3><button class="textAction" onclick="MDB.workoutForm(\''+esc(id)+'\')">Изменить</button></div>'+w.exerciseIds.map(eid=>{var x=state.exercises.find(z=>z.id===eid),l=lastLog(eid);return x?'<div class="exerciseLine">'+exercisePhoto(x)+'<div><strong>'+esc(x.name)+'</strong><p class="pinkText">'+(l?l.weight+' кг':'—')+' <small>последний вес</small></p><small class="setPill">'+x.sets+' × '+x.reps+'</small></div></div>':"";}).join("")+'</section></div>');}
  function startWorkout(id){var w=state.workouts.find(x=>x.id===id);if(!w||!w.exerciseIds.length)return;activeWorkout={id:id,rows:w.exerciseIds.map(eid=>{var e=state.exercises.find(x=>x.id===eid),l=lastLog(eid);return e?{id:eid,open:false,sets:Array.from({length:e.sets},()=>({weight:l?l.weight:0,reps:e.reps,done:false}))}:null;}).filter(Boolean)};if(activeWorkout.rows.length)activeWorkout.rows[0].open=true;workoutRun();}
  function workoutRun(){var a=activeWorkout;if(!a)return;var w=state.workouts.find(x=>x.id===a.id),all=a.rows.flatMap(x=>x.sets),done=all.filter(x=>x.done).length;document.getElementById("app").innerHTML=shell('<h2>'+esc(w.name)+'</h2><section class="panel pinkBalance"><h3>Тренировка</h3><p>'+a.rows.filter(x=>x.sets.every(s=>s.done)).length+' / '+a.rows.length+' упражнений · '+done+' / '+all.length+' подходов</p><div class="pinkTrack"><i style="width:'+pct(done,all.length)+'%"></i></div></section>'+a.rows.map((x,i)=>{var e=state.exercises.find(z=>z.id===x.id);return '<section class="panel runCard"><div class="exerciseLine" onclick="MDB.runToggle('+i+')"><span class="gymTile">'+(x.sets.every(s=>s.done)?'✓':i+1)+'</span><div><strong>'+esc(e.name)+'</strong><p>'+x.sets.filter(s=>s.done).length+' / '+x.sets.length+' подходов · '+e.reps+' повторов</p></div><span>'+(x.open?'⌃':'⌄')+'</span></div>'+(x.open?'<small>Предыдущий вес: '+(lastLog(x.id)?.weight??"—")+'</small><div class="setGrid"><small>Подход</small><small>Вес, кг</small><small>Повторы</small><small>Готово</small>'+x.sets.map((s,j)=>'<span>'+(j+1)+'</span><input type="number" min="0" step="0.1" value="'+s.weight+'" onchange="MDB.runValue('+i+','+j+',\'weight\',this.value)"><input type="number" min="1" value="'+s.reps+'" onchange="MDB.runValue('+i+','+j+',\'reps\',this.value)"><button class="mealCheck '+(s.done?'done':'')+'" onclick="MDB.runCheck('+i+','+j+')">'+(s.done?'✓':'')+'</button>').join("")+'</div><button class="textAction" onclick="MDB.runAdd('+i+')">+ Добавить подход</button>':'')+'</section>';}).join("")+'<button class="primaryWide" onclick="MDB.finishWorkout()">Завершить тренировку</button>');}
  function runToggle(i){activeWorkout.rows[i].open=!activeWorkout.rows[i].open;workoutRun();}
  function runValue(i,j,k,v){activeWorkout.rows[i].sets[j][k]=Math.max(k==="reps"?1:0,+v||0);}
  function runCheck(i,j){var s=activeWorkout.rows[i].sets[j];s.done=!s.done;workoutRun();}
  function runAdd(i){var a=activeWorkout.rows[i].sets;a.push({...a.at(-1),done:false});workoutRun();}
  function finishWorkout(){var a=activeWorkout;if(!a)return;var rows=a.rows.filter(x=>x.sets.some(s=>s.done));if(!rows.length)return;var w=state.workouts.find(x=>x.id===a.id);rows.forEach((x,i)=>{var sets=x.sets.filter(s=>s.done),weight=Math.max(...sets.map(s=>s.weight));state.logs.push({id:"l"+Date.now()+"-"+i,exerciseId:x.id,date:iso(),weight:weight,reps:sets.find(s=>s.weight===weight).reps,sets:sets});});w.lastDate=iso();var p=state.workoutPlan.find(x=>x.workoutId===a.id&&x.date===iso()&&!x.done);if(p)p.done=true;save();activeWorkout=null;document.getElementById("app").innerHTML=shell('<section class="panel pinkBalance"><h2>✓ Тренировка завершена</h2><p>'+rows.length+' упражнений · '+rows.reduce((n,x)=>n+x.sets.filter(s=>s.done).length,0)+' подходов</p>'+rows.map(x=>'<p>'+esc(state.exercises.find(e=>e.id===x.id).name)+' · '+lastLog(x.id).weight+' кг</p>').join("")+'<p>Результаты сохранены в силовом прогрессе.</p><button class="primaryWide" onclick="MDB.setSub(\'training\',\'progress\')">Силовой прогресс</button></section>');}
  function chooseExercise(id){selectedExercise=id;render();}
  function trainProgress(){var id=selectedExercise||state.exercises[0]?.id,logs=state.logs.filter(x=>x.exerciseId===id).sort((a,b)=>a.date.localeCompare(b.date)),last=logs.at(-1),min=Math.min(...logs.map(x=>x.weight)),max=Math.max(...logs.map(x=>x.weight));return '<select class="exerciseSelect" onchange="MDB.chooseExercise(this.value)">'+state.exercises.map(x=>'<option value="'+esc(x.id)+'" '+(id===x.id?'selected':'')+'>'+esc(x.name)+'</option>').join("")+'</select><section class="panel pinkBalance"><small>Текущий рабочий вес</small><h2>'+(last?last.weight+' кг':'—')+'</h2>'+(logs.length?'<svg viewBox="0 0 320 120" class="realChart"><polyline fill="none" stroke="#C77898" stroke-width="3" points="'+logs.map((x,i)=>(10+i*300/Math.max(1,logs.length-1))+','+(110-(x.weight-min)*100/Math.max(1,max-min))).join(" ")+'"/></svg><div class="balanceSplit"><small>Начальный: '+logs[0].weight+' кг</small><small>Рекорд: '+max+' кг</small></div>':'<p>Пока нет результатов</p>')+'</section><h3>История</h3><section class="panel">'+logs.slice().reverse().map(x=>'<div class="logRow"><div><strong>'+esc(x.date)+'</strong><span>'+(Array.isArray(x.sets)?x.sets.length+' × ':'')+x.reps+' повторов</span></div><b>'+x.weight+' кг</b></div>').join("")+'</section><button class="primaryWide" onclick="MDB.quickAdd(\'log\')">+ Записать результат</button>';}
  function progress() {
    var w=state.weights, m=state.measures, current=w[w.length-1].value, start=w[0].value;
    return shell(title("Мой прогресс","Смотри на изменения не только в зеркале.")+'<div class="progressTabs"><button class="active">Неделя</button><button>Месяц</button><button>Год</button></div><section class="progressHero"><div><div class="progressBig">'+current+' <small>кг</small></div><p>Изменение с первой записи <b>'+(current-start).toFixed(1)+' кг</b></p></div><div class="miniGoal"><span>Цель</span><strong>'+state.profile.target+' кг</strong><i><b style="width:'+pct(state.profile.target,current-start+current)+'%"></b></i></div></section><div class="bodyStats"><div><span>Талия</span><strong>'+m[m.length-1].waist+' см</strong><small>−3 см</small></div><div><span>Бёдра</span><strong>'+m[m.length-1].hips+' см</strong><small>−2 см</small></div><div><span>Грудь</span><strong>'+m[m.length-1].chest+' см</strong><small>−2 см</small></div></div><section class="panel chartPanel"><div class="sectionTop"><div><h3>Динамика веса</h3></div><button class="primaryBtn" onclick="MDB.quickAdd(\'weight\')">＋ запись</button></div><svg class="bigChart" viewBox="0 0 900 260" preserveAspectRatio="none"><path d="M10 210 C130 200, 150 155, 250 165 S380 190, 480 130 S610 125, 700 75 S810 70, 890 35"></path></svg>'+w.slice().reverse().map(function(x){return '<div class="logRow"><div><strong>'+x.date+'</strong></div><b>'+x.value+' кг</b></div>';}).join("")+'</section><section class="panel"><div class="sectionTop"><div><h3>Объёмы</h3></div><button class="primaryBtn" onclick="MDB.quickAdd(\'measure\')">＋ запись</button></div>'+m.slice().reverse().map(function(x){return '<div class="logRow"><div><strong>'+x.date+'</strong></div><span>Талия '+x.waist+' · Бёдра '+x.hips+' · Грудь '+x.chest+' см</span></div>';}).join("")+'</section>');
  }

  function settings() {
    var p=state.profile;
    return shell(title("Профиль","Настрой пространство под себя.")+'<div class="settingsGrid"><section class="panel profileCard"><div class="avatarLarge">'+esc(p.name.charAt(0))+'</div><h2>'+esc(p.name)+'</h2><p>'+esc(p.goal)+'</p><form onsubmit="MDB.saveProfile(event)"><label>Имя<input name="name" value="'+esc(p.name)+'"></label><label>Целевой вес<input name="target" type="number" value="'+p.target+'"></label><label>Цель<input name="goal" value="'+esc(p.goal)+'"></label><button class="primaryWide">Сохранить изменения</button></form></section><section class="panel"><div class="sectionTop"><div><h3>Мои цели</h3></div></div><form class="targetForm" onsubmit="MDB.saveTargets(event)"><label>Калории<input name="cal" type="number" value="'+p.calories+'"></label><label>Белки<input name="pro" type="number" value="'+p.protein+'"></label><label>Жиры<input name="fat" type="number" value="'+p.fat+'"></label><label>Углеводы<input name="carb" type="number" value="'+p.carbs+'"></label><button class="primaryWide">Обновить цели</button></form></section><section class="panel"><div class="sectionTop"><div><h3>Разделы</h3></div></div>'+["nutrition","training","progress"].map(function(k){return '<div class="settingRow"><span>'+({nutrition:"Питание",training:"Тренировки",progress:"Прогресс"}[k])+'</span><button class="switch '+(state.settings[k]?"on":"")+'" onclick="MDB.toggleSection(\''+k+'\')"><i></i></button></div>';}).join("")+'</section><section class="panel moodPanel"><h3>Это приложение — про твою жизнь.</h3><p>Планы, питание, тренировки и прогресс собраны в одном спокойном пространстве.</p><div class="moodOrb">✦</div></section></div>');
  }

  function modal(titleText, fields, onSave) {
    var form='<form id="mdbForm">'+fields.map(function(f){return '<label>'+f.label+(f.type==="select"?'<select name="'+f.name+'">'+f.options.map(function(o){return '<option value="'+esc(o[0])+'" '+(String(f.value)===String(o[0])?'selected':'')+'>'+esc(o[1])+'</option>';}).join("")+'</select>':'<input name="'+f.name+'" type="'+(f.type||"text")+'" value="'+esc(f.value??"")+'" '+(f.required?"required":"")+'>')+'</label>';}).join("")+'<button class="primaryWide">Сохранить</button></form>';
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
  function render(){var root=document.getElementById("app");if(!root)return;root.innerHTML=page==="home"?home():page==="nutrition"?nutrition():page==="training"?training():page==="progress"?progress():settings();}
  window.MDB={trainWeek,exerciseFilter,exerciseForm,exerciseDetail,workoutForm,workoutDetail,scheduleProgram,startWorkout,runToggle,runValue,runCheck,runAdd,finishWorkout,chooseExercise,libraryForm:libraryForm,filterLibrary:filterLibrary,ration:ration,dishDetail:dishDetail,selectPlanDate:selectPlanDate,choosePlanMeal:choosePlanMeal,editPlanMeal:editPlanMeal,deletePlanMeal:deletePlanMeal,go:go,setSub:setSub,eat:eat,doneWorkout:doneWorkout,toggleFridge:toggleFridge,addDish:addDish,addMealPrompt:addMealPrompt,quickAdd:quickAdd,planWorkout:planWorkout,saveProfile:saveProfile,saveTargets:saveTargets,toggleSection:toggleSection,closeModal:closeModal};
  render();
})();