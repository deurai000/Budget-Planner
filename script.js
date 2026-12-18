// ════════════════════════════════════════════
//  LANGUAGE SYSTEM  (Priority 1)
// ════════════════════════════════════════════
const LANG = {
    en: {
        home:"Home",about:"About",contact:"Contact",font:"Font",logout:"⏻ Logout",welcome:"Welcome",
        signIn:"Sign in to your account",login:"Login",register:"Register",
        username:"Username",password:"Password",confirmPassword:"Confirm Password",
        enterUsername:"Enter your username",enterPassword:"Enter your password",
        chooseUsername:"Choose a username",choosePassword:"Choose a password",
        repeatPassword:"Repeat your password",createAccount:"Create Account",
        aboutDev:"About the Developer",
        errBothEmpty:"Please enter your username and password.",
        errNoUser:"Please enter your username.",errNoPass:"Please enter your password.",
        errUserNotFound:"Username not found.",errWrongPass:"Incorrect password.",
        errFillAll:"Please fill in all fields.",
        errUserFormat:"Username must be at least 3 characters and contain letters and numbers only (no spaces or symbols).",
        errPassFormat:"Password must be at least 6 characters and contain at least one letter, one number, and one special character (e.g. @, #, !).",
        errPassMatch:"Passwords do not match.",errUserTaken:"Username already taken.",
        errLocked:"Too many attempts. Try again in",errLockedSec:"seconds.",
        income:"Income",expenses:"Expenses",bills:"Bills",savings:"Savings",debt:"Debt",
        amountLeft:"Amount Left",availableToSpend:"Available to spend",overBudget:"Over budget",
        monthlyBreakdown:"Monthly Breakdown",spendingDistribution:"Spending Distribution",
        monthlyComparison:"vs Last Month",thisMonth:"This Month",lastMonth:"Last Month",
        noData:"No data",
        addEntry:"Add Entry",itemName:"Item Name",amount:"Amount",
        category:"Category",date:"Date",addItem:"+ Add Item",egSalary:"e.g. Salary, Rent…",
        recurring:"Recurring",
        filterByMonth:"Filter by month:",apply:"Apply",clear:"Clear",showing:"Showing",
        name:"Name",actions:"Actions",
        noIncome:"No income entries yet",noExpenses:"No expense entries yet",
        noBills:"No bills yet",noSavings:"No savings entries yet",noDebt:"No debt entries yet",
        editEntry:"Edit Entry",saveChanges:"Save Changes",cancel:"Cancel",
        deleteEntry:"Delete Entry?",cannotUndo:"This cannot be undone.",yesDelete:"Yes, Delete",
        errEnterName:"Please enter a name.",errValidAmount:"Please enter a valid amount greater than 0.",
        errDuplicate:"already exists in",errThisMonth:"this month.",
        errNameEmpty:"Name cannot be empty.",errValidAmount2:"Enter a valid amount greater than 0.",
        toastAdded:"Entry added ✓",toastSaved:"Changes saved ✓",toastDeleted:"Entry deleted",
        toastExported:"Data exported ✓",toastImported:"Data imported ✓",
        toastGoalSaved:"Goal saved ✓",toastCurrencySaved:"Currency updated ✓",toastLangSaved:"Language updated ✓",
        searchPlaceholder:"Search entries…",
        exportCSV:"Export CSV",exportJSON:"Export JSON",importData:"Import",settings:"⚙ Settings",
        settingsTitle:"Settings",language:"Language",currency:"Currency",
        theme:"Theme",dark:"Dark",light:"Light",
        budgetGoals:"Monthly Budget Goals (optional)",
        goalIncome:"Income Goal",goalExpenses:"Expenses Goal",goalBills:"Bills Goal",
        goalSavings:"Savings Goal",goalDebt:"Debt Goal",
        savingsGoalsTitle:"Savings Goals",addGoal:"+ Add Goal",
        goalName:"Goal Name",goalTarget:"Target Amount",goalCurrent:"Saved So Far",
        saveSettings:"Save Settings",close:"Close",noGoals:"No savings goals yet.",
        insightsTitle:"Quick Insights",savingsRate:"Savings Rate",
        biggestExpense:"Biggest Expense",daysLeft:"Days Left in Month",avgDaily:"Avg Daily Spend",
        applyRecurring:"Apply Recurring",
        footerText:"BudgetPlanner · Data saved locally in your browser",
        items:"items",item:"item",
    },
    ko: {
        home:"홈",about:"소개",contact:"연락처",font:"폰트",logout:"⏻ 로그아웃",welcome:"환영합니다",
        signIn:"계정에 로그인하세요",login:"로그인",register:"회원가입",
        username:"사용자 이름",password:"비밀번호",confirmPassword:"비밀번호 확인",
        enterUsername:"사용자 이름 입력",enterPassword:"비밀번호 입력",
        chooseUsername:"사용자 이름 선택",choosePassword:"비밀번호 선택",
        repeatPassword:"비밀번호 반복 입력",createAccount:"계정 만들기",
        aboutDev:"개발자 소개",
        errBothEmpty:"사용자 이름과 비밀번호를 입력하세요.",
        errNoUser:"사용자 이름을 입력하세요.",errNoPass:"비밀번호를 입력하세요.",
        errUserNotFound:"사용자 이름을 찾을 수 없습니다.",errWrongPass:"비밀번호가 올바르지 않습니다.",
        errFillAll:"모든 항목을 입력하세요.",
        errUserFormat:"사용자 이름은 3자 이상이며 문자와 숫자만 포함해야 합니다.",
        errPassFormat:"비밀번호는 6자 이상이며 문자, 숫자, 특수문자를 포함해야 합니다 (예: @, #, !).",
        errPassMatch:"비밀번호가 일치하지 않습니다.",errUserTaken:"이미 사용 중인 사용자 이름입니다.",
        errLocked:"시도 횟수 초과. 다시 시도하세요:",errLockedSec:"초 후.",
        income:"수입",expenses:"지출",bills:"청구서",savings:"저축",debt:"부채",
        amountLeft:"남은 금액",availableToSpend:"사용 가능한 금액",overBudget:"예산 초과",
        monthlyBreakdown:"월별 내역",spendingDistribution:"지출 분포",
        monthlyComparison:"지난달 대비",thisMonth:"이번 달",lastMonth:"지난달",
        noData:"데이터 없음",
        addEntry:"항목 추가",itemName:"항목 이름",amount:"금액",
        category:"카테고리",date:"날짜",addItem:"+ 항목 추가",egSalary:"예: 급여, 임대료…",
        recurring:"반복",
        filterByMonth:"월별 필터:",apply:"적용",clear:"지우기",showing:"표시 중",
        name:"이름",actions:"작업",
        noIncome:"아직 수입 항목이 없습니다",noExpenses:"아직 지출 항목이 없습니다",
        noBills:"아직 청구서가 없습니다",noSavings:"아직 저축 항목이 없습니다",noDebt:"아직 부채 항목이 없습니다",
        editEntry:"항목 수정",saveChanges:"변경사항 저장",cancel:"취소",
        deleteEntry:"항목 삭제?",cannotUndo:"이 작업은 취소할 수 없습니다.",yesDelete:"예, 삭제",
        errEnterName:"이름을 입력하세요.",errValidAmount:"0보다 큰 유효한 금액을 입력하세요.",
        errDuplicate:"이미 존재합니다",errThisMonth:"이번 달.",
        errNameEmpty:"이름을 비울 수 없습니다.",errValidAmount2:"0보다 큰 유효한 금액을 입력하세요.",
        toastAdded:"항목이 추가되었습니다 ✓",toastSaved:"변경사항이 저장되었습니다 ✓",
        toastDeleted:"항목이 삭제되었습니다",toastExported:"데이터 내보내기 완료 ✓",
        toastImported:"데이터 가져오기 완료 ✓",toastGoalSaved:"목표가 저장되었습니다 ✓",
        toastCurrencySaved:"통화가 업데이트되었습니다 ✓",toastLangSaved:"언어가 업데이트되었습니다 ✓",
        searchPlaceholder:"항목 검색…",
        exportCSV:"CSV 내보내기",exportJSON:"JSON 내보내기",importData:"가져오기",settings:"⚙ 설정",
        settingsTitle:"설정",language:"언어",currency:"통화",
        theme:"테마",dark:"다크",light:"라이트",
        budgetGoals:"월별 예산 목표 (선택사항)",
        goalIncome:"수입 목표",goalExpenses:"지출 목표",goalBills:"청구서 목표",
        goalSavings:"저축 목표",goalDebt:"부채 목표",
        savingsGoalsTitle:"저축 목표",addGoal:"+ 목표 추가",
        goalName:"목표 이름",goalTarget:"목표 금액",goalCurrent:"현재 저축액",
        saveSettings:"설정 저장",close:"닫기",noGoals:"아직 저축 목표가 없습니다.",
        insightsTitle:"빠른 분석",savingsRate:"저축률",
        biggestExpense:"최대 지출",daysLeft:"이번 달 남은 일수",avgDaily:"일평균 지출",
        applyRecurring:"반복 항목 적용",
        footerText:"예산 플래너 · 데이터는 브라우저에 로컬로 저장됩니다",
        items:"개 항목",item:"개 항목",
    }
};

let currentLang     = localStorage.getItem("bp_lang") || "en";
let currentTheme    = localStorage.getItem("bp_theme") || "dark";
let currentCurrency = localStorage.getItem("bp_currency") || "₩";

function t(key) { return (LANG[currentLang]?.[key]) || LANG.en[key] || key; }

function updateCurrencySymbols() {
    // Fix #1: Update all 6 summary box currency labels dynamically
    ["curIncome","curExpenses","curBills","curSavings","curDebt","curLeft"].forEach(id=>{
        const el=document.getElementById(id); if(el) el.textContent=currentCurrency;
    });
    // Fix #3: Update Amount label in add form
    const lbl=document.getElementById("lblFAmount"); if(lbl) lbl.textContent=t("amount")+" ("+currentCurrency+")";
    const elbl=document.getElementById("lblEAmount"); if(elbl) elbl.textContent=t("amount")+" ("+currentCurrency+")";
}

function applyLanguage() {
    const s = (id, txt) => { const el=document.getElementById(id); if(el) el.textContent=txt; };
    const p = (id, txt) => { const el=document.getElementById(id); if(el) el.placeholder=txt; };
    // Nav
    s("navHome",t("home")); s("navAbout",t("about")); s("navContact",t("contact")); s("navFont",t("font")); s("btnLogout",t("logout"));
    // Login
    s("authSub",t("signIn")); s("tabLogin",t("login")); s("tabRegister",t("register"));
    s("lblLoginUser",t("username")); s("lblLoginPass",t("password"));
    p("loginUser",t("enterUsername")); p("loginPass",t("enterPassword")); s("btnLogin",t("login"));
    s("lblRegUser",t("username")); s("lblRegPass",t("password")); s("lblRegPass2",t("confirmPassword"));
    p("regUser",t("chooseUsername")); p("regPass",t("choosePassword")); p("regPass2",t("repeatPassword"));
    s("btnRegister",t("createAccount")); s("authLinkAbout",t("aboutDev")); s("authLinkContact",t("contact"));
    // Dashboard boxes
    s("lblIncome",t("income")); s("lblExpenses",t("expenses")); s("lblBills",t("bills"));
    s("lblSavings",t("savings")); s("lblDebt",t("debt")); s("lblLeft",t("amountLeft"));
    // Charts
    s("chartTitle1",t("monthlyBreakdown")); s("chartTitle2",t("spendingDistribution")); s("chartTitle3",t("monthlyComparison"));
    s("insightsTitle",t("insightsTitle"));
    // Form
    s("formTitle",t("addEntry")); s("lblFName",t("itemName")); s("lblFAmount",t("amount")+" ("+currentCurrency+")");
    s("lblFCategory",t("category")); s("lblFDate",t("date")); s("btnAddItem",t("addItem"));
    s("lblFRecurring",t("recurring")); p("fName",t("egSalary"));
    // Category options
    ["fCategory","eCategory"].forEach(id => {
        const sel=document.getElementById(id); if(!sel) return;
        const cur=sel.value;
        sel.innerHTML=["Income","Expenses","Bills","Savings","Debt"].map((v,i)=>`<option value="${v}">${t(["income","expenses","bills","savings","debt"][i])}</option>`).join("");
        sel.value=cur;
    });
    // Filter
    s("lblFilter",t("filterByMonth")); s("btnFilter",t("apply")); s("btnClearFilter",t("clear"));
    // Table headers
    document.querySelectorAll(".th-name").forEach(el=>el.textContent=t("name"));
    document.querySelectorAll(".th-amount").forEach(el=>el.textContent=t("amount"));
    document.querySelectorAll(".th-date").forEach(el=>el.textContent=t("date"));
    document.querySelectorAll(".th-actions").forEach(el=>el.textContent=t("actions"));
    // Empty states
    s("incomeEmpty",t("noIncome")); s("expensesEmpty",t("noExpenses")); s("billsEmpty",t("noBills"));
    s("savingsEmpty",t("noSavings")); s("debtEmpty",t("noDebt"));
    // Table headings
    s("thIncome",t("income")); s("thExpenses",t("expenses")); s("thBills",t("bills"));
    s("thSavings",t("savings")); s("thDebt",t("debt"));
    // Edit modal
    s("editModalTitle",t("editEntry")); s("lblEName",t("itemName")); s("lblEAmount",t("amount")+" ("+currentCurrency+")");
    s("lblECategory",t("category")); s("lblEDate",t("date"));
    s("btnSaveEdit",t("saveChanges")); s("btnCancelEdit",t("cancel"));
    // Delete modal
    s("delModalTitle",t("deleteEntry")); s("delModalDesc",t("cannotUndo"));
    s("btnConfirmDel",t("yesDelete")); s("btnCancelDel",t("cancel"));
    // Toolbar
    s("btnExportCSV",t("exportCSV")); s("btnExportJSON",t("exportJSON"));
    s("btnImport",t("importData")); s("btnSettings",t("settings")); s("btnApplyRecurring",t("applyRecurring"));
    p("searchInput",t("searchPlaceholder"));
    // Settings
    s("settingsTitle",t("settingsTitle")); s("lblSettingsLang",t("language"));
    s("lblSettingsCurrency",t("currency")); s("lblSettingsTheme",t("theme"));
    s("lblDark",t("dark")); s("lblLight",t("light")); s("lblBudgetGoals",t("budgetGoals"));
    s("lblGoalIncome",t("goalIncome")); s("lblGoalExpenses",t("goalExpenses"));
    s("lblGoalBills",t("goalBills")); s("lblGoalSavings",t("goalSavings")); s("lblGoalDebt",t("goalDebt"));
    s("lblSavingsGoalsTitle",t("savingsGoalsTitle")); s("btnAddSavingsGoal",t("addGoal"));
    s("btnSaveSettings",t("saveSettings")); s("btnCloseSettings",t("close"));
    // Savings goal placeholders
    p("newGoalName",t("goalName")); p("newGoalTarget",t("goalTarget")); p("newGoalCurrent",t("goalCurrent"));
    // Footers
    document.querySelectorAll(".footer-text").forEach(el=>el.textContent=t("footerText"));
    // Contact page labels no longer in Budget.html (moved to contact.html)
    // Lang toggle
    const lb=document.getElementById("langToggle"); if(lb) lb.textContent=currentLang==="en"?"한국어":"English";
    // Theme toggle
    const tb=document.getElementById("themeToggle"); if(tb) tb.textContent=currentTheme==="dark"?"☀":"☾";
    // Fix #1 & #3: Update currency symbols and amount labels
    updateCurrencySymbols();
}

// ── THEME ──
function applyTheme(theme) {
    currentTheme = theme;
    localStorage.setItem("bp_theme", theme);
    document.body.classList.toggle("light-mode", theme === "light");
    const tb=document.getElementById("themeToggle"); if(tb) tb.textContent=theme==="dark"?"☀":"☾";
}
function toggleTheme() { applyTheme(currentTheme==="dark"?"light":"dark"); }

function toggleLanguage() {
    currentLang = currentLang==="en"?"ko":"en";
    localStorage.setItem("bp_lang", currentLang);
    applyLanguage(); render();
    showToast(t("toastLangSaved"));
}

// ════════════════════════════════════════════
//  AUTH
// ════════════════════════════════════════════
async function hashPassword(pass, salt = crypto.randomUUID()) {
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey("raw", encoder.encode(pass), "PBKDF2", false, ["deriveBits"]);
    const bits = await crypto.subtle.deriveBits({
        name: "PBKDF2", hash: "SHA-256", salt: encoder.encode(salt), iterations: 600000
    }, key, 256);
    return "v2:" + salt + ":" + btoa(String.fromCharCode(...new Uint8Array(bits)));
}

async function legacyDigest(pass) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(pass));
    return Array.from(new Uint8Array(buf)).map(b=>b.toString(16).padStart(2,"0")).join("");
}

function getUsers()   { try { return JSON.parse(localStorage.getItem("bp_users")||"{}"); } catch(e) { return {}; } }
function saveUsers(u) { localStorage.setItem("bp_users", JSON.stringify(u)); }
function getSession() { return localStorage.getItem("bp_session")||null; }

let loginAttempts=parseInt(localStorage.getItem("bp_login_attempts")||"0"), lockUntil=parseInt(localStorage.getItem("bp_lock_until")||"0");

function switchTab(tab) {
    document.getElementById("loginForm").style.display    = tab==="login"?"block":"none";
    document.getElementById("registerForm").style.display = tab==="register"?"block":"none";
    document.getElementById("tabLogin").classList.toggle("active", tab==="login");
    document.getElementById("tabRegister").classList.toggle("active", tab==="register");
}

async function login() {
    const user=document.getElementById("loginUser").value.trim();
    const pass=document.getElementById("loginPass").value;
    const err=document.getElementById("loginErr");
    err.style.display="none";
    if (Date.now()<lockUntil) { const s=Math.ceil((lockUntil-Date.now())/1000); showAuthErr(err,`${t("errLocked")} ${s} ${t("errLockedSec")}`); return; }
    if (!user&&!pass) { showAuthErr(err,t("errBothEmpty")); return; }
    if (!user)        { showAuthErr(err,t("errNoUser")); return; }
    if (!pass)        { showAuthErr(err,t("errNoPass")); return; }
    const users=getUsers();
    if (!users[user]) { loginAttempts++; checkLock(err); showAuthErr(err,t("errUserNotFound")); return; }
    const stored = users[user];
    const legacy = typeof stored === "string" && /^[a-f0-9]{64}$/.test(stored);
    const match = legacy ? stored === await legacyDigest(pass)
        : typeof stored === "string" && stored.startsWith("v2:") &&
          stored === await hashPassword(pass, stored.split(":")[1]);
    if (!match) { loginAttempts++; checkLock(err); showAuthErr(err,t("errWrongPass")); return; }
    if (legacy) { users[user] = await hashPassword(pass); saveUsers(users); }
    loginAttempts=0; lockUntil=0;
    localStorage.removeItem("bp_login_attempts");
    localStorage.removeItem("bp_lock_until");
    localStorage.setItem("bp_session",user);
    showApp(user);
}

function checkLock(err) {
    localStorage.setItem("bp_login_attempts", loginAttempts);
    if (loginAttempts>=5) {
        lockUntil=Date.now()+30000; loginAttempts=0;
        localStorage.setItem("bp_lock_until", lockUntil);
        localStorage.setItem("bp_login_attempts", "0");
        let secs=30;
        const iv=setInterval(()=>{
            secs--;
            if (secs<=0) { clearInterval(iv); err.style.display="none"; return; }
            err.textContent=`${t("errLocked")} ${secs} ${t("errLockedSec")}`; err.style.display="block";
        },1000);
    }
}

async function register() {
    const user=document.getElementById("regUser").value.trim();
    const pass=document.getElementById("regPass").value;
    const pass2=document.getElementById("regPass2").value;
    const err=document.getElementById("registerErr");
    err.style.display="none";
    const errs=[];
    if (!user||!pass) { showAuthErr(err,t("errFillAll")); return; }
    if (user.length<3||!/[a-zA-Z]/.test(user)||!/[0-9]/.test(user)||!/^[a-zA-Z0-9]+$/.test(user)) errs.push(t("errUserFormat"));
    if (pass.length<6||!/[a-zA-Z]/.test(pass)||!/[0-9]/.test(pass)||!/[^a-zA-Z0-9]/.test(pass)) errs.push(t("errPassFormat"));
    if (pass!==pass2) errs.push(t("errPassMatch"));
    if (errs.length) { showAuthErr(err,errs.join(" ")); return; }
    const users=getUsers();
    if (users[user]) { showAuthErr(err,t("errUserTaken")); return; }
    users[user]=await hashPassword(pass);
    saveUsers(users);
    localStorage.setItem("bp_session",user);
    showApp(user);
}

function logout() {
    localStorage.removeItem("bp_session");
    data=[]; currentFilter=null; searchQuery="";
    document.getElementById("loginUser").value="";
    document.getElementById("loginPass").value="";
    document.querySelectorAll(".pass-wrap input[type='text']").forEach(i=>i.type="password");
    document.querySelectorAll(".eye-btn").forEach(b=>b.classList.remove("visible"));
    switchTab("login");
    document.getElementById("welcomeMsg").style.display="none";
    document.getElementById("btnLogout").style.display="none";
    clearTimeout(sessionTimer);
    showPublicPage("login");
}

let sessionTimer;
function resetSessionTimer() {
    clearTimeout(sessionTimer);
    if (!getSession()) return;
    sessionTimer=setTimeout(()=>{ if(getSession()){ showToast("Session expired. Please log in again.","info"); logout(); } },30*60*1000);
}
document.addEventListener("mousemove",resetSessionTimer);
document.addEventListener("keypress",resetSessionTimer);

function showApp(user) {
    document.getElementById("welcomeMsg").innerHTML=`${t("welcome")}, <span>${esc(user)}</span>`;
    document.getElementById("welcomeMsg").style.display="inline";
    document.getElementById("btnLogout").style.display="inline-flex";
    const locale=currentLang==="ko"?"ko-KR":"en-US";
    document.getElementById("monthLabel").textContent=new Date().toLocaleDateString(locale,{weekday:"long",day:"numeric",month:"long",year:"numeric"});
    document.getElementById("fDate").value=today();
    loadSettings(); loadData(); render(); renderSavingsGoals();
    // Fix #8: Auto-apply recurring entries on login (silent — no toast spam)
    autoApplyRecurring();
    showPage("dashboard"); resetSessionTimer(); checkStorageUsage();
}

function autoApplyRecurring() {
    const thisM=currentMonthStr();
    const lastRun=localStorage.getItem("bp_recurring_run_"+getSession());
    if(lastRun===thisM) return; // already applied this month
    let added=0;
    data.filter(i=>i.recurring).forEach(item=>{
        const exists=data.some(i=>i.name.toLowerCase()===item.name.toLowerCase()&&i.category===item.category&&i.date.slice(0,7)===thisM&&i.id!==item.id);
        if (!exists) {
            data.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),name:item.name,amount:item.amount,category:item.category,date:`${thisM}-${item.date.slice(8,10)}`,recurring:true});
            added++;
        }
    });
    if(added>0){ save(); render(); localStorage.setItem("bp_recurring_run_"+getSession(),thisM); showToast(`${added} recurring ${added===1?t("item"):t("items")} applied automatically.`); }
    else { localStorage.setItem("bp_recurring_run_"+getSession(),thisM); }
}

function showAuthErr(el,msg) {
    el.textContent=msg; el.style.display="block";
    setTimeout(()=>{ if(el.textContent===msg) el.style.display="none"; },5000);
}

// ════════════════════════════════════════════
//  STATE
// ════════════════════════════════════════════
let data=[], editingId=null, pendingDeleteId=null, currentFilter=null, searchQuery="", sortState={};
let debtPayments={};
let payDebtTargetId=null;
let budgetGoals={Income:0,Expenses:0,Bills:0,Savings:0,Debt:0};
let savingsGoalsList=[];

function dataKey()         { const u=getSession(); return u?"budgetData_"+u:"budgetData"; }
function settingsKey()     { const u=getSession(); return u?"bp_settings_"+u:"bp_settings"; }

function loadData() {
    try { const s=localStorage.getItem(dataKey()); data=s?JSON.parse(s):[]; if(!Array.isArray(data)) data=[]; }
    catch(e) { data=[]; }
    try { const p=localStorage.getItem(dataKey()+"_debtPayments"); debtPayments=p?JSON.parse(p):{}; if(typeof debtPayments!=="object"||Array.isArray(debtPayments)) debtPayments={}; }
    catch(e) { debtPayments={}; }
}
function save() {
    try { localStorage.setItem(dataKey(),JSON.stringify(data)); localStorage.setItem(dataKey()+"_debtPayments",JSON.stringify(debtPayments)); checkStorageUsage(); }
    catch(e) { alert("Storage unavailable. Data won't persist."); }
}
function loadSettings() {
    try {
        const s=JSON.parse(localStorage.getItem(settingsKey())||"{}");
        if (s.budgetGoals) budgetGoals=s.budgetGoals;
        if (s.savingsGoals) savingsGoalsList=s.savingsGoals;
        if (s.currency) { currentCurrency=s.currency; localStorage.setItem("bp_currency",s.currency); }
    } catch(e) {}
}
function saveSettings() {
    localStorage.setItem(settingsKey(),JSON.stringify({budgetGoals,savingsGoals:savingsGoalsList,currency:currentCurrency}));
}

// ════════════════════════════════════════════
//  TOAST NOTIFICATIONS
// ════════════════════════════════════════════
function showToast(msg,type="success") {
    const c=document.getElementById("toastContainer");
    const t=document.createElement("div");
    t.className=`toast toast-${type}`; t.textContent=msg;
    c.appendChild(t);
    setTimeout(()=>t.classList.add("toast-show"),10);
    setTimeout(()=>{ t.classList.remove("toast-show"); setTimeout(()=>t.remove(),400); },3000);
}

// ════════════════════════════════════════════
//  EXPORT / IMPORT
// ════════════════════════════════════════════
function csvName(value) {
    const name = String(value).replace(/[\r\n]/g, " ");
    const prefix = /^\s*[=+@-]/.test(name) ? "'" : "";
    return '"' + prefix + name.replace(/"/g, '""') + '"';
}

function validateTransaction({id, name, amount, category, date, recurring = false}) {
    if (typeof id !== "string" || !/^[a-zA-Z0-9_-]{1,80}$/.test(id) || id in Object.prototype ||
        typeof name !== "string" || !name.trim() || name.length > 500 ||
        !Number.isFinite(amount) || amount <= 0 ||
        !["Income","Expenses","Bills","Savings","Debt"].includes(category) ||
        typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
        new Date(date).toISOString().slice(0,10) !== date || typeof recurring !== "boolean") {
        throw new Error("Invalid transaction");
    }
    return {id, name, amount, category, date, recurring};
}

function exportCSV() {
    if (!data.length) { showToast("No data to export.","error"); return; }
    const rows=data.map(i=>[csvName(i.name),i.amount,i.category,i.date].join(","));
    downloadFile(["Name,Amount,Category,Date",...rows].join("\n"),"budget-export.csv","text/csv");
    showToast(t("toastExported"));
}
function exportJSON() {
    if (!data.length) { showToast("No data to export.","error"); return; }
    downloadFile(JSON.stringify(data,null,2),"budget-export.json","application/json");
    showToast(t("toastExported"));
}
function downloadFile(content,filename,type) {
    const a=document.createElement("a");
    a.href=URL.createObjectURL(new Blob([content],{type}));
    a.download=filename; a.click(); URL.revokeObjectURL(a.href);
}
function importData() {
    const input=document.createElement("input");
    input.type="file"; input.accept=".json,.csv";
    input.onchange=e=>{
        const file=e.target.files[0]; if (!file) return;
        const reader=new FileReader();
        reader.onload=ev=>{
            try {
                let imported;
                if (file.name.endsWith(".json")) {
                    imported=JSON.parse(ev.target.result);
                } else {
                    imported=ev.target.result.trim().split("\n").slice(1).map(line=>{
                        const fields=line.split(",");
                        const [amount,category,date]=fields.splice(-3);
                        const name=fields.join(",");
                        return {id:Date.now().toString(36)+Math.random().toString(36).slice(2,5),
                                name:name.replace(/^"|"$/g,"").replace(/""/g,'"'),
                                amount:Number(amount),category:category.trim(),date:date.trim()};
                    });
                }
                if (!Array.isArray(imported)) throw new Error();
                const ids=new Set(data.map(i=>i.id));
                const rows = imported.map(validateTransaction);
                for (const row of rows) {
                    if (ids.has(row.id)) continue;
                    ids.add(row.id);
                    data.push(row);
                }
                save(); render(); showToast(t("toastImported"));
            } catch(err) { showToast("Import failed: invalid file.","error"); }
        };
        reader.readAsText(file);
    };
    input.click();
}

// ════════════════════════════════════════════
//  ADD / EDIT / DELETE
// ════════════════════════════════════════════
function addItem() {
    const name=document.getElementById("fName").value.trim();
    const rawAmt=parseFloat(document.getElementById("fAmount").value);
    const amount=roundAmt(rawAmt);
    const category=document.getElementById("fCategory").value;
    const date=document.getElementById("fDate").value||today();
    const recurring=document.getElementById("fRecurring").checked;
    const errEl=document.getElementById("formErr");
    errEl.style.display="none";
    if (!name) { showErr(errEl,t("errEnterName")); return; }
    if (!Number.isFinite(amount)||amount<=0) { showErr(errEl,t("errValidAmount")); return; }
    const dup=data.find(i=>i.name.toLowerCase()===name.toLowerCase()&&i.category===category&&i.date.slice(0,7)===date.slice(0,7));
    if (dup) { showErr(errEl,`"${name}" ${t("errDuplicate")} ${category} ${t("errThisMonth")}`); return; }
    data.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),name,amount,category,date,recurring});
    save(); render();
    document.getElementById("fName").value=""; document.getElementById("fAmount").value="";
    document.getElementById("fDate").value=today(); document.getElementById("fRecurring").checked=false;
    showToast(t("toastAdded"));
}

function deleteItem(id) { pendingDeleteId=String(id); document.getElementById("deleteModal").classList.add("open"); }
function confirmDelete() {
    data=data.filter(i=>String(i.id)!==String(pendingDeleteId));
    pendingDeleteId=null; save(); render(); closeDel(); showToast(t("toastDeleted"),"info");
}
function closeDel() { document.getElementById("deleteModal").classList.remove("open"); }

function openEdit(id) {
    const item=data.find(i=>String(i.id)===String(id)); if (!item) return;
    editingId=String(id);
    document.getElementById("eName").value=item.name; document.getElementById("eAmount").value=item.amount;
    document.getElementById("eCategory").value=item.category; document.getElementById("eDate").value=(item.date||"").slice(0,10);
    document.getElementById("editErr").style.display="none";
    document.getElementById("editModal").classList.add("open");
    trapFocus("editModal");
}
function saveEdit() {
    const name=document.getElementById("eName").value.trim();
    const amount=roundAmt(parseFloat(document.getElementById("eAmount").value));
    const category=document.getElementById("eCategory").value;
    const date=document.getElementById("eDate").value||today();
    const errEl=document.getElementById("editErr");
    errEl.style.display="none";
    if (!name) { showErr(errEl,t("errNameEmpty")); return; }
    if (!Number.isFinite(amount)||amount<=0) { showErr(errEl,t("errValidAmount2")); return; }
    const idx=data.findIndex(i=>String(i.id)===String(editingId));
    if (idx!==-1) { data[idx]={...data[idx],name,amount,category,date}; save(); render(); }
    closeEdit(); showToast(t("toastSaved"));
}
function closeEdit() { document.getElementById("editModal").classList.remove("open"); editingId=null; }

// ════ PAY DEBT ════
function openPayDebt(id) {
    const item=data.find(i=>String(i.id)===String(id)); if (!item) return;
    payDebtTargetId=String(id);
    const paid=(debtPayments[id]||[]).reduce((s,p)=>s+p.amount,0);
    document.getElementById("payDebtTitle").textContent=`Pay: ${item.name}`;
    document.getElementById("payDebtRemaining").textContent=`${currentCurrency}${fmt(Math.max(0,item.amount-paid))} remaining`;
    document.getElementById("payDebtAmount").value="";
    document.getElementById("payDebtDate").value=today();
    document.getElementById("payDebtNote").value="";
    document.getElementById("payDebtErr").style.display="none";
    renderPayDebtHistory(id,item.amount);
    document.getElementById("payDebtModal").classList.add("open");
}
function renderPayDebtHistory(id,original) {
    const payments=debtPayments[id]||[];
    const el=document.getElementById("payDebtHistory");
    if (!payments.length) { el.innerHTML=`<div class="pay-hist-empty">No payments yet</div>`; return; }
    el.innerHTML=payments.slice().reverse().map(p=>`
        <div class="pay-hist-row">
            <span class="pay-hist-date">${fmtDate(p.date)}</span>
            <span class="pay-hist-amt">${currentCurrency}${fmt(p.amount)}</span>
            <span class="pay-hist-note">${esc(p.note||"")}</span>
            <button class="btn-del pay-hist-del" data-debt="${esc(id)}" data-payment="${esc(p.id)}" onclick="deletePayment(this.dataset.debt,this.dataset.payment)">✕</button>
        </div>`).join("");
}
function savePayDebt() {
    const amount=roundAmt(parseFloat(document.getElementById("payDebtAmount").value));
    const date=document.getElementById("payDebtDate").value||today();
    const note=document.getElementById("payDebtNote").value.trim();
    const errEl=document.getElementById("payDebtErr"); errEl.style.display="none";
    if (!Number.isFinite(amount)||amount<=0) { showErr(errEl,"Enter a valid payment amount."); return; }
    const item=data.find(i=>String(i.id)===String(payDebtTargetId)); if (!item) return;
    const paid=(debtPayments[payDebtTargetId]||[]).reduce((s,p)=>s+p.amount,0);
    const remaining=Math.max(0,item.amount-paid);
    if (amount>remaining) { showErr(errEl,`Payment exceeds remaining balance (${currentCurrency}${fmt(remaining)}).`); return; }
    if (!debtPayments[payDebtTargetId]) debtPayments[payDebtTargetId]=[];
    debtPayments[payDebtTargetId].push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),amount,date,note});
    save(); render();
    const newRemaining=Math.max(0,item.amount-paid-amount);
    document.getElementById("payDebtRemaining").textContent=`${currentCurrency}${fmt(newRemaining)} remaining`;
    document.getElementById("payDebtAmount").value=""; document.getElementById("payDebtNote").value="";
    renderPayDebtHistory(payDebtTargetId,item.amount);
    showToast(`Payment of ${currentCurrency}${fmt(amount)} recorded!`);
    if (newRemaining===0) { showToast("🎉 Debt fully paid off!","success"); setTimeout(closePayDebt,1200); }
}
function deletePayment(debtId,payId) {
    if (!debtPayments[debtId]) return;
    debtPayments[debtId]=debtPayments[debtId].filter(p=>String(p.id)!==String(payId));
    save(); render();
    const item=data.find(i=>String(i.id)===String(debtId));
    if (item) { const paid=(debtPayments[debtId]||[]).reduce((s,p)=>s+p.amount,0); document.getElementById("payDebtRemaining").textContent=`${currentCurrency}${fmt(Math.max(0,item.amount-paid))} remaining`; renderPayDebtHistory(debtId,item.amount); }
}
function closePayDebt() { document.getElementById("payDebtModal").classList.remove("open"); payDebtTargetId=null; }

// ════════════════════════════════════════════
//  SEARCH & FILTER & SORT
// ════════════════════════════════════════════
function onSearch() { searchQuery=document.getElementById("searchInput").value.toLowerCase(); render(); }

function filterByMonth() {
    const val=document.getElementById("monthFilter").value;
    if (!val) { clearFilter(); return; }
    currentFilter=val;
    const [y,m]=val.split("-");
    const months=currentLang==="ko"
        ?["1월","2월","3월","4월","5월","6월","7월","8월","9월","10월","11월","12월"]
        :["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    document.getElementById("filterStatus").textContent=`${t("showing")}: ${months[+m-1]} ${y}`;
    render();
}
function clearFilter() { currentFilter=null; document.getElementById("monthFilter").value=""; document.getElementById("filterStatus").textContent=""; render(); }

function sortTable(tableId,col) {
    if (!sortState[tableId]) sortState[tableId]={col,dir:"asc"};
    else if (sortState[tableId].col===col) sortState[tableId].dir=sortState[tableId].dir==="asc"?"desc":"asc";
    else sortState[tableId]={col,dir:"asc"};
    render();
}

// ════════════════════════════════════════════
//  RENDER
// ════════════════════════════════════════════
function render() {
    let display=currentFilter?data.filter(i=>i.date.slice(0,7)===currentFilter):[...data];
    if (searchQuery) display=display.filter(i=>i.name.toLowerCase().includes(searchQuery));

    const cats=["Income","Expenses","Bills","Savings","Debt"];
    const totals={Income:0,Expenses:0,Bills:0,Savings:0,Debt:0};
    const counts={Income:0,Expenses:0,Bills:0,Savings:0,Debt:0};
    cats.forEach(c=>{ document.getElementById(c.toLowerCase()+"Table").innerHTML=""; });
    display.forEach(i=>{ totals[i.category]+=i.amount; counts[i.category]++; });

    cats.forEach(cat=>{
        const tableId=cat.toLowerCase()+"Table";
        let rows=display.filter(i=>i.category===cat);
        if (sortState[tableId]) {
            const {col,dir}=sortState[tableId];
            rows.sort((a,b)=>{
                const va=col==="amount"?a.amount:(a[col]||"").toLowerCase();
                const vb=col==="amount"?b.amount:(b[col]||"").toLowerCase();
                return va<vb?(dir==="asc"?-1:1):va>vb?(dir==="asc"?1:-1):0;
            });
        }
        const tbody=document.getElementById(tableId);
        rows.forEach(item=>{
            const tr=document.createElement("tr");
            if (item.category==="Debt") {
                const payments=(debtPayments[item.id]||[]);
                const paid=payments.reduce((s,p)=>s+p.amount,0);
                const remaining=Math.max(0,item.amount-paid);
                const paidPct=item.amount>0?Math.min(100,Math.round((paid/item.amount)*100)):0;
                const isFullyPaid=remaining===0;
                tr.innerHTML=`
                    <td>${esc(item.name)}${item.recurring?` <span class="recurring-badge" title="${t("recurring")}">↻</span>`:""}
                        <div class="debt-progress-wrap">
                            <div class="debt-progress-bar"><div class="debt-progress-fill" style="width:${paidPct}%"></div></div>
                            <span class="debt-paid-label">${currentCurrency}${fmt(paid)} paid (${paidPct}%)</span>
                        </div>
                    </td>
                    <td class="td-amt">
                        <span class="debt-original">${currentCurrency}${fmt(item.amount)}</span>
                        <span class="debt-remaining ${isFullyPaid?"debt-paid-off":""}">${isFullyPaid?"✓ Paid off":"↳ "+currentCurrency+fmt(remaining)+" left"}</span>
                    </td>
                    <td class="td-date">${fmtDate(item.date)}</td>
                    <td class="td-act">
                        ${!isFullyPaid?`<button class="btn-pay" data-id="${esc(item.id)}" title="Log a payment">💳</button>`:""}
                        <button class="btn-edit" data-id="${esc(item.id)}">✎</button>
                        <button class="btn-del"  data-id="${esc(item.id)}">✕</button>
                    </td>`;
            } else {
                tr.innerHTML=`
                    <td>${esc(item.name)}${item.recurring?` <span class="recurring-badge" title="${t("recurring")}">↻</span>`:""}</td>
                    <td class="td-amt">${currentCurrency}${fmt(item.amount)}</td>
                    <td class="td-date">${fmtDate(item.date)}</td>
                    <td class="td-act">
                        <button class="btn-edit" data-id="${esc(item.id)}">✎</button>
                        <button class="btn-del"  data-id="${esc(item.id)}">✕</button>
                    </td>`;
            }
            tbody.appendChild(tr);
        });
    });

    document.querySelectorAll(".btn-edit").forEach(b=>b.onclick=()=>openEdit(b.dataset.id));
    document.querySelectorAll(".btn-del").forEach(b=>b.onclick=()=>deleteItem(b.dataset.id));
    document.querySelectorAll(".btn-pay").forEach(b=>b.onclick=()=>openPayDebt(b.dataset.id));
    cats.forEach(c=>{ document.getElementById(c.toLowerCase()+"Empty").style.display=counts[c]===0?"block":"none"; });

    document.getElementById("incomeTotal").textContent=fmt(totals.Income);
    document.getElementById("expensesTotal").textContent=fmt(totals.Expenses);
    document.getElementById("billsTotal").textContent=fmt(totals.Bills);
    document.getElementById("savingsTotal").textContent=fmt(totals.Savings);
    const debtRemaining=display.filter(i=>i.category==="Debt").reduce((s,i)=>{
        const paid=(debtPayments[i.id]||[]).reduce((a,p)=>a+p.amount,0);
        return s+Math.max(0,i.amount-paid);
    },0);
    document.getElementById("debtTotal").textContent=fmt(debtRemaining);
    document.getElementById("incomeCount").textContent=cnt(counts.Income);
    document.getElementById("expensesCount").textContent=cnt(counts.Expenses);
    document.getElementById("billsCount").textContent=cnt(counts.Bills);
    document.getElementById("savingsCount").textContent=cnt(counts.Savings);
    document.getElementById("debtCount").textContent=cnt(counts.Debt);

    const debtPaid = totals.Debt - debtRemaining;
    const left=totals.Income-(totals.Expenses+totals.Bills+totals.Savings+debtPaid);
    document.getElementById("amountLeft").textContent=fmt(Math.abs(left));
    const box=document.getElementById("leftBox");
    if (left<0) { box.className="box b-left neg"; document.getElementById("leftIcon").textContent="✕"; document.getElementById("leftLabel").textContent=t("overBudget"); }
    else         { box.className="box b-left pos"; document.getElementById("leftIcon").textContent="✓"; document.getElementById("leftLabel").textContent=t("availableToSpend"); }

    // Budget goal bars on summary boxes
    cats.forEach(cat=>{
        const ind=document.getElementById("goal_"+cat.toLowerCase()); if (!ind) return;
        const goal=budgetGoals[cat];
        if (goal>0) {
            const pct=Math.min(Math.round((totals[cat]/goal)*100),100);
            const color=pct>=100?"#ef4444":pct>=80?"#f97316":"var(--accent)";
            ind.innerHTML=`<div class="goal-bar-track"><div class="goal-bar-fill" style="width:${pct}%;background:${color}"></div></div><span class="goal-pct" style="color:${color}">${pct}%</span>`;
            ind.style.display="block";
        } else { ind.style.display="none"; }
    });

    renderBars(totals, debtPaid); renderDonut(totals); renderComparison(); renderInsights(totals);
}

// ════════════════════════════════════════════
//  CHARTS
// ════════════════════════════════════════════
function renderBars(totals, debtPaid) {
    const colors={Income:"#22d3a5",Expenses:"#f97316",Bills:"#8b5cf6",Savings:"#3b82f6",Debt:"#ef4444"};
    const catKeys=["income","expenses","bills","savings","debt"];
    const cats=["Income","Expenses","Bills","Savings","Debt"];
    const outgoings=totals.Expenses+totals.Bills+totals.Savings+debtPaid;
    const remaining=Math.max(totals.Income-outgoings,0);
    const overBudget=outgoings>totals.Income&&totals.Income>0;
    const base=Math.max(totals.Income,outgoings,1);
    document.getElementById("barChart").innerHTML=cats.map((cat,i)=>{
        const val=totals[cat];
        const pct=cat==="Income"?(totals.Income>0?(remaining/totals.Income)*100:0):(val/base)*100;
        const color=cat==="Income"?(overBudget?"#ef4444":"#22d3a5"):colors[cat];
        const note=cat==="Income"&&totals.Income>0?(overBudget?t("overBudget"):`${currentCurrency}${fmt(remaining)} ${t("availableToSpend")}`):"";
        return `<div class="bar-item">
            <div class="bar-label">${t(catKeys[i])}</div>
            <div class="bar-track"><div class="bar-fill" style="width:${Math.min(pct,100)}%;background:${color}"></div></div>
            <div class="bar-val" style="color:${color}">${currentCurrency}${fmt(val)}${note?`<br><span style="font-size:10px;opacity:.8">${note}</span>`:""}</div>
        </div>`;
    }).join("");
}

function renderDonut(totals) {
    const svg=document.getElementById("donutSvg"), legend=document.getElementById("donutLegend");
    const cats=["Expenses","Bills","Savings","Debt"];
    const catKeys=["expenses","bills","savings","debt"];
    const colors=["#f97316","#8b5cf6","#3b82f6","#ef4444"];
    const total=cats.reduce((s,c)=>s+totals[c],0);
    if (total===0) {
        svg.innerHTML=`<circle cx="60" cy="60" r="45" fill="none" stroke="#2a2f45" stroke-width="18"/><text x="60" y="65" text-anchor="middle" font-size="9" fill="#7c829e">${t("noData")}</text>`;
        legend.innerHTML=""; return;
    }
    let off=-90, paths="";
    cats.forEach((c,i)=>{
        if (!totals[c]) return;
        const angle=(totals[c]/total)*360;
        const s=pol(off), e=pol(off+angle);
        paths+=`<path d="M60,60 L${s.x},${s.y} A45,45 0 ${angle>180?1:0},1 ${e.x},${e.y} Z" fill="${colors[i]}" opacity=".9"/>`;
        off+=angle;
    });
    svg.innerHTML=paths+`<circle cx="60" cy="60" r="28" fill="var(--surface)"/>`;
    legend.innerHTML=cats.map((c,i)=>`<div class="leg-item"><span class="leg-dot" style="background:${colors[i]}"></span><span>${t(catKeys[i])}</span></div>`).join("");
}

function renderComparison() {
    const now=new Date();
    const thisM=currentMonthStr();
    const prev=new Date(now.getFullYear(),now.getMonth()-1,1);
    const lastM=`${prev.getFullYear()}-${String(prev.getMonth()+1).padStart(2,"0")}`;
    const cats=["Income","Expenses","Bills","Savings","Debt"];
    const catKeys=["income","expenses","bills","savings","debt"];
    const colors={Income:"#22d3a5",Expenses:"#f97316",Bills:"#8b5cf6",Savings:"#3b82f6",Debt:"#ef4444"};
    const thisD={}, lastD={};
    cats.forEach(c=>{ thisD[c]=0; lastD[c]=0; });
    data.forEach(i=>{ if(i.date.slice(0,7)===thisM) thisD[i.category]+=i.amount; if(i.date.slice(0,7)===lastM) lastD[i.category]+=i.amount; });
    const base=Math.max(...cats.map(c=>Math.max(thisD[c],lastD[c])),1);
    const container=document.getElementById("comparisonChart"); if (!container) return;
    container.innerHTML=cats.map((cat,i)=>{
        const tP=Math.round((thisD[cat]/base)*100), lP=Math.round((lastD[cat]/base)*100);
        const diff=thisD[cat]-lastD[cat];
        const dc=cat==="Income"?(diff>=0?"#22d3a5":"#ef4444"):(diff<=0?"#22d3a5":"#ef4444");
        const arrow=diff>0?"↑":diff<0?"↓":"–";
        return `<div class="comp-row">
            <div class="comp-label">${t(catKeys[i])}</div>
            <div class="comp-bars">
                <div class="comp-bar-wrap"><div class="comp-bar-track"><div class="comp-bar-fill" style="width:${tP}%;background:${colors[cat]}"></div></div><span class="comp-val">${currentCurrency}${fmt(thisD[cat])}</span></div>
                <div class="comp-bar-wrap"><div class="comp-bar-track"><div class="comp-bar-fill" style="width:${lP}%;background:${colors[cat]};opacity:0.35"></div></div><span class="comp-val muted">${currentCurrency}${fmt(lastD[cat])}</span></div>
            </div>
            <span class="comp-diff" style="color:${dc}">${arrow} ${currentCurrency}${fmt(Math.abs(diff))}</span>
        </div>`;
    }).join("");
    const leg=document.getElementById("compLegend");
    if (leg) leg.innerHTML=`<span class="comp-leg-dot" style="background:var(--accent)"></span>${t("thisMonth")}&nbsp;&nbsp;<span class="comp-leg-dot" style="background:var(--accent);opacity:0.35"></span>${t("lastMonth")}`;
}

function renderInsights(totals) {
    const now=new Date();
    const daysInMonth=new Date(now.getFullYear(),now.getMonth()+1,0).getDate();
    const daysLeft=daysInMonth-now.getDate();
    const totalSpend=totals.Expenses+totals.Bills;
    const avgDaily=now.getDate()>0?totalSpend/now.getDate():0;
    const savRate=totals.Income>0?Math.round((totals.Savings/totals.Income)*100):0;
    const savColor=savRate>=20?"#22d3a5":savRate>=10?"#f97316":"#ef4444";
    const thisM=currentMonthStr();
    const biggest=data.filter(i=>i.category==="Expenses"&&i.date.slice(0,7)===thisM).sort((a,b)=>b.amount-a.amount)[0];
    const s=(id,h)=>{ const el=document.getElementById(id); if(el) el.innerHTML=h; };
    s("insightSavRate",`<span style="color:${savColor};font-size:22px;font-weight:700">${savRate}%</span>`);
    s("insightBiggest",biggest?`<span style="font-size:13px;font-weight:600">${esc(biggest.name)}<br><span style="color:var(--muted)">${currentCurrency}${fmt(biggest.amount)}</span></span>`:`<span style="color:var(--muted);font-size:13px">–</span>`);
    s("insightDaysLeft",`<span style="font-size:22px;font-weight:700">${daysLeft}</span>`);
    s("insightAvgDaily",`<span style="font-size:16px;font-weight:700">${currentCurrency}${fmt(Math.round(avgDaily))}</span>`);
}

function pol(deg) { const r=deg*Math.PI/180; return {x:60+45*Math.cos(r),y:60+45*Math.sin(r)}; }

// ════════════════════════════════════════════
//  SETTINGS MODAL
// ════════════════════════════════════════════
// ════════════════════════════════════════════
//  FONT SYSTEM
// ════════════════════════════════════════════
const FONTS = [
    { label:"Default",  head:"'Syne', sans-serif",             body:"'DM Sans', sans-serif" },
    { label:"01",       head:"'Space Grotesk', sans-serif",    body:"'Inter', sans-serif" },
    { label:"02",       head:"'Raleway', sans-serif",          body:"'Outfit', sans-serif" },
    { label:"03",       head:"'Geist Mono', monospace",        body:"'Geist', sans-serif" },
    { label:"04",       head:"'Clash Display', sans-serif",    body:"'Plus Jakarta Sans', sans-serif" },
    { label:"05",       head:"'Quicksand', sans-serif",        body:"'Nunito', sans-serif" },
];
let currentFont = parseInt(localStorage.getItem("bp_font") || "0");

function applyFont(idx) {
    currentFont = idx;
    const f = FONTS[idx];
    // Set CSS variables for use in stylesheets
    document.documentElement.style.setProperty("--font-head", f.head);
    document.documentElement.style.setProperty("--font-body", f.body);
    document.body.style.fontFamily = f.body;
    localStorage.setItem("bp_font", idx);
}

function selectFont(card, idx) {
    document.querySelectorAll(".font-card").forEach(c => c.classList.remove("active"));
    card.classList.add("active");
    currentFont = idx;
}

function syncFontPicker() {
    document.querySelectorAll(".font-card").forEach(c => {
        c.classList.toggle("active", parseInt(c.dataset.font) === currentFont);
    });
}

// Apply saved font on page load
applyFont(currentFont);

function openSettings() {
    ["Income","Expenses","Bills","Savings","Debt"].forEach(c=>{
        const el=document.getElementById("goal_input_"+c.toLowerCase()); if(el) el.value=budgetGoals[c]||"";
    });
    document.getElementById("settingsCurrency").value=currentCurrency;
    document.getElementById("settingsLang").value=currentLang;
    document.getElementById("settingsThemeDark").checked=currentTheme==="dark";
    document.getElementById("settingsThemeLight").checked=currentTheme==="light";
    renderSavingsGoals();
    syncFontPicker();
    document.getElementById("settingsModal").classList.add("open");
    trapFocus("settingsModal");
}
function closeSettings() { document.getElementById("settingsModal").classList.remove("open"); }

function saveSettingsModal() {
    const newCur=document.getElementById("settingsCurrency").value;
    if (newCur!==currentCurrency) { currentCurrency=newCur; localStorage.setItem("bp_currency",newCur); showToast(t("toastCurrencySaved")); }
    const newLang=document.getElementById("settingsLang").value;
    if (newLang!==currentLang) { currentLang=newLang; localStorage.setItem("bp_lang",newLang); applyLanguage(); showToast(t("toastLangSaved")); }
    applyTheme(document.getElementById("settingsThemeDark").checked?"dark":"light");
    applyFont(currentFont);
    ["Income","Expenses","Bills","Savings","Debt"].forEach(c=>{
        const el=document.getElementById("goal_input_"+c.toLowerCase()); budgetGoals[c]=el?(parseFloat(el.value)||0):0;
    });
    saveSettings(); render(); updateCurrencySymbols(); closeSettings(); showToast(t("toastGoalSaved"));
}

// ════════════════════════════════════════════
//  SAVINGS GOALS
// ════════════════════════════════════════════
function renderSavingsGoals() {
    const container=document.getElementById("savingsGoalsList"); if (!container) return;
    if (!savingsGoalsList.length) { container.innerHTML=`<p class="no-goals-msg">${t("noGoals")}</p>`; return; }
    container.innerHTML=savingsGoalsList.map((g,i)=>{
        const pct=g.target>0?Math.min(Math.round((g.current/g.target)*100),100):0;
        const color=pct>=100?"#22d3a5":pct>=60?"#3b82f6":"#8b5cf6";
        return `<div class="sgoal-item">
            <div class="sgoal-top"><span class="sgoal-name">${esc(g.name)}</span><button class="sgoal-del" onclick="deleteSavingsGoal(${i})">✕</button></div>
            <div class="sgoal-amounts">${currentCurrency}${fmt(g.current)} / ${currentCurrency}${fmt(g.target)}</div>
            <div class="skill-bar" style="margin-top:8px"><div class="skill-fill" style="width:${pct}%;background:${color};transition:width 1s ease"></div></div>
            <div class="sgoal-pct" style="color:${color}">${pct}%${pct>=100?" 🎉":""}</div>
        </div>`;
    }).join("");
}
function addSavingsGoal() {
    const name=document.getElementById("newGoalName").value.trim();
    const target=parseFloat(document.getElementById("newGoalTarget").value);
    const current=parseFloat(document.getElementById("newGoalCurrent").value)||0;
    if (!name||isNaN(target)||target<=0) { showToast("Please enter a goal name and target amount.","error"); return; }
    savingsGoalsList.push({name,target,current}); saveSettings();
    document.getElementById("newGoalName").value=""; document.getElementById("newGoalTarget").value=""; document.getElementById("newGoalCurrent").value="";
    renderSavingsGoals(); showToast(t("toastGoalSaved"));
}
function deleteSavingsGoal(i) { savingsGoalsList.splice(i,1); saveSettings(); renderSavingsGoals(); }

// ════════════════════════════════════════════
//  RECURRING ENTRIES
// ════════════════════════════════════════════
function applyRecurring() {
    const thisM=currentMonthStr();
    let added=0;
    data.filter(i=>i.recurring).forEach(item=>{
        const exists=data.some(i=>i.name.toLowerCase()===item.name.toLowerCase()&&i.category===item.category&&i.date.slice(0,7)===thisM&&i.id!==item.id);
        if (!exists) {
            data.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),name:item.name,amount:item.amount,category:item.category,date:`${thisM}-${item.date.slice(8,10)}`,recurring:true});
            added++;
        }
    });
    // Fix #12: Visual feedback pulse on button
    const btn=document.getElementById("btnApplyRecurring");
    if(btn){ btn.classList.add("btn-recurring-pulse"); setTimeout(()=>btn.classList.remove("btn-recurring-pulse"),600); }
    if (added>0) { save(); render(); showToast(`${added} recurring ${added===1?t("item"):t("items")} added.`); }
    else showToast("Recurring entries are already up to date.");
}

// ════════════════════════════════════════════
//  HELPERS
// ════════════════════════════════════════════
function fmt(n)  { return Number(n).toLocaleString(currentLang==="ko"?"ko-KR":"en-US"); }
function cnt(n)  { return `${n} ${n!==1?t("items"):t("item")}`; }
function today() { const d=new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`; }
function esc(s)  { return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }
function fmtDate(d) { if(!d) return "—"; return new Date(d+"T00:00:00").toLocaleDateString(currentLang==="ko"?"ko-KR":"en-GB",{day:"2-digit",month:"short",year:"numeric"}); }
function showErr(el,msg) { el.textContent=msg; el.style.display="block"; setTimeout(()=>el.style.display="none",4000); }
// Fix #16: Shared month string helper eliminates duplication
function currentMonthStr() { const now=new Date(); return `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,"0")}`; }
// Fix #13: Round amount to 2 decimal places
function roundAmt(v) { return Math.round(v*100)/100; }
// Fix #11: Logout with confirmation
function logoutConfirm() {
    if(confirm("Are you sure you want to log out? Consider exporting your data first.")) logout();
}
// Fix #4: Storage usage warning check
function checkStorageUsage() {
    try {
        let total=0;
        for(let k in localStorage) { if(Object.prototype.hasOwnProperty.call(localStorage,k)) total+=localStorage[k].length+k.length; }
        const pct=(total/5242880)*100; // 5MB in chars
        const warn=document.getElementById("storageWarning");
        if(warn) warn.style.display=pct>80?"block":"none";
    } catch(e) {}
}

// ════════════════════════════════════════════
//  MODAL BACKDROPS + FOCUS TRAP + ESCAPE KEY
// ════════════════════════════════════════════
["editModal","deleteModal","settingsModal"].forEach(id=>{
    const el=document.getElementById(id);
    if(el) el.addEventListener("click",e=>{ if(e.target===el){ closeEdit(); closeDel(); closeSettings(); }});
});

// Fix #9: Escape key closes modals
document.addEventListener("keydown",e=>{
    if(e.key==="Escape"){
        if(document.getElementById("editModal")?.classList.contains("open")) closeEdit();
        if(document.getElementById("deleteModal")?.classList.contains("open")) closeDel();
        if(document.getElementById("settingsModal")?.classList.contains("open")) closeSettings();
    }
});

// Fix #9: Focus trap for open modals
function trapFocus(modalId) {
    const modal=document.getElementById(modalId);
    if(!modal) return;
    const focusable=modal.querySelectorAll('button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])');
    const first=focusable[0], last=focusable[focusable.length-1];
    modal.addEventListener("keydown",function trap(e){
        if(e.key!=="Tab") return;
        if(e.shiftKey){ if(document.activeElement===first){ e.preventDefault(); last.focus(); } }
        else { if(document.activeElement===last){ e.preventDefault(); first.focus(); } }
        if(!modal.classList.contains("open")) modal.removeEventListener("keydown",trap);
    });
    if(first) first.focus();
}

// ════════════════════════════════════════════
//  PAGE NAVIGATION
// ════════════════════════════════════════════
const ALL_PAGES=["loginPage","dashboardPage"];
function hideAll() { ALL_PAGES.forEach(id=>{ const el=document.getElementById(id); if(el) el.style.display="none"; }); }
function setNavActive(id) {
    ["navHome","navAbout","navContact","navFont"].forEach(n=>{ const el=document.getElementById(n); if(el) el.classList.remove("active"); });
    if(id) { const el=document.getElementById(id); if(el) el.classList.add("active"); }
}
function showPage(page) {
    hideAll();
    if(page==="dashboard") { document.getElementById("dashboardPage").style.display="block"; setNavActive("navHome"); }
}
function showPublicPage(page) {
    if(page==="login") { hideAll(); document.getElementById("loginPage").style.display="flex"; setNavActive("navHome"); if(window.startCanvas) window.startCanvas(); }
    else if(page==="about")   { window.location.href="about.html"; }
    else if(page==="contact") { window.location.href="contact.html"; }
}
function goHome() { getSession()?showPage("dashboard"):showPublicPage("login"); }

// ════════════════════════════════════════════
//  PASSWORD TOGGLE
// ════════════════════════════════════════════
function togglePass(inputId,btn) {
    const input=document.getElementById(inputId);
    if(input.type==="password") { input.type="text"; btn.classList.add("visible"); btn.innerHTML=`<svg class="eye-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`; }
    else { input.type="password"; btn.classList.remove("visible"); btn.innerHTML=`<svg class="eye-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`; }
}

// ════════════════════════════════════════════
//  ANIMATED BACKGROUND CANVAS
// ════════════════════════════════════════════
(function(){
    const canvas=document.getElementById("bgCanvas"), ctx=canvas.getContext("2d");
    let W,H,particles=[],animId=null;
    function resize(){W=canvas.width=window.innerWidth;H=canvas.height=window.innerHeight;}
    function Particle(){this.reset=function(){this.x=Math.random()*W;this.y=Math.random()*H;this.r=Math.random()*1.8+0.3;this.vx=(Math.random()-0.5)*0.35;this.vy=(Math.random()-0.5)*0.35;this.alpha=Math.random()*0.5+0.1;this.color=Math.random()>0.6?"34,211,165":"139,92,246";};this.reset();}
    function init(){resize();particles=Array.from({length:90},()=>new Particle());}
    function draw(){
        if(document.getElementById("loginPage").style.display==="none"){animId=null;return;}
        ctx.clearRect(0,0,W,H);
        ctx.strokeStyle="rgba(34,211,165,0.04)";ctx.lineWidth=1;
        const g=60;
        for(let x=0;x<W;x+=g){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();}
        for(let y=0;y<H;y+=g){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}
        for(let i=0;i<particles.length;i++){for(let j=i+1;j<particles.length;j++){const dx=particles[i].x-particles[j].x,dy=particles[i].y-particles[j].y,d=Math.sqrt(dx*dx+dy*dy);if(d<120){ctx.beginPath();ctx.strokeStyle=`rgba(34,211,165,${0.08*(1-d/120)})`;ctx.lineWidth=0.5;ctx.moveTo(particles[i].x,particles[i].y);ctx.lineTo(particles[j].x,particles[j].y);ctx.stroke();}}}
        particles.forEach(p=>{ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle=`rgba(${p.color},${p.alpha})`;ctx.fill();p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;});
        animId=requestAnimationFrame(draw);
    }
    window.startCanvas=function(){if(!animId){resize();draw();}};
    window.addEventListener("resize",()=>{if(animId)resize();});
    init();draw();
})();

// ════════════════════════════════════════════
//  INIT
// ════════════════════════════════════════════
applyTheme(currentTheme);
applyLanguage();
const session=getSession();
if(session){document.getElementById("welcomeMsg").style.display="inline";document.getElementById("btnLogout").style.display="inline-flex";showApp(session);}
else showPublicPage("login");