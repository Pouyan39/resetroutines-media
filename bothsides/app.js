/* Both Sides · wedding planner · front end */
(function () {
'use strict';

const DEMO = location.pathname === '/demo' || /^\/[ihtdcm]\/DEMODEMO/.test(location.pathname);
const SHOP = 'https://www.etsy.com/shop/ResetRoutines';
/* ---------- helpers ---------- */
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const app = $('#app');
const px = DEMO ? 'demo_' : '';
const LS = {
  get(k) { try { return localStorage.getItem(px + k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(px + k, v); } catch (e) {} },
  del(k) { try { localStorage.removeItem(px + k); } catch (e) {} }
};
const jparse = s => { try { return s ? JSON.parse(s) : null; } catch (e) { return null; } };
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const enc = encodeURIComponent;
const toLatin = s => String(s == null ? '' : s).replace(/[۰-۹]/g, d => d.charCodeAt(0) - 1776).replace(/[٠-٩]/g, d => d.charCodeAt(0) - 1632);
const num = v => { if (v == null || v === '') return null; const n = parseFloat(toLatin(v).replace(/٫/g, '.').replace(/[٬,\s]/g, '').replace(/[^\d.-]/g, '')); return isNaN(n) ? null : n; };
const sum = (a, f) => a.reduce((s, x) => s + (Number(f(x)) || 0), 0);
const pad = n => String(n).padStart(2, '0');
const norm2 = s => toLatin(s).toLowerCase().replace(/ي/g, 'ی').replace(/ك/g, 'ک').replace(/[\u200c\s]+/g, ' ').trim();
const safeUrl = u => (/^https?:\/\/[^\s"'<>]+$/i.test(String(u || '').trim()) ? String(u).trim() : '');
const newId = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const normKey = k => toLatin(k).replace(/[^A-Za-z0-9]/g, '').toUpperCase();
const fmtKey = k => (String(k || '').match(/.{1,4}/g) || []).join('-');

/* ---------- words ---------- */
const T = {"app":"Both Sides","tagline":"Two families. One wedding plan.","welcomeTxt":"The whole wedding in one place: tasks, money, guests, seating and the day itself. Your guests reply in their own language, and it all lands here.","feat1":"A checklist that dates itself from your wedding date","feat2":"Personal RSVP links in 12 languages, with meals and allergies","feat3":"Seating, payments, vendors and who is paying for what","feat4":"The day itself: QR check-in, helper task links, live schedule","new":"Start our planner","haveKey":"I have a planner key","pc":"Purchase code","pcHint":"It’s in the PDF guide you downloaded from Etsy","wdate":"Wedding date","wtime":"Start time","cur":"Currency","create":"Create","key":"Planner key","keyHint":"The 24-character key you got when you created the planner","enter":"Open","keyTitle":"Your planner key","keyNote":"Keep this key somewhere safe; a screenshot is fine. Anyone with it can see and edit your planner.","copyKey":"Copy key","scanOther":"To open it on your partner’s phone, scan this QR with that phone’s camera:","cont":"Continue","back":"Back","badPc":"That purchase code is not valid","needPc":"Enter your purchase code","badKey":"That key was not found","net":"No internet connection","busy":"Please try again in a few minutes","err":"Something went wrong. Please try again","offline":"You’re offline. Changes will sync later","retry":"Try again","t_home":"Home","t_tasks":"Tasks","t_guests":"Guests","t_money":"Money","t_day":"The day","s_check":"Checklist","s_appt":"Appointments","s_list":"Guest list","s_tables":"Seating","s_door":"Check-in","s_budget":"Budget","s_vendor":"Vendors","s_shop":"Shopping","s_gift":"Gifts","s_prog":"Schedule","s_help":"Helpers","s_mis":"Photo missions","s_guest":"Guest","s_table":"Table","s_helper":"Helper","s_task":"Task","s_mission":"Mission","settings":"Settings","add":"Add","edit":"Edit","save":"Save","cancel":"Cancel","del":"Delete","sure":"Sure? Tap again","close":"Close","copied":"Copied","req":"Please fill this in","saved":"Saved","empty":"Nothing here yet. Tap + to add","search":"Search…","people":"people","nPeople":"{n} people","pct":"{n}%","today":"today","tomorrow":"tomorrow","yesterday":"yesterday","inDays":"in {n} days","daysAgo":"{n} days ago","openPage":"Open page","copyLink":"Copy link","copyText":"Copy text","newLink":"New link","linkChanged":"Link changed. The old one no longer works","wait":"One moment…","tapToAdd":"Tap to add amounts","seeAll":"See all","ourWedding":"Our wedding","daysLeft":"days to go","isToday":"It’s the big day — congratulations!","daysPast":"days since the wedding","noDate":"You haven’t set the wedding date yet","setDate":"Set the date","comingOfInvited":"coming / invited","budgetUsed":"of budget","spent":"spent","nextUp":"Next on the list","upAppt":"Next appointments","quick":"Jump to","sendInv":"Send invitations","noReplyN":"{n} guests haven’t replied yet","remind":"Remind them","allDone":"All caught up","doneOf":"done","toCal":"To calendar","needDate":"Set the wedding date in Settings and every task gets its own due date","g_od":"Do these soon","g_wk":"This week","g_mo":"This month","g_lt":"Later","g_nd":"No date","g_done":"Done","g_past":"Past","f_title":"Title","f_due":"Due date","dueHint":"Leave empty to work it out from the wedding date","f_note":"Note","f_date":"Date","f_time":"Time","f_place":"Place","emptyAppt":"Add fittings, tastings, venue tours and other appointments here","nothingCal":"Nothing with a date to add yet","icsWedding":"Wedding of {c}","f_who":"Who","invitedP":"invited","r_y":"Coming","r_n":"Not coming","r_m":"Maybe","r_none":"No reply","finalCount":"Confirmed: {a}. If every “maybe” comes: {b}.","emptySeat":"{n} people haven’t replied. If their seats are paid for and they don’t come, that’s about {m}.","import":"Import","export":"Export","f_all":"All","notSent":"Not sent","sent":"Sent","side_o":"Both / other","send":"Send invitation","emptyGuests":"Add guests one by one with +, or paste a whole list with Import","noMatch":"No matches","f_name":"Name","f_phone":"Mobile number","phoneHint":"With country code, e.g. +1 604 555 0123 (for WhatsApp)","f_inv":"Invited (people)","f_side":"Side","f_gl":"Invitation language","f_table":"Table","noTable":"No table","f_rsvp":"Reply","f_rc":"People coming","sendTo":"Invitation for {n}","importT":"Import guests","importHelp":"One guest per line: name, phone, number of people. Paste from a spreadsheet or your notes.","importPh":"The Garcia family, +1 604 555 0123, 4","importCount":"{n} guests ready","importNone":"No names found","imported":"{n} guests added","inviteMsg":"Hi {n} 🤍\nWe’d love to have you at the wedding of {c}.\nOpen your invitation and let us know if you can come:\n{l}","remindMsg":"Hi {n} 🤍\nA little reminder: can you join us for the wedding of {c}?\n{l}","helperMsg":"Hi {n} 🤍\nHere are your tasks for the wedding of {c}. Tick each one when it’s done:\n{l}","teamMsg":"The schedule for the wedding of {c}:\n{l}","doorMsg":"Guest check-in link for the wedding of {c} (door team only, please don’t share):\n{l}","misMsg":"Photo missions for the wedding of {c} 📸\n{l}","thankMsg":"Dear {n}, thank you so much for celebrating with us and for your lovely gift 🤍\n{c}","seats":"seats","seated":"seated","unseated":"unseated","addMany":"Add several tables","emptyTables":"Create tables, then tap one to seat guests","otherTables":"Guests at other tables","f_tname":"Table name","f_cap":"Seats","tCount":"How many tables","tableWord":"Table","selN":"{n} selected · {c} seats","doorT":"QR check-in at the door","doorHelp":"Guests who reply yes get an entry QR. Your door team scans it with a phone camera and they’re checked in.","arrivedP":"arrived","expectedP":"expected","arrivedG":"guests in","doorLink":"Door team link","doorLinkHelp":"Send this only to the people at the door. They open it once in their phone’s main browser (Chrome or Safari) and the phone is ready to scan.","lastArrivals":"Latest arrivals","totalBudget":"Total budget","planned":"Planned","f_paid":"Paid","toPay":"Still to pay","left":"Budget left","setBudget":"Set total budget","overBudget":"{m} over budget","f_cat":"Category","f_est":"Estimate","f_act":"Actual cost","booked":"booked","f_kind":"Service","f_price":"Price","f_status":"Status","st_ask":"Asking","st_book":"Booked","st_paid":"Paid","emptyVendor":"Keep your venue, photographer, caterer and DJ here, with phone and price","bought":"bought","f_item":"Item","f_room":"For","f_qty":"Qty","emptyShop":"Write your shopping list here","f_from":"From","f_gkind":"Type","g_cash":"Cash","g_gold":"Cheque / transfer","g_gift":"Gift","f_amt":"Amount / value","g_cashSum":"Cash and transfers","thanked":"thanked","emptyGift":"Log gifts so you remember whom to thank","sayThanks":"Thank","teamLink":"Schedule link for family and team","teamHelp":"Your DJ, photographer and family see the live schedule. Any change you make shows up for them too.","emptyProg":"Write the hour-by-hour plan of the day","f_task":"Task","f_helper":"Helper","f_role":"Role","noHelperOpt":"Nobody yet","helpIntro":"Add a sister, best man or friend, give them tasks and send their own link. You’ll see each task ticked off here.","addTask":"Task","noHelper":"Not assigned","emptyHelp":"Add your first helper with +","misT":"Photo missions","misHelp":"Guests scan a QR on their table, get photo missions and a live leaderboard, then add photos to your shared album.","misLink":"Missions link and QR","misLinkHelp":"Print this QR and put it on the tables.","album":"Shared photo album","albumHint":"Link to a shared album (e.g. Google Photos) where guests can add photos","board":"Leaderboard","f_mission":"Mission","misGuest":"Capture these moments and tick them off, then add your photos to the wedding album.","uploadPhotos":"Add photos to the album","misIntroG":"You’re the photographer tonight! Complete the missions and climb the leaderboard.","yourName":"Your name","start":"Start","nameFirst":"Enter your name first","wInfo":"Wedding details","venue":"Venue","addr":"Address","mapLink":"Map link","mapHint":"Optional: the Google Maps link of the venue","rsvpBy":"Reply by","defLang":"Default invitation language","perHead":"Cost per guest","perHeadHint":"Used to estimate the cost of empty seats","otherPhone":"Open on another phone","otherNote":"This QR works like your planner key — share it only with your partner.","more":"More","wcode":"Planner code (for support)","backup":"Download backup","logout":"Sign out on this phone","youInvited":"You’re invited","dearX":"Dear {n}","defInv":"With so much joy, we invite you to celebrate our wedding with us.","atTime":"at {t}","map":"Directions","addCal":"Add to calendar","rsvpQ":"Will you join us?","rsvpBy2":"Please reply by {d}","ans_y":"Joyfully accept","ans_n":"Regretfully decline","ans_m":"Not sure yet","howMany":"How many of you are coming? (invitation for {n})","msgCouple":"A message for the couple (optional)","sendAns":"Send reply","thanksYes":"Thank you! We can’t wait to see you","thanksNo":"Thank you for letting us know. You’ll be missed","yourAns":"Your reply","change":"Change reply","yourTable":"Your table","entryQR":"Your entry QR","entryHelp":"Show this code at the door on the day.","helperHi":"Hi! Your tasks for the wedding","yourTasks":"Your tasks","noTasks":"No tasks yet","dayPlan":"Wedding day schedule","allTasks":"Helpers’ tasks","searchName":"Search name or table…","doorScan":"For quick check-in, scan the guest’s QR with this phone’s camera.","checkIn":"Check in","updCount":"Update count","undo":"Undo check-in","welcomeIn":"{n} checked in","checkedIn":"Checked in","already":"Already checked in","undone":"Check-in undone","invitedN":"Invited: {n}","saveCount":"Save count","backList":"Back to the door list","arrivedAt":"arrived {t}","linkBad":"This link is not valid or has been changed.","off":"This page is not active right now.","expT":"This planner has closed","expMsg":"Your planner stayed online until 3 months after your wedding and has now closed. Would you like a backup file? Message ResetRoutines on Etsy with this code:","pubExp":"This page is no longer active.","endsOn":"Online until","endSoon":"Your planner closes on {d}. Save a copy now in Settings, under Download backup, or ask us on Etsy for one later.","p1":"Partner 1","p2":"Partner 2","s_list2":"Lists","s_trad":"Traditions","s_meal":"Meals","s_pay":"Payments","s_event":"Events","s_info":"Guest page","dueSoon":"Payments in the next 30 days","overdue":"overdue","f_vendor":"Vendor","f_by":"Who’s paying","by_us":"Us","by_o":"Someone else","f_amt2":"Amount","paidOf":"paid","byWho":"Who’s paying","emptyPay":"Add deposits and balances with their due dates, and you’ll see what’s coming up","f_en":"Event name","f_t2":"Name in your second language","f_t2h":"Shown to guests who read the page in that language","emptyEvent":"Add each event: welcome dinner, ceremony, reception, brunch. Guests can reply to each one.","headcount":"coming","evNote":"Everyone is invited to every event unless you change it on the guest’s card.","f_ev":"Invited to","mealT":"Meals and allergies","mealHelp":"Write one meal per line. Add a second language after a | sign, like: Chicken | Pollo","mealSet":"Meal choices","noMeal":"Not chosen yet","mealN":"Meal for guest {n}","mealPick":"Choose a meal","allergy":"Allergies or dietary needs","alList":"Allergies and dietary needs","printCater":"Print caterer sheet","printSeat":"Print seating list","printDay":"Print the schedule","emptyMeal":"Add your meal choices and guests can pick theirs when they reply.","whichEv":"Which events will you join?","info":"Good to know","dress":"Dress code","stay":"Where to stay","travel":"Getting there and parking","kids":"Children","registry":"Gift registry","regHint":"Link to your registry","l2":"Second language","l2Hint":"Guests can switch between English and this language, or pick any of the 12","l2none":"English only","msg1":"Invitation text (English)","msg2":"Invitation text (second language)","msg2Hint":"Leave empty and we use a ready-made line in that language","nofootT":"“Made with Both Sides” line","nofootH":"A small line at the bottom of your guest page. Switch it off any time.","theme":"Look","photo":"Your photo","photoH":"Shown at the top of your guest page","photoAdd":"Add a photo","photoDel":"Remove photo","preview":"Preview the guest page","previewH":"Add a guest first, then open their link to see it","f_al":"Allergies or dietary needs","f_ml":"Meals","tradT":"Traditions from both sides","tradIntro":"Tick the ones you’d like to include. Tap one to note who’s leading it or what you need, then add it to the day’s schedule.","toSched":"Add to schedule","inSched":"In the schedule","picked":"chosen","f_trad":"Tradition","infHint":"For two languages, write English | your second language","nTables":"tables","f_list":"List","seatHelp":"Drag a guest onto a table, or tap a table to pick from the list.","tray":"Still to seat","delPlanner":"Delete this planner","delNote":"Removes your planner and every guest’s details from our server for good. Download a backup first if you want to keep a copy.","delSure":"Tap again to delete for good","deleted":"Planner deleted","demoBar":"You’re trying the live demo. Changes stay in this browser.","demoGet":"Get it on Etsy","demoReset":"Reset","tryDemo":"Try the live demo","made":"Made with Both Sides, the wedding planner for two families","feedN":"{n} guests","namesQ":"Names for the place cards","namesH":" ","nameN":"Guest {n}","f_nm":"Names for the place cards","f_nmh":"For more than one person: one name per line. Guests can also fill this in when they reply.","suiteB":"Signs & cards","suiteT":"Signs and place cards","suiteP":"If you have the Wedding Suite, connect it once. When a guest says yes, the name goes into your seating chart and place cards by itself. If you move a guest to another table here, it moves there too.","suiteO":"Open the Wedding Suite","suiteX":"Disconnect","suiteS":"The suite can only read names, tables and answers. It never sees phone numbers, allergies or messages.","suiteOff":"Disconnected. The old link no longer works."};
const GT = {"es":{"youInvited":"Estás invitado","dearX":"Querido/a {n}","defInv":"Con mucha alegría te invitamos a celebrar nuestra boda con nosotros.","daysLeft":"días para la boda","map":"Cómo llegar","addCal":"Añadir al calendario","rsvpQ":"¿Nos acompañas?","rsvpBy2":"Por favor, responde antes del {d}","ans_y":"Acepto con alegría","ans_n":"Lo siento, no podré asistir","ans_m":"Todavía no lo sé","howMany":"¿Cuántos vienen? (invitación para {n})","msgCouple":"Un mensaje para la pareja (opcional)","sendAns":"Enviar respuesta","thanksYes":"¡Gracias! Tenemos muchas ganas de verte","thanksNo":"Gracias por avisarnos; te echaremos de menos","yourAns":"Tu respuesta","r_y":"Asistiré","r_n":"No asistiré","r_m":"Quizás","nPeople":"{n} personas","change":"Cambiar respuesta","yourTable":"Tu mesa","entryQR":"Tu código QR de entrada","entryHelp":"Muestra este código en la entrada el día de la boda.","whichEv":"¿A qué eventos asistirás?","mealN":"Menú del invitado {n}","mealPick":"Elige un menú","allergy":"Alergias o necesidades alimentarias","info":"Información útil","dress":"Código de vestimenta","stay":"Alojamiento","travel":"Transporte y aparcamiento","kids":"Niños","registry":"Lista de regalos","misT":"Misiones de fotos","misGuest":"Captura estos momentos, márcalos y añade tus fotos al álbum de la boda.","misIntroG":"¡Esta noche tú eres el fotógrafo! Completa las misiones y sube en la clasificación.","yourName":"Tu nombre","start":"Empezar","nameFirst":"Escribe primero tu nombre","board":"Clasificación","saved":"Guardado","net":"Sin conexión a internet","err":"Algo salió mal; inténtalo de nuevo","retry":"Reintentar","linkBad":"Este enlace no es válido o ha cambiado.","pubExp":"Esta página ya no está activa.","icsWedding":"Boda de {c}","inviteMsg":"Hola, {n} 🤍\nNos encantaría que nos acompañaras en la boda de {c}.\nAbre tu invitación y dinos si puedes venir:\n{l}","remindMsg":"Hola, {n} 🤍\nUn pequeño recordatorio: ¿podrás acompañarnos en la boda de {c}?\n{l}","uploadPhotos":"Añadir fotos al álbum","namesQ":"Nombres para las tarjetas de mesa","nameN":"Invitado {n}","namesH":" "},"fr":{"youInvited":"Vous êtes invité","dearX":"Cher/Chère {n}","defInv":"C’est avec une grande joie que nous vous invitons à célébrer notre mariage.","daysLeft":"jours avant le mariage","map":"Itinéraire","addCal":"Ajouter au calendrier","rsvpQ":"Serez-vous des nôtres ?","rsvpBy2":"Merci de répondre avant le {d}","ans_y":"Avec grand plaisir","ans_n":"Je ne pourrai pas venir","ans_m":"Je ne sais pas encore","howMany":"Combien serez-vous ? (invitation pour {n})","msgCouple":"Un message pour les mariés (facultatif)","sendAns":"Envoyer la réponse","thanksYes":"Merci ! Nous avons hâte de vous voir","thanksNo":"Merci de nous avoir prévenus ; vous nous manquerez","yourAns":"Votre réponse","r_y":"Présent","r_n":"Absent","r_m":"Peut-être","nPeople":"{n} personnes","change":"Modifier la réponse","yourTable":"Votre table","entryQR":"Votre QR code d’entrée","entryHelp":"Présentez ce code à l’entrée le jour J.","whichEv":"À quels événements serez-vous présent ?","mealN":"Menu de l’invité {n}","mealPick":"Choisissez un menu","allergy":"Allergies ou régimes alimentaires","info":"Infos pratiques","dress":"Tenue","stay":"Hébergement","travel":"Transport et stationnement","kids":"Enfants","registry":"Liste de mariage","misT":"Missions photo","misGuest":"Capturez ces moments, cochez-les, puis ajoutez vos photos à l’album du mariage.","misIntroG":"Ce soir, le photographe, c’est vous ! Accomplissez les missions et grimpez au classement.","yourName":"Votre nom","start":"Commencer","nameFirst":"Indiquez d’abord votre nom","board":"Classement","saved":"Enregistré","net":"Pas de connexion internet","err":"Une erreur est survenue, veuillez réessayer","retry":"Réessayer","linkBad":"Ce lien n’est pas valide ou a été modifié.","pubExp":"Cette page n’est plus active.","icsWedding":"Mariage de {c}","inviteMsg":"Bonjour {n} 🤍\nNous serions ravis de vous avoir parmi nous au mariage de {c}.\nOuvrez votre invitation et dites-nous si vous pouvez venir :\n{l}","remindMsg":"Bonjour {n} 🤍\nPetit rappel : pourrez-vous être des nôtres au mariage de {c} ?\n{l}","uploadPhotos":"Ajouter des photos à l’album","namesQ":"Noms pour les marque-places","nameN":"Invité {n}","namesH":" "},"it":{"youInvited":"Sei invitato","dearX":"Caro/a {n}","defInv":"Con grande gioia ti invitiamo a festeggiare il nostro matrimonio insieme a noi.","daysLeft":"giorni al matrimonio","map":"Indicazioni","addCal":"Aggiungi al calendario","rsvpQ":"Sarai dei nostri?","rsvpBy2":"Rispondi entro il {d}, per favore","ans_y":"Accetto con gioia","ans_n":"Purtroppo non potrò esserci","ans_m":"Non lo so ancora","howMany":"In quanti sarete? (invito per {n})","msgCouple":"Un messaggio per gli sposi (facoltativo)","sendAns":"Invia risposta","thanksYes":"Grazie! Non vediamo l’ora di vederti","thanksNo":"Grazie per averci avvisato, ci mancherai","yourAns":"La tua risposta","r_y":"Ci sarò","r_n":"Non ci sarò","r_m":"Forse","nPeople":"{n} persone","change":"Modifica risposta","yourTable":"Il tuo tavolo","entryQR":"Il tuo QR d’ingresso","entryHelp":"Mostra questo codice all’ingresso il giorno del matrimonio.","whichEv":"A quali eventi parteciperai?","mealN":"Menù dell’ospite {n}","mealPick":"Scegli un menù","allergy":"Allergie o esigenze alimentari","info":"Informazioni utili","dress":"Dress code","stay":"Dove alloggiare","travel":"Trasporti e parcheggio","kids":"Bambini","registry":"Lista nozze","misT":"Missioni fotografiche","misGuest":"Cattura questi momenti, spuntali e aggiungi le tue foto all’album del matrimonio.","misIntroG":"Stasera il fotografo sei tu! Completa le missioni e scala la classifica.","yourName":"Il tuo nome","start":"Inizia","nameFirst":"Scrivi prima il tuo nome","board":"Classifica","saved":"Salvato","net":"Nessuna connessione a internet","err":"Qualcosa è andato storto, riprova","retry":"Riprova","linkBad":"Questo link non è valido o è stato cambiato.","pubExp":"Questa pagina non è più attiva.","icsWedding":"Matrimonio di {c}","inviteMsg":"Ciao {n} 🤍\nSaremmo felicissimi di averti al matrimonio di {c}.\nApri il tuo invito e facci sapere se puoi venire:\n{l}","remindMsg":"Ciao {n} 🤍\nUn piccolo promemoria: potrai esserci al matrimonio di {c}?\n{l}","uploadPhotos":"Aggiungi foto all’album","namesQ":"Nomi per i segnaposto","nameN":"Ospite {n}","namesH":" "},"pt":{"youInvited":"Você está convidado","dearX":"Querido(a) {n}","defInv":"É com muita alegria que convidamos você para celebrar o nosso casamento.","daysLeft":"dias para o casamento","map":"Como chegar","addCal":"Adicionar ao calendário","rsvpQ":"Você vem?","rsvpBy2":"Por favor, responda até {d}","ans_y":"Aceito com alegria","ans_n":"Infelizmente não poderei ir","ans_m":"Ainda não sei","howMany":"Quantas pessoas vêm? (convite para {n})","msgCouple":"Uma mensagem para o casal (opcional)","sendAns":"Enviar resposta","thanksYes":"Obrigado! Mal podemos esperar para ver você","thanksNo":"Obrigado por avisar; sentiremos sua falta","yourAns":"Sua resposta","r_y":"Vou","r_n":"Não vou","r_m":"Talvez","nPeople":"{n} pessoas","change":"Alterar resposta","yourTable":"Sua mesa","entryQR":"Seu QR de entrada","entryHelp":"Mostre este código na entrada no dia do casamento.","whichEv":"De quais eventos você vai participar?","mealN":"Menu do convidado {n}","mealPick":"Escolha um menu","allergy":"Alergias ou restrições alimentares","info":"Informações úteis","dress":"Traje","stay":"Hospedagem","travel":"Transporte e estacionamento","kids":"Crianças","registry":"Lista de presentes","misT":"Missões de fotos","misGuest":"Registre estes momentos, marque cada um e adicione suas fotos ao álbum do casamento.","misIntroG":"Hoje o fotógrafo é você! Complete as missões e suba na classificação.","yourName":"Seu nome","start":"Começar","nameFirst":"Escreva primeiro o seu nome","board":"Classificação","saved":"Salvo","net":"Sem conexão com a internet","err":"Algo deu errado; tente novamente","retry":"Tentar novamente","linkBad":"Este link não é válido ou foi alterado.","pubExp":"Esta página não está mais ativa.","icsWedding":"Casamento de {c}","inviteMsg":"Olá, {n} 🤍\nFicaríamos muito felizes com a sua presença no casamento de {c}.\nAbra o seu convite e diga se você pode vir:\n{l}","remindMsg":"Olá, {n} 🤍\nUm pequeno lembrete: você poderá ir ao casamento de {c}?\n{l}","uploadPhotos":"Adicionar fotos ao álbum","namesQ":"Nomes para os cartões de lugar","nameN":"Convidado {n}","namesH":" "},"de":{"youInvited":"Ihr seid eingeladen","dearX":"Liebe/r {n}","defInv":"Voller Freude laden wir euch ein, unsere Hochzeit mit uns zu feiern.","daysLeft":"Tage bis zur Hochzeit","map":"Route","addCal":"In den Kalender","rsvpQ":"Seid ihr dabei?","rsvpBy2":"Bitte antwortet bis zum {d}","ans_y":"Ja, sehr gerne","ans_n":"Leider nein","ans_m":"Noch nicht sicher","howMany":"Wie viele kommen? (Einladung für {n})","msgCouple":"Eine Nachricht an das Paar (optional)","sendAns":"Antwort senden","thanksYes":"Danke! Wir freuen uns auf euch","thanksNo":"Danke fürs Bescheidgeben – ihr werdet uns fehlen","yourAns":"Eure Antwort","r_y":"Dabei","r_n":"Nicht dabei","r_m":"Vielleicht","nPeople":"{n} Personen","change":"Antwort ändern","yourTable":"Euer Tisch","entryQR":"Euer Einlass-QR-Code","entryHelp":"Zeigt diesen Code am Hochzeitstag am Eingang.","whichEv":"Bei welchen Feiern seid ihr dabei?","mealN":"Menü für Gast {n}","mealPick":"Menü auswählen","allergy":"Allergien oder Unverträglichkeiten","info":"Gut zu wissen","dress":"Dresscode","stay":"Übernachtung","travel":"Anfahrt und Parken","kids":"Kinder","registry":"Wunschliste","misT":"Foto-Missionen","misGuest":"Haltet diese Momente fest, hakt sie ab und ladet eure Fotos ins Hochzeitsalbum.","misIntroG":"Heute Abend fotografiert ihr! Erfüllt die Missionen und klettert in der Rangliste.","yourName":"Dein Name","start":"Los geht’s","nameFirst":"Bitte zuerst den Namen eingeben","board":"Rangliste","saved":"Gespeichert","net":"Keine Internetverbindung","err":"Etwas ist schiefgelaufen – bitte erneut versuchen","retry":"Erneut versuchen","linkBad":"Dieser Link ist ungültig oder wurde geändert.","pubExp":"Diese Seite ist nicht mehr aktiv.","icsWedding":"Hochzeit von {c}","inviteMsg":"Hallo {n} 🤍\nwir würden uns sehr freuen, euch bei der Hochzeit von {c} dabeizuhaben.\nÖffnet eure Einladung und sagt uns, ob ihr kommen könnt:\n{l}","remindMsg":"Hallo {n} 🤍\neine kleine Erinnerung: Könnt ihr bei der Hochzeit von {c} dabei sein?\n{l}","uploadPhotos":"Fotos ins Album laden","namesQ":"Namen für die Tischkarten","nameN":"Gast {n}","namesH":" "},"pl":{"youInvited":"Zaproszenie na ślub","dearX":"{n}","defInv":"Z wielką radością zapraszamy na nasz ślub i wesele.","daysLeft":"dni do ślubu","map":"Dojazd","addCal":"Dodaj do kalendarza","rsvpQ":"Czy będziesz z nami?","rsvpBy2":"Prosimy o odpowiedź do {d}","ans_y":"Z radością przyjdę","ans_n":"Niestety nie mogę przyjść","ans_m":"Jeszcze nie wiem","howMany":"Ile osób przyjdzie? (zaproszenie dla {n})","msgCouple":"Wiadomość dla pary młodej (opcjonalnie)","sendAns":"Wyślij odpowiedź","thanksYes":"Dziękujemy! Nie możemy się doczekać spotkania","thanksNo":"Dziękujemy za informację, będzie nam Ciebie brakowało","yourAns":"Twoja odpowiedź","r_y":"Będę","r_n":"Nie będzie mnie","r_m":"Może","nPeople":"Liczba osób: {n}","change":"Zmień odpowiedź","yourTable":"Twój stół","entryQR":"Twój kod QR na wejście","entryHelp":"Pokaż ten kod przy wejściu w dniu ślubu.","whichEv":"W których wydarzeniach weźmiesz udział?","mealN":"Menu gościa {n}","mealPick":"Wybierz menu","allergy":"Alergie lub dieta","info":"Przydatne informacje","dress":"Strój","stay":"Nocleg","travel":"Dojazd i parking","kids":"Dzieci","registry":"Lista prezentów","misT":"Zadania fotograficzne","misGuest":"Uchwyć te chwile, odhacz je i dodaj zdjęcia do albumu ślubnego.","misIntroG":"Dziś to Ty robisz zdjęcia! Wykonuj zadania i wspinaj się w rankingu.","yourName":"Twoje imię","start":"Zaczynamy","nameFirst":"Najpierw wpisz swoje imię","board":"Ranking","saved":"Zapisano","net":"Brak połączenia z internetem","err":"Coś poszło nie tak, spróbuj ponownie","retry":"Spróbuj ponownie","linkBad":"Ten link jest nieprawidłowy lub został zmieniony.","pubExp":"Ta strona nie jest już aktywna.","icsWedding":"Ślub: {c}","inviteMsg":"Cześć, {n} 🤍\nBędzie nam bardzo miło gościć Cię na ślubie. {c}\nOtwórz zaproszenie i daj znać, czy możesz przyjść:\n{l}","remindMsg":"Cześć, {n} 🤍\nMałe przypomnienie: czy będziesz z nami na ślubie? {c}\n{l}","uploadPhotos":"Dodaj zdjęcia do albumu","namesQ":"Imiona i nazwiska na winietki","nameN":"Gość {n}","namesH":" "},"zh":{"youInvited":"诚邀您参加我们的婚礼","dearX":"亲爱的{n}","defInv":"我们满怀喜悦，诚邀您与我们一起庆祝婚礼。","daysLeft":"天后举行婚礼","map":"路线","addCal":"加入日历","rsvpQ":"您能来吗？","rsvpBy2":"请在{d}前回复","ans_y":"欣然出席","ans_n":"很遗憾无法出席","ans_m":"还不确定","howMany":"您们有几位出席？（邀请{n}位）","msgCouple":"给新人的留言（选填）","sendAns":"提交回复","thanksYes":"谢谢！期待与您相见","thanksNo":"谢谢告知，我们会想念您的","yourAns":"您的回复","r_y":"出席","r_n":"不出席","r_m":"待定","nPeople":"{n}位","change":"修改回复","yourTable":"您的桌位","entryQR":"您的入场二维码","entryHelp":"婚礼当天请在入口出示此码。","whichEv":"您会参加哪些活动？","mealN":"第{n}位宾客的餐点","mealPick":"请选择餐点","allergy":"过敏或饮食需求","info":"实用信息","dress":"着装要求","stay":"住宿","travel":"交通与停车","kids":"儿童","registry":"礼物清单","misT":"拍照任务","misGuest":"拍下这些时刻并打勾，然后把照片加入婚礼相册。","misIntroG":"今晚您就是摄影师！完成任务，冲上排行榜。","yourName":"您的姓名","start":"开始","nameFirst":"请先输入姓名","board":"排行榜","saved":"已保存","net":"没有网络连接","err":"出错了，请重试","retry":"重试","linkBad":"此链接无效或已更改。","pubExp":"此页面已停用。","icsWedding":"{c}的婚礼","inviteMsg":"{n}，您好 🤍\n诚邀您参加{c}的婚礼。\n请打开您的请柬，并告诉我们您能否出席：\n{l}","remindMsg":"{n}，您好 🤍\n温馨提醒：您能参加{c}的婚礼吗？\n{l}","uploadPhotos":"将照片加入相册","namesQ":"桌卡上的姓名","nameN":"宾客 {n}","namesH":"请用拉丁字母（A–Z）填写。"},"vi":{"youInvited":"Trân trọng kính mời","dearX":"Thân gửi {n}","defInv":"Chúng tôi vô cùng hân hạnh mời bạn đến chung vui trong ngày cưới.","daysLeft":"ngày nữa đến lễ cưới","map":"Chỉ đường","addCal":"Thêm vào lịch","rsvpQ":"Bạn sẽ đến chứ?","rsvpBy2":"Vui lòng trả lời trước ngày {d}","ans_y":"Tôi sẽ đến","ans_n":"Rất tiếc, tôi không thể đến","ans_m":"Tôi chưa chắc","howMany":"Có bao nhiêu người đến? (mời {n} người)","msgCouple":"Lời nhắn cho cô dâu chú rể (không bắt buộc)","sendAns":"Gửi trả lời","thanksYes":"Cảm ơn bạn! Rất mong được gặp bạn","thanksNo":"Cảm ơn bạn đã báo; chúng tôi sẽ nhớ bạn","yourAns":"Câu trả lời của bạn","r_y":"Sẽ đến","r_n":"Không đến","r_m":"Có thể","nPeople":"{n} người","change":"Đổi câu trả lời","yourTable":"Bàn của bạn","entryQR":"Mã QR vào cửa của bạn","entryHelp":"Đưa mã này ở cửa vào ngày cưới.","whichEv":"Bạn sẽ tham dự những sự kiện nào?","mealN":"Món ăn của khách {n}","mealPick":"Chọn món","allergy":"Dị ứng hoặc chế độ ăn","info":"Thông tin hữu ích","dress":"Trang phục","stay":"Chỗ ở","travel":"Đi lại và đỗ xe","kids":"Trẻ em","registry":"Danh sách quà","misT":"Nhiệm vụ chụp ảnh","misGuest":"Hãy ghi lại những khoảnh khắc này, đánh dấu và thêm ảnh vào album cưới.","misIntroG":"Tối nay bạn là nhiếp ảnh gia! Hoàn thành nhiệm vụ và leo lên bảng xếp hạng.","yourName":"Tên của bạn","start":"Bắt đầu","nameFirst":"Vui lòng nhập tên trước","board":"Bảng xếp hạng","saved":"Đã lưu","net":"Không có kết nối internet","err":"Đã xảy ra lỗi, vui lòng thử lại","retry":"Thử lại","linkBad":"Liên kết này không hợp lệ hoặc đã thay đổi.","pubExp":"Trang này không còn hoạt động.","icsWedding":"Lễ cưới của {c}","inviteMsg":"Chào {n} 🤍\nRất mong bạn đến chung vui trong lễ cưới của {c}.\nHãy mở thiệp mời và cho chúng tôi biết bạn có đến được không:\n{l}","remindMsg":"Chào {n} 🤍\nNhắc nhẹ: bạn có thể đến dự lễ cưới của {c} không?\n{l}","uploadPhotos":"Thêm ảnh vào album","namesQ":"Tên trên thẻ chỗ ngồi","nameN":"Khách {n}","namesH":" "},"hi":{"youInvited":"आप सादर आमंत्रित हैं","dearX":"प्रिय {n}","defInv":"हम बड़े हर्ष के साथ आपको अपने विवाह समारोह में आमंत्रित करते हैं।","daysLeft":"दिन बाद शादी","map":"रास्ता देखें","addCal":"कैलेंडर में जोड़ें","rsvpQ":"क्या आप आएँगे?","rsvpBy2":"कृपया {d} तक जवाब दें","ans_y":"हाँ, ज़रूर आएँगे","ans_n":"माफ़ कीजिए, नहीं आ पाएँगे","ans_m":"अभी पक्का नहीं","howMany":"कितने लोग आएँगे? ({n} लोगों का निमंत्रण)","msgCouple":"जोड़े के लिए संदेश (वैकल्पिक)","sendAns":"जवाब भेजें","thanksYes":"धन्यवाद! हमें आपका इंतज़ार रहेगा","thanksNo":"बताने के लिए धन्यवाद; आपकी कमी खलेगी","yourAns":"आपका जवाब","r_y":"आएँगे","r_n":"नहीं आएँगे","r_m":"शायद","nPeople":"{n} लोग","change":"जवाब बदलें","yourTable":"आपकी टेबल","entryQR":"आपका प्रवेश QR","entryHelp":"शादी के दिन यह कोड प्रवेश द्वार पर दिखाएँ।","whichEv":"आप किन कार्यक्रमों में आएँगे?","mealN":"मेहमान {n} का भोजन","mealPick":"भोजन चुनें","allergy":"एलर्जी या खान-पान की ज़रूरतें","info":"ज़रूरी जानकारी","dress":"पहनावा","stay":"ठहरने की जगह","travel":"आना-जाना और पार्किंग","kids":"बच्चे","registry":"उपहार सूची","misT":"फ़ोटो मिशन","misGuest":"इन पलों की तस्वीर लें, निशान लगाएँ और फ़ोटो शादी के एल्बम में डालें।","misIntroG":"आज रात फ़ोटोग्राफ़र आप हैं! मिशन पूरे करें और सूची में ऊपर आएँ।","yourName":"आपका नाम","start":"शुरू करें","nameFirst":"पहले अपना नाम लिखें","board":"लीडरबोर्ड","saved":"सहेजा गया","net":"इंटरनेट कनेक्शन नहीं है","err":"कुछ गड़बड़ हुई, कृपया फिर कोशिश करें","retry":"फिर कोशिश करें","linkBad":"यह लिंक मान्य नहीं है या बदल दिया गया है।","pubExp":"यह पेज अब सक्रिय नहीं है।","icsWedding":"{c} की शादी","inviteMsg":"नमस्ते {n} 🤍\n{c} की शादी में आपकी उपस्थिति से हमें बहुत खुशी होगी।\nअपना निमंत्रण खोलें और बताएँ कि क्या आप आ सकेंगे:\n{l}","remindMsg":"नमस्ते {n} 🤍\nएक छोटा सा अनुस्मारक: क्या आप {c} की शादी में आ सकेंगे?\n{l}","uploadPhotos":"एल्बम में फ़ोटो डालें","namesQ":"टेबल कार्ड के लिए नाम","nameN":"मेहमान {n}","namesH":"कृपया लैटिन अक्षरों (A–Z) में लिखें।"},"ar":{"youInvited":"أنتم مدعوون","dearX":"{n} العزيز/ة","defInv":"بكل فرح ندعوكم لمشاركتنا الاحتفال بزفافنا.","daysLeft":"يومًا حتى الزفاف","map":"الاتجاهات","addCal":"أضف إلى التقويم","rsvpQ":"هل ستنضمون إلينا؟","rsvpBy2":"يرجى الرد قبل {d}","ans_y":"نعم، بكل سرور","ans_n":"نعتذر عن الحضور","ans_m":"لست متأكدًا بعد","howMany":"كم شخصًا سيحضر؟ (الدعوة لـ {n})","msgCouple":"رسالة للعروسين (اختياري)","sendAns":"إرسال الرد","thanksYes":"شكرًا لكم! نتطلع إلى لقائكم","thanksNo":"شكرًا لإبلاغنا، سنفتقدكم","yourAns":"ردكم","r_y":"سيحضر","r_n":"لن يحضر","r_m":"ربما","nPeople":"عدد الأشخاص: {n}","change":"تغيير الرد","yourTable":"طاولتكم","entryQR":"رمز الدخول QR","entryHelp":"أظهروا هذا الرمز عند المدخل يوم الزفاف.","whichEv":"أي المناسبات ستحضرون؟","mealN":"وجبة الضيف {n}","mealPick":"اختر الوجبة","allergy":"الحساسية أو المتطلبات الغذائية","info":"معلومات مفيدة","dress":"الزي المطلوب","stay":"الإقامة","travel":"المواصلات ومواقف السيارات","kids":"الأطفال","registry":"قائمة الهدايا","misT":"مهام التصوير","misGuest":"التقطوا هذه اللحظات وضعوا علامة عليها ثم أضيفوا صوركم إلى ألبوم الزفاف.","misIntroG":"الليلة أنتم المصورون! أكملوا المهام واصعدوا في الترتيب.","yourName":"اسمك","start":"ابدأ","nameFirst":"اكتب اسمك أولًا","board":"الترتيب","saved":"تم الحفظ","net":"لا يوجد اتصال بالإنترنت","err":"حدث خطأ، يرجى المحاولة مرة أخرى","retry":"إعادة المحاولة","linkBad":"هذا الرابط غير صالح أو تم تغييره.","pubExp":"هذه الصفحة لم تعد نشطة.","icsWedding":"زفاف {c}","inviteMsg":"مرحبًا {n} 🤍\nيسعدنا حضوركم زفاف {c}.\nافتحوا دعوتكم وأخبرونا إن كان بإمكانكم الحضور:\n{l}","remindMsg":"مرحبًا {n} 🤍\nتذكير لطيف: هل يمكنكم حضور زفاف {c}؟\n{l}","uploadPhotos":"أضف الصور إلى الألبوم","namesQ":"الأسماء لبطاقات الطاولة","nameN":"الضيف {n}","namesH":"يرجى كتابتها بالأحرف اللاتينية (A–Z)."},"fa":{"youInvited":"شما دعوت شده‌اید","dearX":"{n} عزیز","defInv":"با کمال مسرت از شما دعوت می‌کنیم تا در جشن عروسی‌مان شریک شادی ما باشید.","daysLeft":"روز تا جشن","map":"مسیریابی","addCal":"افزودن به تقویم","rsvpQ":"تشریف می‌آورید؟","rsvpBy2":"لطفاً تا {d} جواب بدهید","ans_y":"با کمال میل می‌آیم","ans_n":"متأسفانه نمی‌توانم بیایم","ans_m":"هنوز مطمئن نیستم","howMany":"چند نفر می‌آیید؟ (دعوت برای {n} نفر)","msgCouple":"پیام برای عروس و داماد (اختیاری)","sendAns":"ثبت جواب","thanksYes":"ممنون! منتظر دیدنتان هستیم","thanksNo":"ممنون که خبر دادید؛ جایتان خالی خواهد بود","yourAns":"جواب شما","r_y":"می‌آیم","r_n":"نمی‌آیم","r_m":"شاید","nPeople":"{n} نفر","change":"تغییر جواب","yourTable":"میز شما","entryQR":"QR ورود شما","entryHelp":"این کد را روز جشن دم در نشان دهید.","whichEv":"در کدام مراسم شرکت می‌کنید؟","mealN":"غذای مهمان {n}","mealPick":"غذا را انتخاب کنید","allergy":"حساسیت یا رژیم غذایی","info":"اطلاعات مفید","dress":"نوع پوشش","stay":"محل اقامت","travel":"رفت‌وآمد و پارکینگ","kids":"بچه‌ها","registry":"لیست هدیه","misT":"ماموریت‌های عکس","misGuest":"از این لحظه‌ها عکس بگیرید و تیک بزنید؛ بعد عکس‌ها را در آلبوم جشن بگذارید.","misIntroG":"امشب عکاس جشن شمایید! ماموریت‌ها را انجام دهید و در جدول بالا بروید.","yourName":"اسم شما","start":"شروع","nameFirst":"اول اسمتان را بنویسید","board":"جدول امتیاز","saved":"ثبت شد","net":"اتصال اینترنت برقرار نیست","err":"خطایی پیش آمد؛ دوباره امتحان کنید","retry":"دوباره","linkBad":"این لینک معتبر نیست یا عوض شده است.","pubExp":"این صفحه دیگر فعال نیست.","icsWedding":"عروسی {c}","inviteMsg":"{n} عزیز، سلام 🤍\nخوشحال می‌شویم در جشن عروسی {c} کنار ما باشید.\nدعوت‌نامه‌تان را باز کنید و بگویید می‌آیید یا نه:\n{l}","remindMsg":"{n} عزیز، سلام 🤍\nیک یادآوری کوچک: به جشن عروسی {c} تشریف می‌آورید؟\n{l}","uploadPhotos":"گذاشتن عکس‌ها در آلبوم","namesQ":"نام‌ها برای کارت‌های روی میز","nameN":"مهمان {n}","namesH":"لطفاً با حروف لاتین (A–Z) بنویسید."}};
const LNAMES = { en: 'English', es: 'Español', fr: 'Français', it: 'Italiano', pt: 'Português', de: 'Deutsch', pl: 'Polski', zh: '中文', vi: 'Tiếng Việt', hi: 'हिन्दी', ar: 'العربية', fa: 'فارسی' };
const LOC = { en: 'en-US', es: 'es', fr: 'fr', it: 'it', pt: 'pt-BR', de: 'de', pl: 'pl', zh: 'zh-CN', vi: 'vi', hi: 'hi-IN-u-nu-latn', ar: 'ar-u-ca-gregory-nu-latn', fa: 'fa-IR-u-ca-gregory' };
const okL = l => (LNAMES[l] ? l : 'en');
let lang = 'en';
function t(k, o) {
  let s = (lang !== 'en' && GT[lang] && GT[lang][k]) || T[k] || k;
  if (k === 'nPeople' && lang === 'en' && o && o.n === '1') return '1 person';
  if (o) s = s.replace(/\{(\w+)\}/g, (m, x) => (o[x] != null ? o[x] : ''));
  return s;
}
function tl(l, k, o) { const old = lang; lang = okL(l); try { return t(k, o); } finally { lang = old; } }
function setLang(l) { lang = okL(l); document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' || lang === 'fa' ? 'rtl' : 'ltr'; }

/* ---------- numbers, money, dates ---------- */
const NF = {};
function N(n) { n = Number(n) || 0; const l = LOC[lang]; const f = NF[l] || (NF[l] = new Intl.NumberFormat(l, { maximumFractionDigits: 2 })); return f.format(n); }
const fd = s => (lang === 'fa' ? String(s).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]) : String(s));
const CUR = { USD: '$', CAD: 'CA$', EUR: '€', GBP: '£', AUD: 'A$', NZD: 'NZ$', MXN: 'MX$', INR: '₹', PHP: '₱', AED: 'AED ', ZAR: 'R', SGD: 'S$', CHF: 'CHF ', BRL: 'R$', NGN: '₦' };
const curOpts = () => Object.keys(CUR).map(k => [k, k + ' · ' + CUR[k].trim()]);
function M(n) { const st = P.kind ? ((P.d && P.d.set) || {}) : set(); const r = Math.round(Number(n) || 0); return (r < 0 ? '-' : '') + (CUR[st.cur] || '$') + N(Math.abs(r)); }
const DF = {};
const dfmt = (loc, o) => { const k = loc + JSON.stringify(o); return DF[k] || (DF[k] = new Intl.DateTimeFormat(loc, o)); };
const isISO = s => /^\d{4}-\d{2}-\d{2}$/.test(String(s || ''));
function dObj(iso) { const p = String(iso).split('-').map(Number); return new Date(p[0], (p[1] || 1) - 1, p[2] || 1, 12); }
const iso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const todayISO = () => iso(new Date());
function addDays(s, n) { const d = dObj(s); d.setDate(d.getDate() + n); return iso(d); }
const diffDays = s => Math.round((dObj(s) - dObj(todayISO())) / 864e5);
function fmtD(s, long) {
  if (!isISO(s)) return '';
  const o = long ? { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' } : { day: 'numeric', month: lang === 'en' ? 'short' : 'long', year: 'numeric' };
  try { return dfmt(LOC[lang], o).format(dObj(s)); } catch (e) { return s; }
}
const fmtDual = s => (isISO(s) ? fmtD(s, 1) : '');
function rel(s) { const n = diffDays(s); return n === 0 ? t('today') : n === 1 ? t('tomorrow') : n === -1 ? t('yesterday') : n > 0 ? t('inDays', { n: N(n) }) : t('daysAgo', { n: N(-n) }); }
function T5(s) {
  if (!s || !/^\d{1,2}:\d{2}/.test(s)) return '';
  if (lang !== 'en') return fd(s.slice(0, 5));
  const h = +s.split(':')[0]; return (h % 12 || 12) + ':' + s.split(':')[1].slice(0, 2) + (h < 12 ? ' am' : ' pm');
}
const hm = ts => { const d = new Date(ts); return T5(pad(d.getHours()) + ':' + pad(d.getMinutes())); };
const byName = (a, b) => String(a.name || '').localeCompare(String(b.name || ''), 'en');
const byId = (a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
const byTime = (a, b) => String(a.time || '99:99').localeCompare(String(b.time || '99:99')) || byId(a, b);
const byDT = (a, b) => String((a.date || '9999') + (a.time || '')).localeCompare(String((b.date || '9999') + (b.time || '')));

/* ---------- icons ---------- */
const IC = {
  home: '<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  tasks: '<path d="M10 6h10M10 12h10M10 18h10M4 6l1.5 1.5L8 5M4 12l1.5 1.5L8 11M4 18l1.5 1.5L8 17"/>',
  guests: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5M16 4.6a3.3 3.3 0 0 1 0 6.4M18.2 14.8c1.8.8 3 2.6 3.4 5.2"/>',
  money: '<rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 10h18M16 15h2"/>',
  day: '<path d="M12 3l2.4 5.4 5.8.6-4.4 3.9 1.3 5.7L12 15.7l-5.1 2.9 1.3-5.7L3.8 9l5.8-.6z"/>',
  gear: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
  send: '<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/>',
  pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  down: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  up: '<path d="M12 16V5M7 10l5-5 5 5M5 20h14"/>',
  rot: '<path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  cam: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  door: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM18 18h3v3"/>'
};
const ic = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k] || ''}</svg>`;
Object.assign(IC, { meal: '<path d="M7 3v7a2 2 0 0 0 4 0V3M9 12v9M17 3c-2 1-3 3.5-3 6.5 0 1.700 1.200 2.500 3 2.500zM17 3v18"/>', print: '<path d="M7 8V3h10v5M7 17H4V9h16v8h-3M7 14h10v7H7z"/>', heart: '<circle cx="9" cy="12" r="6"/><circle cx="15" cy="12" r="6"/>' });
function qrSvg(s) { try { const q = qrcode(0, 'M'); q.addData(s); q.make(); return q.createSvgTag({ cellSize: 4, margin: 2, scalable: true }); } catch (e) { return ''; } }

/* ---------- ready-made content ---------- */
const CHECK = [
  [360, 'Set the overall budget and who’s contributing'], [355, 'Talk with both families about what matters most to them'], [350, 'Draft the guest list with both sides'], [345, 'Choose the traditions you want to include'],
  [330, 'Pick the date'], [320, 'Book the ceremony and reception venues'], [310, 'Take out wedding insurance (optional)'], [300, 'Book the photographer and videographer'], [290, 'Book the officiant, or one for each ceremony'],
  [280, 'Book the caterer'], [270, 'Book the DJ or band'], [255, 'Shop for the wedding outfits'], [245, 'Book the florist and décor'], [235, 'Block hotel rooms for out-of-town guests'], [225, 'Send save-the-dates'],
  [210, 'Book hair and makeup'], [200, 'Order the cake or desserts'], [185, 'Set up the gift registry'], [175, 'Buy the rings'], [165, 'Book transport for the day'], [150, 'Choose outfits for the wedding party'],
  [135, 'Book the honeymoon and check passports'], [120, 'Write the guest page and check the second language with a relative'], [105, 'Plan the menu and tasting'], [90, 'Send invitations with RSVP links'], [80, 'Arrange interpreters or bilingual hosts if you need them'],
  [70, 'Check the marriage licence rules and paperwork'], [60, 'Write your vows'], [50, 'Choose music for each key moment'], [42, 'Remind guests who haven’t replied'], [35, 'Hair and makeup trial'], [30, 'Plan the seating chart'], [28, 'Write the hour-by-hour schedule'],
  [21, 'Final outfit fitting'], [18, 'Give helpers their task links'], [14, 'Confirm every vendor and arrival time'], [10, 'Send the final headcount, meals and allergies to the caterer'], [7, 'Prepare final payments and tips'],
  [5, 'Share the schedule link with family and vendors'], [3, 'Pack the emergency kit'], [2, 'Test the QR check-in with your door team'], [1, 'Rest and get a good night’s sleep'], [-14, 'Send thank-you messages'], [-30, 'Name change and paperwork']
];
const BUD = ['Venue', 'Catering and drinks', 'Photo and video', 'Outfits', 'Hair and makeup', 'Rings', 'Flowers and décor', 'Music', 'Cake and desserts', 'Second ceremony', 'Officiants and licence', 'Invitations', 'Transport', 'Favours and gifts', 'Honeymoon', 'Tips and extras'];
const MIS = ['Someone laughing during the speeches', 'The best dressed guest over 60', 'A selfie with someone from the other family', 'Your whole table in one photo', 'The couple when they think no one’s looking', 'The dance floor at its fullest', 'The longest-married couple here', 'A detail you think everyone else missed'];
const PROG = [['14:00', 'Hair, makeup and getting ready'], ['15:30', 'Guests arrive'], ['16:00', 'Ceremony'], ['16:45', 'Family photos'], ['17:15', 'Drinks and canapés'], ['18:30', 'Grand entrance'], ['18:45', 'Dinner'], ['20:00', 'Speeches'], ['20:45', 'First dance'], ['21:00', 'Dancing'], ['23:30', 'Send-off']];
const LISTS = [
  ['photo', 'Must-take photos', ['Each partner getting ready', 'Rings and details', 'First look', 'Partner 1 with their parents', 'Partner 2 with their parents', 'Both families together', 'Grandparents', 'Siblings', 'The wedding party', 'Hands and rings', 'The room before guests come in', 'Cake or dessert table']],
  ['music', 'Music moments', ['Guests arriving', 'Walking down the aisle', 'Signing the papers', 'Walking back out', 'Grand entrance', 'First dance', 'Parent dances', 'A song from each side’s culture', 'Last song']],
  ['kit', 'Emergency kit', ['Safety pins and needle and thread', 'Stain remover pen', 'Plasters', 'Pain relief', 'Tissues', 'Phone charger', 'Breath mints', 'Hair pins', 'Deodorant', 'Snacks and water', 'Flat shoes', 'Cash for tips']],
  ['pack', 'Honeymoon packing', ['Passports and visas', 'Travel insurance details', 'Booking confirmations', 'Bank cards and some cash', 'Medication', 'Chargers and adapters', 'Sunscreen', 'Comfortable shoes', 'One nice outfit each']],
  ['after', 'After the wedding', ['Return hired items', 'Clean and store the outfits', 'Write thank-you notes', 'Collect guests’ photos', 'Order the marriage certificate', 'Update names, banks and insurance', 'Leave reviews for your vendors']],
  ['ideas', 'Ideas and notes', []]
];
const TRAD = [
  ['tea', 'Tea ceremony', 'Chinese', 'The couple serve tea to their elders to show respect and thanks'], ['doorg', 'Door games', 'Chinese', 'Friends set playful challenges before one partner can meet the other'], ['paebaek', 'Paebaek', 'Korean', 'The couple bow to elders, then catch dates and chestnuts tossed to them'], ['sake', 'San-san-kudo', 'Japanese', 'Three sips from three sake cups to join the two families'],
  ['mehndi', 'Mehndi', 'South Asian', 'An evening of henna, music and food before the wedding'], ['haldi', 'Haldi', 'South Asian', 'Family apply turmeric paste as a blessing'], ['baraat', 'Baraat', 'North Indian', 'A joyful procession with music and dancing to the venue'], ['steps', 'Saptapadi', 'Hindu', 'Seven steps taken together, each with a promise'], ['laavan', 'Laavan', 'Sikh', 'Four hymns as the couple walk around the Guru Granth Sahib'],
  ['nikah', 'Nikah', 'Muslim', 'The marriage contract, agreed in front of witnesses'], ['zaffa', 'Zaffa', 'Arab', 'A loud musical procession of drums and dancing'], ['sofreh', 'Sofreh Aghd', 'Persian', 'A ceremonial spread where each item carries a wish for the couple'],
  ['chuppah', 'Chuppah', 'Jewish', 'A canopy that stands for the home the couple will build'], ['glass', 'Breaking the glass', 'Jewish', 'A glass is broken at the end and guests call out “Mazel tov!”'], ['hora', 'The hora', 'Jewish', 'A circle dance with the couple lifted on chairs'],
  ['arras', 'Las arras', 'Spanish and Latin American', 'Thirteen coins, a promise to share everything'], ['lazo', 'El lazo', 'Mexican and Filipino', 'A cord looped around the couple as a sign of unity'], ['loca', 'La hora loca', 'Latin American', 'A burst of music, props and costumes late in the party'], ['veil', 'Veil and cord', 'Filipino', 'Sponsors drape a veil and a cord over the couple'],
  ['broom', 'Jumping the broom', 'African American', 'The couple leap over a broom into their new life'], ['asoebi', 'Aso ebi', 'Nigerian', 'Family and friends dress in matching fabric'], ['spray', 'Money spraying', 'Nigerian', 'Guests shower the dancing couple with notes'],
  ['hand', 'Handfasting', 'Celtic', 'Hands are tied together with ribbon or cord'], ['quaich', 'The quaich', 'Scottish', 'The couple drink from a two-handled cup'], ['stefana', 'Stefana', 'Greek Orthodox', 'Two crowns joined by a ribbon, exchanged three times'], ['bread', 'Bread and salt', 'Polish', 'Parents greet the couple with bread and salt'], ['polter', 'Polterabend', 'German', 'Friends smash old crockery before the wedding and the couple sweep it up'],
  ['almond', 'Five sugared almonds', 'Italian', 'A favour of five almonds for five good wishes'], ['croq', 'Croquembouche', 'French', 'A tower of cream puffs in place of a cake'], ['candle', 'Unity candle', 'Christian', 'Two flames light one candle together']
];
const ROOMS = [['cer', 'Ceremony'], ['rec', 'Reception'], ['wear', 'Outfits'], ['pap', 'Paper and signs'], ['fav', 'Gifts and favours'], ['home', 'Home'], ['oth', 'Other']];
const L = r => r[1];
const LANGS = () => Object.keys(LNAMES).map(k => [k, LNAMES[k]]);
const THEMES = [['veil', 'Under the veil'], ['arch', 'Golden hour'], ['dance', 'Ballroom'], ['hands', 'White roses'], ['velvet', 'Red velvet']];

/* ---------- state ---------- */
const S = { key: DEMO ? 'DEMODEMODEMODEMODEMODEMO' : LS.get('bs_key') || '', w: null, it: {}, srv: 0, loaded: false, pend: {}, dirty: 0 };
const V = { tab: 'home', sub: { tasks: 'check', guests: 'list', money: 'budget', day: 'event' }, f: 'all', q: '', open: {}, w: null, lst: 'photo' };
(function () { const o = jparse(LS.get('bs_v')); if (o) { if (o.tab) V.tab = o.tab; if (o.sub) Object.assign(V.sub, o.sub); } })();
const saveV = () => LS.set('bs_v', JSON.stringify({ tab: V.tab, sub: V.sub }));
const P = { kind: null, tok: null, d: null, render: null, q: '' };
const set = () => (S.it.settings && S.it.settings.main) || {};
const items = s => Object.values(S.it[s] || {});
const title = (x, k) => x[k || 't'] || '';
const n1 = st => st.p1 || T.p1, n2 = st => st.p2 || T.p2;
const coupleTxt = st => n1(st) + ' & ' + n2(st);
const sideTxt = (s, st) => (s === 'a' ? n1(st || set()) + '’s side' : s === 'b' ? n2(st || set()) + '’s side' : t('side_o'));
const sideOpts = () => [['', t('side_o')], ['a', sideTxt('a')], ['b', sideTxt('b')]];
const byOpts = () => [['', t('by_us')], ['a', n1(set()) + '’s family'], ['b', n2(set()) + '’s family'], ['o', t('by_o')]];
const byTxt = k => (byOpts().find(o => o[0] === (k || '')) || ['', ''])[1];
const namesH = st => `${esc(n1(st))}<span class="amp">&amp;</span>${esc(n2(st))}`;
function dueOf(x) {
  const st = set(); if (x.due) return x.due; if (!isISO(st.date) || x.off == null) return null;
  let off = x.off; if (off > 0 && isISO(st.start)) { const lead = Math.round((dObj(st.date) - dObj(st.start)) / 864e5); if (lead > 0 && lead < 365) off = Math.round(off * lead / 365); }
  return addDays(st.date, -off);
}
const seat = g => (g.rsvp === 'n' ? 0 : g.rsvp === 'y' ? (g.rc || g.inv || 1) : (g.inv || 1));
function gst(gs) {
  const s = { n: gs.length, inv: 0, y: 0, yp: 0, no: 0, m: 0, mp: 0, nr: 0, nrp: 0, ci: 0, cip: 0 };
  gs.forEach(g => {
    const i = g.inv || 1; s.inv += i;
    if (g.rsvp === 'y') { s.y++; s.yp += g.rc || i; } else if (g.rsvp === 'n') s.no++; else if (g.rsvp === 'm') { s.m++; s.mp += g.rc || i; } else { s.nr++; s.nrp += i; }
    if (g.ci) { s.ci++; s.cip += g.cc || 0; }
  });
  return s;
}
const waNum = p => { let d = toLatin(p).replace(/[^\d+]/g, ''); if (d.indexOf('+') === 0) return d.slice(1).replace(/\D/g, ''); d = d.replace(/\D/g, ''); if (d.indexOf('00') === 0) return d.slice(2); if (d.indexOf('0') === 0) return ''; return d; };
const smsNum = p => toLatin(p).replace(/[^\d+]/g, '');
const invEv = (g, e) => !Array.isArray(g.ev) || g.ev.indexOf(e.id) >= 0;
const evCount = e => sum(items('guest').filter(g => g.rsvp === 'y' && invEv(g, e) && !(g.er && g.er[e.id] === 0)), g => g.rc || g.inv || 1);
const mealsOf = st => String(st.meals || '').split(/\n/).map(l => l.trim()).filter(Boolean).slice(0, 12).map(l => { const p = l.split('|').map(s => s.trim()); return { k: p[0], b: p[1] || p[0] }; });

/* ---------- server ---------- */
async function api(m, p, data, auth) {
  if (DEMO) return demoApi(m, p, data);
  const h = {};
  if (data != null) h['content-type'] = 'application/json';
  if (auth !== false && S.key) h.authorization = 'Bearer ' + S.key;
  let r;
  try { r = await fetch(p, { method: m, headers: h, body: data != null ? JSON.stringify(data) : undefined, cache: 'no-store' }); }
  catch (e) { const er = new Error('net'); er.net = 1; throw er; }
  let j = {}; try { j = await r.json(); } catch (e) {}
  if (!r.ok) { const er = new Error(j.e || 'http'); er.status = r.status; er.j = j; er.net = r.status >= 502 ? 1 : 0; throw er; }
  return j;
}
const SECS = { settings: 1, check: 1, appt: 1, list: 1, trad: 1, budget: 1, pay: 1, vendor: 1, shop: 1, guest: 1, table: 1, event: 1, program: 1, helper: 1, task: 1, mission: 1, gift: 1, mplayer: 1, photo: 1 };
const pk = (s, id) => s + '/' + id;
function ingest(rows, force) {
  let ch = false;
  (rows || []).forEach(r => {
    if (!r || !SECS[r.s]) return;
    if (!force && S.pend[pk(r.s, r.id)]) return;
    const box = S.it[r.s] || (S.it[r.s] = {});
    if (r.del) { if (box[r.id]) { delete box[r.id]; ch = true; } return; }
    let d; try { d = typeof r.d === 'string' ? JSON.parse(r.d) : Object.assign({}, r.d); } catch (e) { return; }
    if (!d || typeof d !== 'object') return;
    d.id = r.id; if (r.tok) d._tok = r.tok; d._u = r.u;
    const o = box[r.id];
    if (!o || o._u !== r.u || o._tok !== d._tok) { box[r.id] = d; ch = true; }
  });
  if (ch) cacheSoon();
  return ch;
}
function applyPatch(s, id, patch) {
  const box = S.it[s] || (S.it[s] = {});
  const x = box[id] || (box[id] = { id });
  Object.keys(patch).forEach(k => { if (patch[k] === null) delete x[k]; else x[k] = patch[k]; });
  return x;
}
let Q = jparse(LS.get('bs_q')) || [];
const qsave = () => LS.set('bs_q', JSON.stringify(Q));
const opKeys = op => (op.m === 'bulk' ? op.items.map(x => pk(op.s, x.id)) : [pk(op.s, op.id)]);
function hold(op, n) { opKeys(op).forEach(k => { S.pend[k] = (S.pend[k] || 0) + n; if (S.pend[k] <= 0) delete S.pend[k]; }); }
async function runOp(op) {
  if (op.m === 'put') { const r = await api('PUT', '/api/item', { s: op.s, id: op.id, d: op.d }); return [r.item]; }
  if (op.m === 'del') { await api('DELETE', '/api/item?s=' + enc(op.s) + '&id=' + enc(op.id)); return []; }
  if (op.m === 'bulk') { const r = await api('POST', '/api/bulk', { s: op.s, items: op.items }); return r.items; }
  return [];
}
function onApiErr(e) { if (e && e.status === 401) return signOut(true); if (e && e.status === 410) return expired(e.j); toast(t('err')); }
function expired(j) { S.exp = j || {}; closeModal(); render(); }
function renderExpired() {
  const c = (S.exp && S.exp.code) || (S.w && S.w.code) || '';
  app.innerHTML = `<main class="pub"><div class="card center"><h3>${t('expT')}</h3><p>${t('expMsg')}</p>${c ? `<p><b>${esc(c)}</b></p>` : ''}<button class="btn sm ghost" data-a="logout">${t('logout')}</button></div></main>`;
}
const isoOf = ms => new Date(ms).toISOString().slice(0, 10);
function endBanner() {
  const end = S.w && S.w.end; if (!end || end - Date.now() > 14 * 864e5) return '';
  return `<section class="card note"><p>${esc(t('endSoon', { d: fmtD(isoOf(end)) }))}</p></section>`;
}
function exec(op) {
  hold(op, 1);
  if (Q.length) { Q.push(op); qsave(); flush(); return; }
  runOp(op).then(rows => { hold(op, -1); if (ingest(rows, true)) softRender(); })
    .catch(e => { if (e.net) { Q.push(op); qsave(); toast(t('offline')); } else { hold(op, -1); onApiErr(e); } });
}
let flushing = false;
async function flush() {
  if (flushing || !Q.length) return !Q.length;
  flushing = true;
  try {
    while (Q.length) {
      const op = Q[0];
      try { ingest(await runOp(op), true); } catch (e) { if (e.net) return false; if (e.status === 401 || e.status === 410) { onApiErr(e); return false; } }
      Q.shift(); qsave(); hold(op, -1);
    }
    softRender();
    return true;
  } finally { flushing = false; }
}
function save(s, id, patch) { applyPatch(s, id, patch); cacheSoon(); render(); exec({ m: 'put', s, id, d: patch }); }
function remove(s, id) { const b = S.it[s]; if (b) delete b[id]; cacheSoon(); render(); exec({ m: 'del', s, id }); }
function bulk(s, rows) { rows.forEach(r => applyPatch(s, r.id, r.d)); cacheSoon(); render(); for (let i = 0; i < rows.length; i += 500) exec({ m: 'bulk', s, items: rows.slice(i, i + 500) }); }
async function load() {
  try {
    const r = await api('GET', '/api/all');
    S.w = r.w; S.it = {}; S.srv = r.now || 0; S.loaded = true;
    ingest(r.items, true);
    Q.forEach(op => { if (op.m === 'del') { const b = S.it[op.s]; if (b) delete b[op.id]; } else if (op.m === 'put') applyPatch(op.s, op.id, op.d); else op.items.forEach(x => applyPatch(op.s, x.id, x.d)); });
    cacheSoon(); render(); flush();
  } catch (e) {
    if (e.status === 401) return signOut(true);
    if (e.status === 410) return expired(e.j);
    if (S.w) { toast(t(e.net ? 'offline' : 'err')); return; }
    app.innerHTML = `<main class="pub"><div class="card center"><p>${t(e.net ? 'net' : 'err')}</p><button class="btn" data-a="reload">${t('retry')}</button></div></main>`;
  }
}
let syncing = false;
async function sync() {
  if (!S.key || !S.loaded || syncing || document.hidden || P.kind || S.exp) return;
  syncing = true;
  try {
    await flush();
    const r = await api('GET', '/api/all?since=' + Math.max(0, S.srv - 5000));
    S.w = r.w || S.w; const ch = ingest(r.items); S.srv = r.now || S.srv;
    if (ch) softRender();
  } catch (e) { if (e.status === 401) signOut(true); else if (e.status === 410) expired(e.j); }
  finally { syncing = false; }
}
let cT = 0;
function cacheSoon() { clearTimeout(cT); cT = setTimeout(() => { if (S.key && S.w && !DEMO) LS.set('bs_c', JSON.stringify({ k: S.key.slice(0, 8), w: S.w, it: S.it })); }, 800); }
function signOut(bad) {
  S.exp = null; S.key = ''; S.w = null; S.it = {}; S.loaded = false; S.pend = {}; Q = [];
  ['bs_key', 'bs_c', 'bs_q'].forEach(k => LS.del(k));
  closeModal(); V.w = bad ? 'key' : null; render(); if (bad) toast(t('badKey'));
}

/* ---------- demo: runs only in this browser ---------- */
let DB = null;
function demoSeed() {
  const D = 'DEMODEMO', now = Date.now(), d0 = addDays(todayISO(), 164), date = addDays(d0, 6 - dObj(d0).getDay()), out = {};
  const add = (s, id, d, tok) => { out[s + '/' + id] = { s, id, d, u: now, del: 0, tok: tok || null }; };
  const base = seedOf({ p1: 'Sofia', p2: 'James', date, cur: 'USD', l2: 'es' }); base.forEach(x => add(x.s, x.id, x.d));
  Object.assign(out['settings/main'].d, { start: addDays(date, -365), time: '16:00', venue: 'Casa Marisol', addr: '218 Harbor View Road, Santa Barbara, CA', rsvpBy: addDays(date, -40), budget: 42000, cost: 145, meals: 'Braised short rib | Costilla de res\nGrilled sea bass | Lubina a la parrilla\nWild mushroom risotto | Risotto de setas', dress: 'Cocktail. Bring a layer for the evening breeze. | Cóctel. Trae algo de abrigo para la brisa de la noche.', stay: 'Rooms are held at the Harbor Inn until May 1. Ask for the wedding block. | Hay habitaciones reservadas en el Harbor Inn hasta el 1 de mayo. Pregunta por el bloque de la boda.', travel: 'Free parking on site. A shuttle leaves the Harbor Inn at 3:15 pm. | Aparcamiento gratis en el lugar. Un autobús sale del Harbor Inn a las 15:15.', kids: 'Little ones are very welcome. | Los niños son más que bienvenidos.', door: 1, mis: 1 });
  Object.values(out).filter(x => x.s === 'check').forEach(x => { if (x.d.off > 158) x.d.done = 1; });
  const ev = [['e1', 'Welcome dinner', 'Cena de bienvenida', addDays(date, -1), '19:00', 'Harbor Inn terrace'], ['e2', 'Ceremony', 'Ceremonia', date, '16:00', 'Casa Marisol, garden'], ['e3', 'Reception', 'Recepción', date, '18:30', 'Casa Marisol, main hall'], ['e4', 'Farewell brunch', 'Brunch de despedida', addDays(date, 1), '10:30', 'Harbor Inn']];
  ev.forEach(e => add('event', e[0], { t: e[1], t2: e[2], date: e[3], time: e[4], place: e[5] }));
  ['Table 1', 'Table 2', 'Table 3', 'Table 4', 'Table 5', 'Table 6'].forEach((n, i) => add('table', 't' + (i + 1), { name: n, cap: 8 }));
  const m = ['Braised short rib', 'Grilled sea bass', 'Wild mushroom risotto'];
  const g = [['Rosa and Miguel Rivera', 'a', 2, 'y', 2, 'es', 't1', [0, 1], ''], ['Abuela Carmen', 'a', 1, 'y', 1, 'es', 't1', [1], 'No salt, please'], ['The Rivera cousins', 'a', 4, 'y', 4, 'es', 't2', [0, 0, 1, 2], 'One nut allergy'], ['Lucía Ortega', 'a', 2, 'm', 2, 'es', '', [], ''], ['Tío Andrés and family', 'a', 5, 'y', 4, 'es', 't2', [0, 0, 1, 1], ''], ['Valeria Santos', 'a', 1, 'y', 1, 'es', 't3', [2], 'Vegetarian'], ['Diego Morales', 'a', 2, '', 0, 'es', '', [], ''], ['Helen and Robert Bennett', 'b', 2, 'y', 2, 'en', 't1', [1, 0], ''], ['Grandpa Walter', 'b', 1, 'y', 1, 'en', 't1', [0], ''], ['Claire Bennett', 'b', 2, 'y', 2, 'en', 't3', [2, 2], 'Vegan (both)'], ['The Bennett cousins', 'b', 4, 'y', 3, 'en', 't4', [0, 1, 0], ''], ['Aunt Margaret', 'b', 1, 'n', 0, 'en', '', [], ''], ['Oliver Hughes', 'b', 2, 'y', 2, 'en', 't4', [0, 1], 'Gluten free'], ['Priya and Tom Walsh', '', 2, 'y', 2, 'en', 't3', [2, 1], ''], ['Hannah Kim', '', 1, 'y', 1, 'en', 't5', [1], ''], ['Marcus Lee', '', 2, '', 0, 'en', '', [], ''], ['Nora Feldman', '', 2, 'y', 2, 'en', 't5', [0, 1], 'Shellfish allergy'], ['Team from work', '', 6, 'y', 5, 'en', '', [0, 0, 1, 1, 2], '']];
  g.forEach((x, i) => { const d = { name: x[0], side: x[1], inv: x[2], gl: x[5], sent: now - 86400000 * 9 }; if (x[3]) { d.rsvp = x[3]; d.rc = x[4]; d.ml = x[7].map(j => m[j]); if (x[8]) d.al = x[8]; } if (x[6]) d.table = x[6]; if (i === 1) d.rm = '¡Los quiero mucho, mis niños!'; if (i === 9) d.rm = 'We can’t wait!'; if (i > 10 && d.rsvp === 'y') d.er = { e1: 0, e2: 1, e3: 1, e4: 0 }; add('guest', 'g' + pad(i), d, D + 'GUEST' + AB[i] + 'AA'); });
  const est = [9500, 11200, 4800, 3600, 900, 2100, 3400, 1900, 750, 1200, 500, 320, 650, 480, 0, 0], act = [9200, 0, 4650, 3100, 0, 2100, 0, 1800], paid = [4600, 2000, 1500, 3100, 0, 2100, 500, 600];
  est.forEach((e, i) => { const d = out['budget/b' + pad(i)].d; if (e) d.est = e; if (act[i]) d.act = act[i]; if (paid[i]) d.paid = paid[i]; });
  const td = todayISO();
  [['Venue deposit', 'Casa Marisol', 4600, -120, 'a', 1], ['Photographer deposit', 'Field & Frame', 1500, -70, '', 1], ['Catering deposit', 'Olive & Ember', 2000, -30, 'b', 1], ['DJ second payment', 'Low Tide Sound', 600, 9, '', 0], ['Florist deposit', 'Stem Studio', 900, 21, 'b', 0], ['Venue balance', 'Casa Marisol', 4600, 104, 'a', 0], ['Catering balance', 'Olive & Ember', 9200, 145, 'b', 0]].forEach((x, i) => add('pay', 'y' + i, { t: x[0], vendor: x[1], amt: x[2], due: addDays(td, x[3]), by: x[4], done: x[5] }));
  [['Casa Marisol', 'Venue', 9200, 'book'], ['Olive & Ember', 'Catering', 11200, 'book'], ['Field & Frame', 'Photographer', 4650, 'book'], ['Low Tide Sound', 'DJ', 1800, 'book'], ['Stem Studio', 'Florist', 3400, 'ask'], ['Paloma Trío', 'Ceremony music', 750, 'ask']].forEach((x, i) => add('vendor', 'v' + i, { name: x[0], kind: x[1], price: x[2], status: x[3], phone: '+1 805 555 01' + (10 + i) }));
  [['Dress fitting', 12, '11:00', 'Marlowe Bridal'], ['Menu tasting', 19, '18:00', 'Olive & Ember'], ['Meet Father Ruiz and Rev. Ellis', 26, '17:30', 'Video call']].forEach((x, i) => add('appt', 'a' + i, { t: x[0], date: addDays(td, x[1]), time: x[2], place: x[3] }));
  [['arras', 'Abuela Carmen brings the coins'], ['lazo', 'Tía Rosa and Tío Miguel'], ['quaich', 'Grandpa Walter’s cup'], ['hand', '']].forEach(x => add('trad', x[0], { on: 1, note: x[1] }));
  [['Isabel', 'Sister', 'h1', [['Bring the arras and the lazo', '15:00', 1], ['Pin the flowers on both families', '15:20', 0], ['Hand out the bilingual programs', '15:30', 0]]], ['Ben', 'Best man', 'h2', [['Rings in pocket', '15:30', 1], ['Tip envelopes for vendors', '21:30', 0]]]].forEach((h, i) => { add('helper', h[2], { name: h[0], role: h[1] }, D + 'HELPER' + AB[i] + 'A'); h[3].forEach((k, j) => add('task', 'k' + i + j, { t: k[0], time: k[1], done: k[2], helper: h[2] })); });
  [['Aisle runner', 'cer', 1, 60, 1], ['Programs in both languages', 'pap', 90, 3, 0], ['Welcome sign', 'pap', 1, 85, 1], ['Sugared almonds', 'fav', 90, 2, 0], ['Spare flats for dancing', 'rec', 12, 8, 0]].forEach((x, i) => add('shop', 's' + i, { t: x[0], room: x[1], qty: x[2], price: x[3], bought: x[4] }));
  [['Aunt Margaret', 'gift', 0, 'Hand-knit blanket', 1], ['The Rivera cousins', 'cash', 200, '', 0]].forEach((x, i) => add('gift', 'f' + i, { from: x[0], kind: x[1], amt: x[2], note: x[3], thanked: x[4] }));
  [['Carmen’s table', 6], ['Oliver', 5], ['Lucía', 3]].forEach((x, i) => add('mplayer', 'p' + i, { name: x[0], md: ['m00', 'm01', 'm02', 'm03', 'm04', 'm05'].slice(0, x[1]) }, D + 'PLAYER' + AB[i] + 'A'));
  return { w: { code: 'BS-DEMO', team: D + 'TEAMAAAA', door: D + 'DOORAAAA', mis: D + 'MSNSAAAA', end: dObj(date).getTime() + 93 * 864e5 }, rows: out };
}
const AB = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
function dbGet() { if (!DB) { DB = jparse(LS.get('bs_db')); if (!DB || !DB.rows) { DB = demoSeed(); dbPut(); } } else { const f = jparse(LS.get('bs_db')); if (f && f.rows) DB = f; } return DB; }
const dbPut = () => LS.set('bs_db', JSON.stringify(DB));
async function demoApi(m, p, data) {
  const db = dbGet(), R = db.rows, now = Date.now(), all = s => Object.values(R).filter(r => r.s === s && !r.del).map(r => Object.assign({ id: r.id }, r.d));
  const bad = (st, e) => { const er = new Error(e); er.status = st; er.j = {}; throw er; };
  const patch = (r, d) => { r.d = Object.assign({}, r.d); Object.keys(d).forEach(k => { if (d[k] === null) delete r.d[k]; else r.d[k] = d[k]; }); r.u = now; r.del = 0; return r; };
  const put = (s, id, d) => { const k = s + '/' + id; if (!R[k]) { let q = ''; for (let i = 0; i < 8; i++) q += AB[Math.floor(Math.random() * 24)]; R[k] = { s, id, d: {}, u: now, del: 0, tok: 'DEMODEMO' + q }; } return patch(R[k], d); };
  const st = (R['settings/main'] || { d: {} }).d, copyR = r => jparse(JSON.stringify(r));
  const tn = id => (id && R['table/' + id] && !R['table/' + id].del ? R['table/' + id].d.name : null);
  const u = new URL(p, location.origin), q = u.pathname; data = data ? jparse(JSON.stringify(data)) : null;
  if (q === '/api/all') { const since = +u.searchParams.get('since') || 0; return { w: db.w, items: Object.values(R).filter(r => r.u > since && (since || !r.del)).map(copyR), now }; }
  if (q === '/api/item' && m === 'PUT') { const r = put(data.s, data.id, data.d); dbPut(); return { item: copyR(r) }; }
  if (q === '/api/item') { const r = R[u.searchParams.get('s') + '/' + u.searchParams.get('id')]; if (r) { r.del = 1; r.u = now; } dbPut(); return { ok: 1 }; }
  if (q === '/api/bulk') { const o = data.items.map(x => copyR(put(data.s, x.id, x.d))); dbPut(); return { items: o }; }
  if (q === '/api/rotate' || q === '/api/wipe') return { tok: db.w[data && data.which] };
  const mt = q.match(/^\/api\/([ghtdm])\/(\w+)$/); if (!mt) bad(404, 'nf');
  const row = Object.values(R).find(r => r.tok === mt[2] && !r.del), tg = (md, id, on) => { md = (md || []).slice(); const i = md.indexOf(id); if (on && i < 0) md.push(id); if (!on && i >= 0) md.splice(i, 1); return md; };
  const board = () => all('guest').concat(all('mplayer')).filter(x => x.md && x.md.length).map(x => ({ name: x.name, n: x.md.length })).sort((a, b) => b.n - a.n);
  if (mt[1] === 'g') {
    if (!row) bad(404, 'nf');
    const evs = all('event').filter(e => invEv(row.d, e));
    if (data && data.rsvp) { const y = data.rsvp !== 'n', er = {}; if (data.er) evs.forEach(e => { er[e.id] = data.er[e.id] === 0 ? 0 : 1; }); patch(row, { rsvp: data.rsvp, rc: y ? data.rc : 0, rm: data.rm, al: y ? data.al : null, ml: y ? data.ml : null, nm: y ? (data.nm || []).join('\n').trim() || null : null, er, rt: now }); }
    if (data && data.mis) patch(row, { md: tg(row.d.md, data.mis, data.done) });
    if (data) dbPut(); const d = row.d;
    return copyR({ set: st, ev: evs, photo: R['photo/main'] && !R['photo/main'].del ? R['photo/main'].d.src : '', mis: st.mis ? all('mission') : null, g: { name: d.name, inv: d.inv || 1, rsvp: d.rsvp || null, rc: d.rc || 0, rm: d.rm || '', al: d.al || '', ml: d.ml || [], nm: d.nm || '', er: d.er || {}, gl: d.gl || '', md: d.md || [], table: tn(d.table) } });
  }
  if (mt[1] === 'h') { if (!row) bad(404, 'nf'); if (data && data.task) { patch(R['task/' + data.task], { done: data.done ? 1 : 0 }); dbPut(); } return copyR({ set: st, h: row.d, tasks: all('task').filter(x => x.helper === row.id), prog: all('program') }); }
  if (mt[1] === 't') { const hn = {}; all('helper').forEach(h => { hn[h.id] = h.name; }); return copyR({ set: st, prog: all('program'), tasks: all('task').map(x => ({ t: x.t, time: x.time, who: hn[x.helper] || '', done: x.done })) }); }
  if (mt[1] === 'd') {
    if (!st.door) bad(403, 'off');
    if (data) { const g = data.gt ? Object.values(R).find(r => r.tok === data.gt) : R['guest/' + data.gid]; if (!g) bad(404, 'nf'); const was = !!g.d.ci; patch(g, data.undo ? { ci: null, cc: null } : { ci: g.d.ci || now, cc: data.cc || g.d.cc || g.d.rc || g.d.inv || 1 }); dbPut(); return { g: { id: g.id, name: g.d.name, cc: g.d.cc || 0, inv: g.d.inv || 1, table: tn(g.d.table), already: was && !data.undo && !data.cc } }; }
    return copyR({ set: st, guests: all('guest').map(x => ({ id: x.id, name: x.name, side: x.side, inv: x.inv || 1, rsvp: x.rsvp || '', rc: x.rc || 0, table: tn(x.table) || '', ci: x.ci || 0, cc: x.cc || 0 })) });
  }
  if (!st.mis) bad(403, 'off');
  if (data) { let pl = Object.values(R).find(r => r.tok === data.pt); if (!pl) pl = put('mplayer', newId('p'), { name: data.name, md: [] }); if (data.mis) patch(pl, { md: tg(pl.d.md, data.mis, data.done) }); dbPut(); return copyR({ pt: pl.tok, name: pl.d.name, md: pl.d.md || [], board: board() }); }
  return copyR({ set: st, mis: all('mission'), board: board() });
}

/* ---------- small UI pieces ---------- */
let toastN = 0;
function toast(m) { const el = $('#toast'); if (!el) return; el.innerHTML = ''; const d = document.createElement('div'); d.textContent = m; el.appendChild(d); const n = ++toastN; setTimeout(() => { if (n === toastN) el.innerHTML = ''; }, 2600); }
async function copy(s) {
  try { await navigator.clipboard.writeText(s); }
  catch (e) { const ta = document.createElement('textarea'); ta.value = s; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e2) {} ta.remove(); }
  toast(t('copied'));
}
function download(name, data, type) {
  const u = URL.createObjectURL(new Blob([data], { type }));
  const a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(u); a.remove(); }, 3000);
}
const busy = (el, on) => { if (el) { el.disabled = !!on; el.style.opacity = on ? '.6' : ''; } };
function sure(el) {
  if (el.dataset.sure === '1') return true;
  el.dataset.sure = '1'; const o = el.innerHTML; el.textContent = t('sure');
  setTimeout(() => { if (el.isConnected) { el.dataset.sure = ''; el.innerHTML = o; } }, 3000);
  return false;
}
const stat = (b, s) => `<div class="stat"><b>${b}</b><span>${esc(s)}</span></div>`;
const bar = (a, b) => `<div class="bar"><i style="width:${b > 0 ? Math.max(0, Math.min(100, Math.round(a / b * 100))) : 0}%"></i></div>`;
const empty = k => `<div class="card list-empty">${esc(t(k || 'empty'))}</div>`;
function fold(k, label, fn) { return `<div class="grp" data-a="fold" data-k="${k}">${esc(label)} ${V.open[k] ? '▴' : '▾'}</div>` + (V.open[k] ? `<div class="card">${fn()}</div>` : ''); }
function row(s, x, f, b, sm, right) {
  const on = f && x[f];
  return `<div class="row${on ? ' dn' : ''}">${f ? `<button class="ck${on ? ' on' : ''}" data-a="ck" data-s="${s}" data-id="${esc(x.id)}" data-f="${f}" aria-label="✓"></button>` : ''}<div class="rm" data-a="edit" data-s="${s}" data-id="${esc(x.id)}"><b>${esc(b)}</b>${sm ? `<small>${esc(sm)}</small>` : ''}</div>${right || ''}</div>`;
}
function linkBox(url, rot, mk) {
  const msg = t(mk, { c: coupleTxt(set(), lang), l: url });
  return `<div class="qr">${qrSvg(url)}</div><div class="copy"><code>${esc(url)}</code><button class="ic" data-a="copy" data-v="${esc(url)}" aria-label="copy">${ic('copy')}</button></div><div class="btns"><a class="btn sm" href="https://wa.me/?text=${enc(msg)}" target="_blank" rel="noopener">WhatsApp</a><a class="btn sm ghost" href="${esc(url)}" target="_blank" rel="noopener">${t('openPage')}</a>${rot ? `<button class="btn sm ghost" data-a="rotate" data-w="${rot}">${ic('rot')} ${t('newLink')}</button>` : ''}</div>`;
}


/* the hero: a wedding photo with the couple's names */
const themeOf = st => (THEMES.some(x => x[0] === (st && st.theme)) ? st.theme : 'veil');
function hero(st, o) {
  const a = n1(st), b = n2(st), k = Math.max(a.length, b.length), z = k <= 7 ? 1 : k <= 11 ? .84 : k <= 16 ? .64 : .5;
  return `<section class="hero ${o.cls || ''}"><i class="ph${o.photo ? ' own' : ''}" style="background-image:url('${o.photo ? esc(o.photo) : '/img/' + themeOf(st) + '.jpg'}')"></i><div class="hx">${o.ki ? `<div class="ki">${o.ki}</div>` : ''}<div class="cn" style="--z:${z}"><span>${esc(a)}</span><span><em>&amp;</em>${esc(b)}</span></div>${o.big || ''}<div class="hd">${o.hd || ''}</div></div></section>`;
}

/* ---------- modal + forms ---------- */
let MD = null;
function openModal(html, ctx) {
  MD = ctx || {};
  $('#modal').innerHTML = `<div class="bg" data-a="bgclose"><div class="sheet" role="dialog" aria-modal="true">${html}</div></div>`;
  document.body.style.overflow = 'hidden';
  if (!('ontouchstart' in window)) { const f = $('#modal input:not([type=checkbox]),#modal textarea'); if (f) f.focus(); }
}
function closeModal() { const m = $('#modal'); if (m) m.innerHTML = ''; document.body.style.overflow = ''; MD = null; }
function fld(f, v) {
  v = v == null ? '' : v; let inp;
  if (f.type === 'multi') { const os = f.opts(); if (!os.length) return ''; const on = Array.isArray(v) ? v : os.map(o => o[0]); return `<fieldset class="f"><legend>${esc(t(f.l))}</legend>${os.map(o => `<label class="mc"><input type="checkbox" data-m="${f.k}" value="${esc(o[0])}"${on.indexOf(o[0]) >= 0 ? ' checked' : ''}> ${esc(o[1])}</label>`).join('')}</fieldset>`; }
  if (f.type === 'area') inp = `<textarea name="${f.k}" dir="auto" maxlength="${f.max || 1000}">${esc(v)}</textarea>`;
  else if (f.type === 'sel') { const os = typeof f.opts === 'function' ? f.opts() : f.opts; inp = `<select name="${f.k}">${os.map(o => `<option value="${esc(o[0])}"${String(v) === String(o[0]) ? ' selected' : ''}>${esc(o[1])}</option>`).join('')}</select>`; }
  else {
    const ty = { date: 'date', time: 'time', tel: 'tel', url: 'url' }[f.type] || 'text';
    const ltr = f.ltr || /^(tel|url|num|date|time)$/.test(f.type || '');
    inp = `<input name="${f.k}" type="${ty}" value="${esc(v)}"${f.type === 'num' ? ' inputmode="decimal"' : ''}${f.type === 'date' ? ` data-h="1" data-ht="${esc(f.hint ? t(f.hint) : '')}"` : ''} dir="${ltr ? 'ltr' : 'auto'}" maxlength="${f.max || 200}" autocomplete="off">`;
  }
  const hint = f.type === 'date' ? `<div class="hint">${esc(v ? fmtDual(v) : (f.hint ? t(f.hint) : ''))}</div>` : f.hint ? `<div class="hint">${esc(t(f.hint))}</div>` : '';
  return `<label class="f"><span>${esc(t(f.l || 'f_' + f.k))}</span>${inp}${hint}</label>`;
}
function collect(root, fs) {
  const o = {};
  fs.forEach(f => {
    if (f.type === 'multi') { const all = $$(`[data-m="${f.k}"]`, root); if (all.length) { const on = all.filter(i => i.checked).map(i => i.value); o[f.k] = on.length === all.length ? null : on; } return; }
    const el = root.querySelector(`[name="${f.k}"]`); if (!el) return; let v = el.value.trim(); if (f.type === 'num') v = num(v); else if (v === '') v = null; o[f.k] = v;
  });
  return o;
}
const tableOpts = () => [['', t('noTable')]].concat(items('table').sort((a, b) => String(a.name).localeCompare(String(b.name), 'en', { numeric: true })).map(x => [x.id, x.name]));
const helperOpts = () => [['', t('noHelperOpt')]].concat(items('helper').sort(byName).map(x => [x.id, x.name]));
const l2Opts = () => [['', t('l2none')]].concat(LANGS().slice(1));
const SETF = [
  { k: 'p1', l: 'p1' }, { k: 'p2', l: 'p2' }, { k: 'date', l: 'wdate', type: 'date' }, { k: 'time', l: 'wtime', type: 'time' }, { k: 'venue', l: 'venue' }, { k: 'addr', l: 'addr' },
  { k: 'map', l: 'mapLink', type: 'url', hint: 'mapHint', max: 600 }, { k: 'cur', l: 'cur', type: 'sel', opts: curOpts }, { k: 'budget', l: 'totalBudget', type: 'num' }, { k: 'cost', l: 'perHead', type: 'num', hint: 'perHeadHint' }
];
const INFF = [
  { k: 'l2', l: 'l2', type: 'sel', opts: l2Opts, hint: 'l2Hint' }, { k: 'rsvpBy', l: 'rsvpBy', type: 'date' }, { k: 'msg', l: 'msg1', type: 'area', max: 600 }, { k: 'msg2', l: 'msg2', type: 'area', max: 600, hint: 'msg2Hint' },
  { k: 'dress', l: 'dress', type: 'area', max: 800, hint: 'infHint' }, { k: 'stay', l: 'stay', type: 'area', max: 1200, hint: 'infHint' }, { k: 'travel', l: 'travel', type: 'area', max: 1200, hint: 'infHint' }, { k: 'kids', l: 'kids', type: 'area', max: 600, hint: 'infHint' }, { k: 'reg', l: 'registry', type: 'url', hint: 'regHint', max: 600 }
];
const CFG = {
  check: { n: 's_check', p: 'c', req: 't', f: [{ k: 't', l: 'f_title' }, { k: 'due', l: 'f_due', type: 'date', hint: 'dueHint' }, { k: 'note', l: 'f_note', type: 'area' }] },
  appt: { n: 's_appt', p: 'a', req: 't', f: [{ k: 't', l: 'f_title' }, { k: 'date', l: 'f_date', type: 'date' }, { k: 'time', l: 'f_time', type: 'time' }, { k: 'place', l: 'f_place' }, { k: 'note', l: 'f_note', type: 'area' }] },
  list: { n: 's_list2', p: 'l', req: 't', f: [{ k: 't', l: 'f_item' }, { k: 'l', l: 'f_list', type: 'sel', opts: () => LISTS.map(x => [x[0], x[1]]), def: () => V.lst }, { k: 'note', l: 'f_note', type: 'area' }] },
  trad: { n: 's_trad', p: 'x', f: [{ k: 't', l: 'f_trad' }, { k: 'who', l: 'f_who' }, { k: 'note', l: 'f_note', type: 'area' }] },
  budget: { n: 's_budget', p: 'b', tk: 'cat', req: 'cat', f: [{ k: 'cat', l: 'f_cat' }, { k: 'est', l: 'f_est', type: 'num' }, { k: 'act', l: 'f_act', type: 'num' }, { k: 'paid', l: 'f_paid', type: 'num' }, { k: 'note', l: 'f_note', type: 'area' }] },
  pay: { n: 's_pay', p: 'y', req: 't', f: [{ k: 't', l: 'f_title' }, { k: 'vendor', l: 'f_vendor' }, { k: 'amt', l: 'f_amt2', type: 'num' }, { k: 'due', l: 'f_due', type: 'date' }, { k: 'by', l: 'f_by', type: 'sel', opts: byOpts }, { k: 'note', l: 'f_note', type: 'area' }] },
  vendor: { n: 's_vendor', p: 'v', req: 'name', f: [{ k: 'name', l: 'f_name' }, { k: 'kind', l: 'f_kind' }, { k: 'phone', l: 'f_phone', type: 'tel' }, { k: 'price', l: 'f_price', type: 'num' }, { k: 'paid', l: 'f_paid', type: 'num' },
    { k: 'status', l: 'f_status', type: 'sel', opts: () => [['ask', t('st_ask')], ['book', t('st_book')], ['paid', t('st_paid')]] }, { k: 'note', l: 'f_note', type: 'area' }] },
  shop: { n: 's_shop', p: 's', req: 't', f: [{ k: 't', l: 'f_item' }, { k: 'room', l: 'f_room', type: 'sel', opts: () => ROOMS }, { k: 'qty', l: 'f_qty', type: 'num' }, { k: 'price', l: 'f_price', type: 'num' }, { k: 'note', l: 'f_note', type: 'area' }] },
  gift: { n: 's_gift', p: 'f', req: 'from', f: [{ k: 'from', l: 'f_from' }, { k: 'kind', l: 'f_gkind', type: 'sel', opts: () => [['gift', t('g_gift')], ['cash', t('g_cash')], ['gold', t('g_gold')]] }, { k: 'amt', l: 'f_amt', type: 'num' }, { k: 'phone', l: 'f_phone', type: 'tel' }, { k: 'note', l: 'f_note', type: 'area' }] },
  guest: { n: 's_guest', p: 'g', req: 'name', f: [{ k: 'name', l: 'f_name' }, { k: 'phone', l: 'f_phone', type: 'tel', hint: 'phoneHint' }, { k: 'inv', l: 'f_inv', type: 'num', def: 1 },
    { k: 'side', l: 'f_side', type: 'sel', opts: sideOpts }, { k: 'gl', l: 'f_gl', type: 'sel', opts: LANGS, def: 'en' }, { k: 'ev', l: 'f_ev', type: 'multi', opts: () => items('event').sort(byDT).map(e => [e.id, e.t]) },
    { k: 'table', l: 'f_table', type: 'sel', opts: tableOpts }, { k: 'rsvp', l: 'f_rsvp', type: 'sel', opts: () => [['', t('r_none')], ['y', t('r_y')], ['n', t('r_n')], ['m', t('r_m')]] },
    { k: 'rc', l: 'f_rc', type: 'num' }, { k: 'nm', l: 'f_nm', type: 'area', hint: 'f_nmh' }, { k: 'al', l: 'f_al' }, { k: 'note', l: 'f_note', type: 'area' }] },
  table: { n: 's_table', p: 't', req: 'name', f: [{ k: 'name', l: 'f_tname' }, { k: 'cap', l: 'f_cap', type: 'num', def: 8 }, { k: 'note', l: 'f_note' }] },
  event: { n: 's_event', p: 'e', req: 't', f: [{ k: 't', l: 'f_en' }, { k: 't2', l: 'f_t2', hint: 'f_t2h' }, { k: 'date', l: 'f_date', type: 'date', def: () => set().date }, { k: 'time', l: 'f_time', type: 'time' }, { k: 'place', l: 'f_place' }] },
  program: { n: 's_prog', p: 'p', req: 't', f: [{ k: 'time', l: 'f_time', type: 'time' }, { k: 't', l: 'f_title' }, { k: 'who', l: 'f_who' }, { k: 'note', l: 'f_note', type: 'area' }] },
  helper: { n: 's_helper', p: 'h', req: 'name', f: [{ k: 'name', l: 'f_name' }, { k: 'role', l: 'f_role' }, { k: 'phone', l: 'f_phone', type: 'tel', hint: 'phoneHint' }] },
  task: { n: 's_task', p: 'k', req: 't', f: [{ k: 't', l: 'f_task' }, { k: 'time', l: 'f_time', type: 'time' }, { k: 'helper', l: 'f_helper', type: 'sel', opts: helperOpts }] },
  mission: { n: 's_mission', p: 'm', req: 't', f: [{ k: 't', l: 'f_mission' }] },
  settings: { n: 'settings', del: false, f: SETF },
  info: { n: 's_info', del: false, sec: 'settings', f: INFF },
  meals: { n: 's_meal', del: false, sec: 'settings', f: [{ k: 'meals', l: 'mealSet', type: 'area', hint: 'mealHelp', max: 800 }] },
  album: { n: 's_mis', del: false, sec: 'settings', f: [{ k: 'album', l: 'album', type: 'url', hint: 'albumHint', max: 600 }] }
};
const tradDef = id => TRAD.find(x => x[0] === id);
function editItem(s, id, pre) {
  const C = CFG[s]; if (!C) return; const sec = C.sec || s;
  let x = id ? (S.it[sec] || {})[id] : null;
  if (id && !x) { if (sec === 'trad' || sec === 'settings') x = { id }; else return; }
  const vals = {}, F = sec === 'trad' && tradDef(id) ? C.f.slice(1) : C.f;
  F.forEach(f => { vals[f.k] = x ? x[f.k] : (pre && pre[f.k] != null ? pre[f.k] : (typeof f.def === 'function' ? f.def() : f.def)); });
  const head = sec === 'trad' && tradDef(id) ? tradDef(id)[1] : s === 'settings' ? t('wInfo') : C.sec ? t(C.n) : t(id ? 'edit' : 'add') + ' · ' + t(C.n);
  openModal(`<h3 class="h">${esc(head)}</h3>${F.map(f => fld(f, vals[f.k])).join('')}<div class="btns"><button class="btn" data-a="fsave">${t('save')}</button><button class="btn ghost" data-a="close">${t('cancel')}</button>${id && C.del !== false && !(sec === 'trad' && tradDef(id)) ? `<button class="btn ghost red" data-a="fdel" style="margin-inline-start:auto">${t('del')}</button>` : ''}</div>`, { s: sec, id, x, C: Object.assign({}, C, { f: F }) });
}

/* ---------- owner screens ---------- */
const TABS = [['home', 't_home', 'home'], ['tasks', 't_tasks', 'tasks'], ['guests', 't_guests', 'guests'], ['money', 't_money', 'money'], ['day', 't_day', 'day']];
const SUBS = {
  tasks: [['check', 's_check'], ['appt', 's_appt'], ['lists', 's_list2'], ['trad', 's_trad']],
  guests: [['list', 's_list'], ['tables', 's_tables'], ['meal', 's_meal'], ['info', 's_info'], ['door', 's_door']],
  money: [['budget', 's_budget'], ['pay', 's_pay'], ['vendor', 's_vendor'], ['shop', 's_shop'], ['gift', 's_gift']],
  day: [['event', 's_event'], ['prog', 's_prog'], ['help', 's_help'], ['mis', 's_mis']]
};
const FAB = { check: 'check', appt: 'appt', lists: 'list', trad: 'trad', list: 'guest', tables: 'table', budget: 'budget', pay: 'pay', vendor: 'vendor', shop: 'shop', gift: 'gift', event: 'event', prog: 'program', help: 'helper', mis: 'mission' };
function viewKey() {
  if (V.tab === 'home' || V.tab === 'settings') return V.tab;
  if (!SUBS[V.tab]) { V.tab = 'home'; return 'home'; }
  const s = V.sub[V.tab];
  return SUBS[V.tab].some(x => x[0] === s) ? s : SUBS[V.tab][0][0];
}
function topBar() {
  const st = set(); const n = isISO(st.date) ? diffDays(st.date) : null;
  const sub = isISO(st.date) ? fmtD(st.date) + (n > 0 ? ' · ' + t('inDays', { n: N(n) }) : '') : t('tagline');
  return `<header class="top"><div class="brand" data-a="tab" data-t="home">${ic('heart')}<div><div class="names">${namesH(st)}</div><small>${esc(sub)}</small></div></div><button class="ic" data-a="tab" data-t="settings" aria-label="${esc(t('settings'))}">${ic('gear')}</button></header>`;
}
const subsBar = () => { const cur = viewKey(); return `<nav class="subs">${SUBS[V.tab].map(([k, l]) => `<button class="${cur === k ? 'on' : ''}" data-a="sub" data-t="${k}">${t(l)}</button>`).join('')}</nav>`; };
const tabBar = () => `<nav class="tabbar">${TABS.map(([k, l, i]) => `<button class="${V.tab === k ? 'on' : ''}" data-a="tab" data-t="${k}">${ic(i)}<span>${t(l)}</span></button>`).join('')}</nav>`;
function softRender() { const a = document.activeElement; if (a && app.contains(a) && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) { S.dirty = 1; return; } render(); }
function sideBar() {
  const cur = viewKey();
  return `<aside class="side"><div class="slogo">${ic('heart')}<b>Both Sides</b></div><button class="${V.tab === 'home' ? 'on' : ''}" data-a="tab" data-t="home">${ic('home')} ${t('t_home')}</button>${Object.keys(SUBS).map(k => `<div class="sg">${t('t_' + k)}</div>${SUBS[k].map(s => `<button class="${V.tab === k && cur === s[0] ? 'on' : ''}" data-a="go" data-t="${k}" data-s="${s[0]}">${t(s[1])}</button>`).join('')}`).join('')}<div class="sg"></div><button class="${V.tab === 'settings' ? 'on' : ''}" data-a="tab" data-t="settings">${ic('gear')} ${t('settings')}</button></aside>`;
}
const demoBar = () => (DEMO ? `<div class="demo"><span>${t('demoBar')}</span><button data-a="dreset">${t('demoReset')}</button><a href="${SHOP}" target="_blank" rel="noopener">${t('demoGet')}</a></div>` : '');
const applyTheme = st => { document.documentElement.dataset.th = themeOf(st); };
function render() {
  S.dirty = 0;
  if (P.kind) { if (P.render) { applyTheme(P.d && P.d.set); P.render(); } return; }
  document.body.className = '';
  if (!S.key || V.w === 'show') return renderWelcome();
  if (S.exp) return renderExpired();
  if (!S.w) { app.innerHTML = '<div class="boot"></div>'; return; }
  applyTheme(set()); document.body.className = 'own';
  const vk = viewKey(); const fs = FAB[vk];
  app.innerHTML = demoBar() + sideBar() + `<div class="col">${topBar()}${SUBS[V.tab] ? subsBar() : ''}<main class="wrap v-${vk}"><h1 class="vt">${vk === 'home' ? '' : t(vk === 'settings' ? 'settings' : (SUBS[V.tab].find(x => x[0] === vk) || [])[1])}</h1>${(VIEWS[vk] || vHome)()}</main></div>` + (fs ? `<button class="fab" data-a="add" data-s="${fs}" aria-label="${esc(t('add'))}">+</button>` : '') + tabBar();
  $$('.subs .on').forEach(b => { const p = b.parentNode; p.scrollLeft = b.offsetLeft - p.offsetLeft - 60; });
}

const chRow = x => { const d = dueOf(x); return row('check', x, 'done', title(x), [d ? fmtD(d) + (x.done || diffDays(d) < 0 ? '' : ' · ' + rel(d)) : '', x.note].filter(Boolean).join(' · ')); };
const apRow = x => row('appt', x, 'done', title(x), [isISO(x.date) ? fmtD(x.date) + (x.time ? ' · ' + T5(x.time) : '') + ' · ' + rel(x.date) : '', x.place].filter(Boolean).join(' · '));
const payRow = x => { const n = isISO(x.due) ? diffDays(x.due) : null; return row('pay', x, 'done', x.t, [x.vendor, isISO(x.due) ? fmtD(x.due) + (x.done ? '' : ' · ' + (n < 0 ? t('overdue') : rel(x.due))) : '', byTxt(x.by)].filter(Boolean).join(' · '), `<span class="amt${!x.done && n !== null && n < 0 ? ' red' : ''}">${M(x.amt)}</span>`); };

function vHome() {
  const st = set(), n = isISO(st.date) ? diffDays(st.date) : null;
  const ch = items('check'), dn = ch.filter(x => x.done).length, gs = items('guest'), g = gst(gs), plan = sum(items('budget'), x => x.act || x.est || 0);
  const mine = S.it.photo && S.it.photo.main && S.it.photo.main.src;
  let h = endBanner() + hero(st, { cls: 'hm', photo: mine, big: n === null ? '' : `<div class="cd">${n === 0 ? '' : `<b>${N(Math.abs(n))}</b>`}<span>${esc(t(n > 0 ? 'daysLeft' : n === 0 ? 'isToday' : 'daysPast'))}</span></div>`, hd: n !== null ? `<span>${esc(fmtD(st.date, 1))}${st.time ? ' · ' + T5(st.time) : ''}</span>${st.venue ? `<span>${esc(st.venue)}</span>` : ''}` : `<span>${t('noDate')}</span><button class="btn sm lt" data-a="edit" data-s="settings" data-id="main">${t('setDate')}</button>` });
  h += `<div class="stats">${stat(N(dn) + ' / ' + N(ch.length), t('s_check'))}${stat(N(g.yp) + ' / ' + N(g.inv), t('comingOfInvited'))}${stat(st.budget ? t('pct', { n: N(Math.round(plan / st.budget * 100)) }) : M(plan), t(st.budget ? 'budgetUsed' : 'planned'))}</div><div class="grid2"><div>`;
  const nx = ch.filter(x => !x.done).map(x => [x, dueOf(x) || '9999-12-31']).sort((a, b) => (a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0)).slice(0, 5).map(a => a[0]);
  h += `<h2 class="grp">${t('nextUp')}</h2><div class="card">${nx.length ? nx.map(chRow).join('') : `<div class="list-empty">${t('allDone')}</div>`}<div class="btns"><button class="btn sm ghost" data-a="go" data-t="tasks" data-s="check">${t('seeAll')}</button></div></div>`;
  const ap = items('appt').filter(x => !x.done && isISO(x.date) && x.date >= todayISO()).sort(byDT).slice(0, 3);
  if (ap.length) h += `<h2 class="grp">${t('upAppt')}</h2><div class="card">${ap.map(apRow).join('')}</div>`;
  h += '</div><div>';
  const py = items('pay').filter(x => !x.done && isISO(x.due) && diffDays(x.due) <= 30).sort((a, b) => (a.due < b.due ? -1 : 1));
  if (py.length) h += `<h2 class="grp">${t('dueSoon')}</h2><div class="card">${py.map(payRow).join('')}</div>`;
  const ev = items('event').sort(byDT);
  if (ev.length) h += `<h2 class="grp">${t('s_event')}</h2><div class="card">${ev.map(evRow).join('')}</div>`;
  if (gs.length && g.nr) h += `<div class="card"><div class="sw"><div><b>${esc(t('noReplyN', { n: N(g.nr) }))}</b>${st.cost ? `<div class="tiny">${esc(t('emptySeat', { n: N(g.nrp), m: M(g.nrp * st.cost) }))}</div>` : ''}</div><button class="btn sm" data-a="go" data-t="guests" data-s="list" data-f="nr">${t('remind')}</button></div></div>`;
  const qk = [['guests', 'list', 'send', 'sendInv'], ['guests', 'tables', 'guests', 's_tables'], ['tasks', 'trad', 'heart', 's_trad'], ['day', 'prog', 'day', 's_prog'], ['guests', 'door', 'door', 's_door']];
  return h + `<h2 class="grp">${t('quick')}</h2><div class="btns">${qk.map(q => `<button class="btn sm ghost" data-a="go" data-t="${q[0]}" data-s="${q[1]}">${ic(q[2])} ${t(q[3])}</button>`).join('')}</div></div></div>`;
}
function vCheck() {
  const xs = items('check'), done = xs.filter(x => x.done);
  const G = { od: [], wk: [], mo: [], lt: [], nd: [] };
  xs.filter(x => !x.done).map(x => [x, dueOf(x)]).sort((a, b) => ((a[1] || '9999') < (b[1] || '9999') ? -1 : (a[1] || '9999') > (b[1] || '9999') ? 1 : byId(a[0], b[0])))
    .forEach(([x, d]) => { if (!d) G.nd.push(x); else { const n = diffDays(d); G[n < 0 ? 'od' : n <= 7 ? 'wk' : n <= 31 ? 'mo' : 'lt'].push(x); } });
  let h = `<div class="card"><div class="sw"><div><b>${N(done.length)} / ${N(xs.length)}</b> <span class="mute">${t('doneOf')}</span></div><button class="btn sm ghost" data-a="ics">${ic('cal')} ${t('toCal')}</button></div>${bar(done.length, xs.length)}${isISO(set().date) ? '' : `<div class="tiny">${t('needDate')}</div>`}</div>`;
  [['od', 'g_od', 1], ['wk', 'g_wk'], ['mo', 'g_mo'], ['lt', 'g_lt'], ['nd', 'g_nd']].forEach(([k, l, red]) => {
    if (G[k].length) h += `<div class="grp${red ? ' red' : ''}">${t(l)} · ${N(G[k].length)}</div><div class="card">${G[k].map(chRow).join('')}</div>`;
  });
  if (done.length) h += fold('cdone', t('g_done') + ' · ' + N(done.length), () => done.sort(byId).map(chRow).join(''));
  if (!xs.length) h += empty();
  return h;
}
function vAppt() {
  const xs = items('appt').sort(byDT), td = todayISO();
  const up = xs.filter(x => !isISO(x.date) || x.date >= td), past = xs.filter(x => isISO(x.date) && x.date < td);
  let h = `<div class="tools"><button class="btn sm ghost" data-a="ics">${ic('cal')} ${t('toCal')}</button></div>`;
  h += up.length ? `<div class="card">${up.map(apRow).join('')}</div>` : empty('emptyAppt');
  if (past.length) h += fold('apast', t('g_past') + ' · ' + N(past.length), () => past.map(apRow).join(''));
  return h;
}
function vLists() {
  const xs = items('list').filter(x => (x.l || 'ideas') === V.lst).sort(byId), d = xs.filter(x => x.done).length;
  return `<nav class="subs in">${LISTS.map(l => `<button class="${V.lst === l[0] ? 'on' : ''}" data-a="lst" data-v="${l[0]}">${esc(l[1])}</button>`).join('')}</nav>` + (xs.length ? `<div class="card"><b>${N(d)} / ${N(xs.length)}</b>${bar(d, xs.length)}${xs.map(x => row('list', x, 'done', x.t, x.note)).join('')}</div>` : empty());
}
function vTrad() {
  const box = S.it.trad || {}, prog = items('program'), own = items('trad').filter(x => !tradDef(x.id));
  const all = TRAD.map(d => Object.assign({ id: d[0], _t: d[1], _c: d[2], _m: d[3] }, box[d[0]] || {})).concat(own.map(x => Object.assign({ _t: x.t || '', _c: '', _m: '' }, x)));
  const on = all.filter(x => x.on || !tradDef(x.id)), off = all.filter(x => !x.on && tradDef(x.id));
  const r = x => { const has = prog.some(p => p.tr === x.id); return `<div class="row tr"><button class="ck${x.on || !tradDef(x.id) ? ' on' : ''}" data-a="ck" data-s="trad" data-id="${esc(x.id)}" data-f="on" aria-label="✓"></button><div class="rm" data-a="edit" data-s="trad" data-id="${esc(x.id)}"><b>${esc(x._t)}</b><small>${esc([x._c, x._m].filter(Boolean).join(' · '))}</small>${x.who || x.note ? `<small class="nt">${esc([x.who, x.note].filter(Boolean).join(' · '))}</small>` : ''}</div>${x.on || !tradDef(x.id) ? (has ? `<span class="chip gold">${t('inSched')}</span>` : `<button class="btn sm ghost" data-a="tsched" data-id="${esc(x.id)}">${t('toSched')}</button>`) : ''}</div>`; };
  return `<p class="lead">${t('tradIntro')}</p>${on.length ? `<div class="grp">${N(on.length)} ${t('picked')}</div><div class="card">${on.map(r).join('')}</div>` : ''}<div class="card">${off.map(r).join('')}</div>`;
}

const GF = [['all'], ['y', 'r_y'], ['m', 'r_m'], ['n', 'r_n'], ['nr', 'r_none'], ['ns', 'notSent'], ['a'], ['b']];
const GFF = { y: x => x.rsvp === 'y', n: x => x.rsvp === 'n', m: x => x.rsvp === 'm', nr: x => !x.rsvp, ns: x => !x.sent && !x.rsvp, a: x => x.side === 'a', b: x => x.side === 'b' };
function vGuests() {
  const gs = items('guest'), g = gst(gs), st = set();
  let h = `<div class="card"><div class="stats">${stat(N(g.inv), t('invitedP'))}${stat(N(g.yp), t('r_y'))}${stat(N(g.mp), t('r_m'))}${stat(N(g.no), t('r_n'))}${stat(N(g.nrp), t('r_none'))}</div><p class="tiny">${esc(t('finalCount', { a: N(g.yp), b: N(g.yp + g.mp) }))}</p>`;
  if (st.cost && g.nrp) h += `<p class="tiny">${esc(t('emptySeat', { n: N(g.nrp), m: M(g.nrp * st.cost) }))}</p>`;
  h += `</div><div class="tools"><input id="gq" type="search" placeholder="${esc(t('search'))}" value="${esc(V.q)}" autocomplete="off"><button class="btn sm ghost" data-a="imp">${ic('up')} ${t('import')}</button><button class="btn sm ghost" data-a="csv">${ic('down')} ${t('export')}</button><button class="btn sm ghost" data-a="suite">${ic('print')} ${t('suiteB')}</button></div>`;
  h += `<nav class="subs in">${GF.map(([k, l]) => { const c = k === 'all' ? gs.length : gs.filter(GFF[k]).length; return `<button class="${V.f === k ? 'on' : ''}" data-a="gf" data-v="${k}">${k === 'all' ? t('f_all') : l ? t(l) : esc(sideTxt(k))} ${N(c)}</button>`; }).join('')}</nav>`;
  return h + `<div id="glist">${guestList()}</div>`;
}
function guestList() {
  const all = items('guest'); const q = norm2(V.q);
  let gs = all.filter(GFF[V.f] || (() => true));
  if (q) gs = gs.filter(x => norm2([x.name, x.phone, x.note, x.rm, x.al].join(' ')).indexOf(q) >= 0);
  if (!gs.length) return empty(all.length ? 'noMatch' : 'emptyGuests');
  return `<div class="card">${gs.sort(byName).map(gRow).join('')}</div>`;
}
function gRow(x) {
  const tb = x.table && S.it.table && S.it.table[x.table];
  const sm = [t('nPeople', { n: N(x.inv || 1) }), x.gl && x.gl !== 'en' ? LNAMES[x.gl] : '', tb ? tb.name : '', x.al ? '⚠ ' + x.al : ''].filter(Boolean).join(' · ');
  const chip = x.rsvp ? `<span class="chip ${x.rsvp}">${t('r_' + x.rsvp)}${x.rsvp !== 'n' && x.rc ? ' ' + N(x.rc) : ''}</span>` : `<span class="chip${x.sent ? ' gold' : ''}">${t(x.sent ? 'sent' : 'notSent')}</span>`;
  return `<div class="row"><i class="sd ${x.side || 'o'}" title="${esc(sideTxt(x.side))}"></i><div class="rm" data-a="edit" data-s="guest" data-id="${esc(x.id)}"><b>${esc(x.name || '—')}</b><small>${esc(sm)}</small>${x.rm ? `<small class="nt" dir="auto">“${esc(x.rm)}”</small>` : ''}</div>${chip}<button class="ic" data-a="send" data-id="${esc(x.id)}" aria-label="${esc(t('send'))}">${ic('send')}</button></div>`;
}
function sendSheet(id) {
  const g = (S.it.guest || {})[id]; if (!g) return;
  if (!g._tok) { toast(t('wait')); sync(); return; }
  const url = location.origin + '/i/' + g._tok, gl = okL(g.gl);
  const msg = tl(gl, g.sent && !g.rsvp ? 'remindMsg' : 'inviteMsg', { n: g.name || '', c: coupleTxt(set()), l: url });
  openModal(`<h3 class="h">${esc(t('sendTo', { n: g.name }))}</h3><p class="tiny">${esc(LNAMES[gl])}</p><textarea id="smsg" dir="auto" style="min-height:150px">${esc(msg)}</textarea><div class="choice" style="margin-top:12px"><a class="btn" data-a="share" data-via="wa" data-id="${esc(id)}" href="#" target="_blank" rel="noopener">WhatsApp</a><a class="btn ghost" data-a="share" data-via="sms" data-id="${esc(id)}" href="#">Text message</a><a class="btn ghost" data-a="share" data-via="em" data-id="${esc(id)}" href="#">Email</a><button class="btn ghost" data-a="copysent">${ic('copy')} ${t('copyText')}</button><a class="btn ghost" href="${esc(url)}" target="_blank" rel="noopener">${t('openPage')}</a></div><div class="btns"><button class="btn ghost" data-a="close">${t('close')}</button></div>`, { id, url, msg });
}
function markSent(id) { const g = (S.it.guest || {})[id]; if (g && !g.sent) save('guest', id, { sent: Date.now() }); }
function parseImp(txt) {
  return String(txt || '').split(/\r?\n/).map(l => l.trim()).filter(Boolean).map(l => {
    const p = l.split(/\t|,|،|;|؛/).map(s => s.trim()).filter(Boolean); const o = { name: (p[0] || '').slice(0, 80) };
    p.slice(1).forEach(s => { const d = toLatin(s).replace(/\D/g, ''); if (d.length >= 6) o.phone = s.slice(0, 30); else if (d && d.length <= 2 && +d > 0) o.inv = Math.min(50, +d); });
    return o;
  }).filter(o => o.name && !/^(name|نام)$/i.test(o.name));
}
function tblSvg(n, c) { c = Math.max(1, Math.min(24, c || 8)); let s = ''; for (let i = 0; i < c; i++) { const a = i / c * Math.PI * 2 - Math.PI / 2; s += `<circle cx="${(50 + 40 * Math.cos(a)).toFixed(1)}" cy="${(50 + 40 * Math.sin(a)).toFixed(1)}" r="${c > 14 ? 4 : 6}" class="${i < n ? 's1' : 's0'}"/>`; } return `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="28" class="tt"/>${s}</svg>`; }
const tblSort = (a, b) => String(a.name).localeCompare(String(b.name), 'en', { numeric: true });
function vTables() {
  const tbs = items('table').sort(tblSort), gs = items('guest'), TB = S.it.table || {}, used = {};
  gs.forEach(g => { if (g.table && TB[g.table]) used[g.table] = (used[g.table] || 0) + seat(g); });
  const un = gs.filter(g => g.rsvp !== 'n' && !(g.table && TB[g.table])).sort(byName);
  let h = `<div class="card"><div class="stats">${stat(N(tbs.length), t('nTables'))}${stat(N(sum(tbs, x => x.cap || 0)), t('seats'))}${stat(N(sum(Object.keys(used), k => used[k])), t('seated'))}${stat(N(sum(un, seat)), t('unseated'))}</div><div class="btns"><button class="btn sm ghost" data-a="tblmany">${t('addMany')}</button><button class="btn sm ghost" data-a="print" data-w="seat">${ic('print')} ${t('printSeat')}</button></div></div>`;
  if (!tbs.length) return h + empty('emptyTables');
  if (un.length) h += `<div class="card tray" data-drop=""><b>${t('tray')}</b><p class="tiny">${t('seatHelp')}</p><div class="chips">${un.map(gChip).join('')}</div></div>`;
  return h + `<div class="tbl">${tbs.map(x => { const n = used[x.id] || 0, c = x.cap || 0, mine = gs.filter(g => g.table === x.id).sort(byName); return `<div class="tcard${c && n > c ? ' over' : ''}" data-a="tbl" data-id="${esc(x.id)}" data-drop="${esc(x.id)}">${tblSvg(n, c)}<div class="tn"><b>${esc(x.name)}</b><span>${N(n)} / ${N(c)}</span></div><div class="chips">${mine.map(gChip).join('')}</div></div>`; }).join('')}</div>`;
}
const gChip = g => `<span class="gch ${g.side || 'o'}" draggable="true" data-g="${esc(g.id)}">${esc(g.name)}${seat(g) > 1 ? ' <i>' + N(seat(g)) + '</i>' : ''}</span>`;
function tableSheet(id) {
  const TB = S.it.table || {}, x = TB[id]; if (!x) return;
  const gs = items('guest').filter(g => g.rsvp !== 'n').sort(byName);
  const mine = gs.filter(g => g.table === id), free = gs.filter(g => !(g.table && TB[g.table])), other = gs.filter(g => g.table && g.table !== id && TB[g.table]);
  const li = (g, on) => `<label class="row"><input type="checkbox" value="${esc(g.id)}" data-n="${seat(g)}"${on ? ' checked' : ''}><div class="rm"><b>${esc(g.name)}</b><small>${esc(t('nPeople', { n: N(seat(g)) }) + (g.table && g.table !== id ? ' · ' + TB[g.table].name : ''))}</small></div></label>`;
  openModal(`<h3 class="h">${esc(x.name)}</h3><div class="sw"><span class="tiny" id="tbsum"></span><button class="btn sm ghost" data-a="edit" data-s="table" data-id="${esc(id)}">${t('edit')}</button></div><div id="tbl-g">${mine.map(g => li(g, 1)).join('')}${free.map(g => li(g, 0)).join('')}${other.length ? `<div class="grp">${t('otherTables')}</div>` + other.map(g => li(g, 0)).join('') : ''}${gs.length ? '' : `<div class="list-empty">${t('emptyGuests')}</div>`}</div><div class="btns"><button class="btn" data-a="tblsave">${t('save')}</button><button class="btn ghost" data-a="close">${t('cancel')}</button></div>`, { tbl: id, before: mine.map(g => g.id), cap: x.cap || 0 });
  tbSum();
}
function tbSum() { const el = $('#tbsum'); if (!el || !MD) return; el.textContent = t('selN', { n: N(sum($$('#tbl-g input:checked'), i => +i.dataset.n)), c: N(MD.cap) }); }
function vDoor() {
  const st = set(), on = !!st.door, gs = items('guest'), g = gst(gs);
  let h = `<div class="card"><div class="sw"><div><b>${t('doorT')}</b><div class="tiny">${t('doorHelp')}</div></div><button class="tg${on ? ' on' : ''}" data-a="stg" data-k="door" aria-label="on/off"></button></div></div>`;
  if (!on || !S.w) return h;
  h += `<div class="card"><div class="stats">${stat(N(g.cip), t('arrivedP'))}${stat(N(g.yp), t('expectedP'))}${stat(N(g.ci), t('arrivedG'))}</div>${bar(g.cip, g.yp)}</div>`;
  h += `<div class="card"><h3>${t('doorLink')}</h3><p class="tiny">${t('doorLinkHelp')}</p>${linkBox(location.origin + '/d/' + S.w.door, 'door', 'doorMsg')}</div>`;
  const arr = gs.filter(x => x.ci).sort((a, b) => b.ci - a.ci).slice(0, 12);
  if (arr.length) h += `<div class="grp">${t('lastArrivals')}</div><div class="card">${arr.map(x => `<div class="row"><div class="rm"><b>${esc(x.name)}</b><small>${esc(t('nPeople', { n: N(x.cc || 0) }) + ' · ' + hm(x.ci))}</small></div></div>`).join('')}</div>`;
  return h;
}
function mealCounts() { const st = set(), ms = mealsOf(st), c = {}; let none = 0; ms.forEach(m => { c[m.k] = 0; }); items('guest').filter(g => g.rsvp === 'y').forEach(g => { const rc = g.rc || g.inv || 1, l = g.ml || []; for (let i = 0; i < rc; i++) { if (l[i] && l[i] in c) c[l[i]]++; else none++; } }); return { ms, c, none }; }
function vMeal() {
  const { ms, c, none } = mealCounts(), al = items('guest').filter(g => g.al && g.rsvp !== 'n').sort(byName), TB = S.it.table || {}, mx = Math.max(1, none, ...ms.map(m => c[m.k]));
  let h = `<div class="card"><div class="sw"><h3>${t('mealSet')}</h3><button class="btn sm ghost" data-a="edit" data-s="meals" data-id="main">${t('edit')}</button></div>${ms.length ? ms.map(m => `<div class="mr"><div><b>${esc(m.k)}</b>${m.b !== m.k ? `<small dir="auto">${esc(m.b)}</small>` : ''}</div><span>${N(c[m.k])}</span>${bar(c[m.k], mx)}</div>`).join('') + (none ? `<div class="mr"><div><b class="mute">${t('noMeal')}</b></div><span>${N(none)}</span>${bar(none, mx)}</div>` : '') + `<div class="btns"><button class="btn sm ghost" data-a="print" data-w="cater">${ic('print')} ${t('printCater')}</button></div>` : `<p class="tiny">${t('emptyMeal')}</p>`}</div>`;
  if (al.length) h += `<h2 class="grp">${t('alList')}</h2><div class="card">${al.map(g => row('guest', g, null, g.name, [g.al, TB[g.table] ? TB[g.table].name : ''].filter(Boolean).join(' · '))).join('')}</div>`;
  return h;
}
function vInfo() {
  const st = set(), ph = S.it.photo && S.it.photo.main && S.it.photo.main.src, g = items('guest').filter(x => x._tok).sort((a, b) => ((b.gl || 'en') !== 'en') - ((a.gl || 'en') !== 'en') || byId(a, b))[0];
  let h = `<div class="card"><div class="sw"><h3>${t('s_info')}</h3><button class="btn sm" data-a="edit" data-s="info" data-id="main">${t('edit')}</button></div>${INFF.filter(f => st[f.k]).map(f => `<div class="row"><div class="rm" data-a="edit" data-s="info" data-id="main"><small>${esc(t(f.l))}</small><b dir="auto">${esc(showVal(f, st[f.k]))}</b></div></div>`).join('')}<div class="btns">${g ? `<a class="btn sm ghost" href="/i/${esc(g._tok)}" target="_blank" rel="noopener">${t('preview')}</a>` : `<span class="tiny">${t('previewH')}</span>`}</div></div>`;
  h += `<div class="card"><h3>${t('photo')}</h3><p class="tiny">${t('photoH')}</p>${ph ? `<img class="phprev" src="${esc(ph)}" alt="">` : ''}<div class="btns"><label class="btn sm ghost">${ic('cam')} ${t('photoAdd')}<input type="file" id="phf" accept="image/*" hidden></label>${ph ? `<button class="btn sm ghost red" data-a="phdel">${t('photoDel')}</button>` : ''}</div></div>`;
  h += `<div class="card"><h3>${t('theme')}</h3><div class="ths">${THEMES.map(x => `<button class="th${themeOf(st) === x[0] ? ' on' : ''}" data-a="thset" data-k="${x[0]}" data-th="${x[0]}"><i style="background-image:url(/img/${x[0]}-s.jpg)"></i><span>${x[1]}</span></button>`).join('')}</div></div>`;
  return h + `<div class="card"><div class="sw"><div><b>${t('nofootT')}</b><div class="tiny">${t('nofootH')}</div></div><button class="tg${st.nofoot ? '' : ' on'}" data-a="stg" data-k="nofoot" aria-label="on/off"></button></div></div>`;
}
function vBudget() {
  const xs = items('budget').sort(byId), st = set();
  const plan = sum(xs, x => x.act || x.est || 0), paid = sum(xs, x => x.paid || 0), due = sum(xs, x => Math.max(0, (x.act || x.est || 0) - (x.paid || 0)));
  let h = `<div class="card"><div class="stats">${st.budget ? stat(M(st.budget), t('totalBudget')) : ''}${stat(M(plan), t('planned'))}${stat(M(paid), t('f_paid'))}${stat(M(due), t('toPay'))}${st.budget ? stat(M(st.budget - plan), t('left')) : ''}</div>${st.budget ? bar(plan, st.budget) : `<div class="btns"><button class="btn sm ghost" data-a="edit" data-s="settings" data-id="main">${t('setBudget')}</button></div>`}${st.budget && plan > st.budget ? `<p class="tiny red" style="margin:6px 0 0">${esc(t('overBudget', { m: M(plan - st.budget) }))}</p>` : ''}</div>`;
  if (!xs.length) return h + empty();
  return h + `<div class="card">${xs.map(x => { const v = x.act || x.est || 0, lf = Math.max(0, v - (x.paid || 0)); const sm = [x.est ? t('f_est') + ' ' + M(x.est) : '', x.act ? t('f_act') + ' ' + M(x.act) : '', x.paid ? t('f_paid') + ' ' + M(x.paid) : ''].filter(Boolean).join(' · ') || t('tapToAdd'); return row('budget', x, null, title(x, 'cat'), sm, v ? `<span class="chip${lf ? '' : ' gold'}">${lf ? M(lf) : '✓'}</span>` : ''); }).join('')}</div>`;
}
function vPay() {
  const xs = items('pay').sort((a, b) => ((a.done ? 1 : 0) - (b.done ? 1 : 0)) || String(a.due || '9999').localeCompare(String(b.due || '9999')));
  if (!xs.length) return empty('emptyPay');
  const tot = sum(xs, x => x.amt), pd = sum(xs.filter(x => x.done), x => x.amt), by = byOpts().map(o => [o[1], sum(xs.filter(x => (x.by || '') === o[0]), x => x.amt), sum(xs.filter(x => (x.by || '') === o[0] && x.done), x => x.amt)]).filter(x => x[1]);
  let h = `<div class="card"><div class="stats">${stat(M(tot), t('planned'))}${stat(M(pd), t('f_paid'))}${stat(M(tot - pd), t('toPay'))}</div>${bar(pd, tot)}</div><h2 class="grp">${t('byWho')}</h2><div class="card">${by.map(b => `<div class="mr"><div><b>${esc(b[0])}</b><small>${M(b[2])} ${t('paidOf')}</small></div><span>${M(b[1])}</span>${bar(b[2], b[1])}</div>`).join('')}</div>`;
  return h + `<div class="card">${xs.map(payRow).join('')}</div>`;
}
function vVendor() {
  const xs = items('vendor').sort(byName); if (!xs.length) return empty('emptyVendor');
  const tot = sum(xs, x => x.price || 0), paid = sum(xs, x => x.paid || 0);
  return `<div class="card"><div class="stats">${stat(N(xs.filter(x => x.status === 'book' || x.status === 'paid').length) + ' / ' + N(xs.length), t('booked'))}${stat(M(tot), t('f_price'))}${stat(M(Math.max(0, tot - paid)), t('toPay'))}</div></div><div class="card">${xs.map(x => row('vendor', x, null, x.name, [x.kind, x.price ? M(x.price) : '', isISO(x.date) ? fmtD(x.date) : '', x.note].filter(Boolean).join(' · '), `<span class="chip${x.status === 'paid' ? ' gold' : x.status === 'book' ? ' y' : ''}">${t('st_' + (x.status || 'ask'))}</span>${x.phone ? `<a class="ic" href="tel:${esc(smsNum(x.phone))}" aria-label="call">${ic('phone')}</a>` : ''}`)).join('')}</div>`;
}
function vShop() {
  const xs = items('shop'), b = xs.filter(x => x.bought).length, cost = x => (x.price || 0) * (x.qty || 1);
  let h = `<div class="card"><div class="stats">${stat(N(b) + ' / ' + N(xs.length), t('bought'))}${stat(M(sum(xs, cost)), t('planned'))}${stat(M(sum(xs.filter(x => x.bought), cost)), t('spent'))}</div>${bar(b, xs.length)}</div>`;
  if (!xs.length) return h + empty('emptyShop');
  const rk = x => (ROOMS.some(r => r[0] === x.room) ? x.room : 'oth');
  ROOMS.forEach(r => { const g = xs.filter(x => rk(x) === r[0]).sort((a, c) => String(a.t || '').localeCompare(String(c.t || ''), 'en')); if (g.length) h += `<div class="grp">${L(r)} · ${N(g.length)}</div><div class="card">${g.map(x => row('shop', x, 'bought', x.t, [x.qty > 1 ? '× ' + N(x.qty) : '', x.price ? M(x.price) : '', x.note].filter(Boolean).join(' · '))).join('')}</div>`; });
  return h;
}
function vGift() {
  const xs = items('gift').sort((a, b) => (b._u || 0) - (a._u || 0));
  let h = `<div class="card"><div class="stats">${stat(N(xs.length), t('s_gift'))}${stat(M(sum(xs.filter(x => x.kind !== 'gift'), x => x.amt || 0)), t('g_cashSum'))}${stat(N(xs.filter(x => x.thanked).length) + ' / ' + N(xs.length), t('thanked'))}</div></div>`;
  if (!xs.length) return h + empty('emptyGift');
  return h + `<div class="card">${xs.map(x => row('gift', x, 'thanked', x.from, [t('g_' + (x.kind || 'gift')), x.amt ? M(x.amt) : '', x.note].filter(Boolean).join(' · '), `<a class="ic" data-a="thank" data-id="${esc(x.id)}" href="#" target="_blank" rel="noopener" aria-label="${esc(t('sayThanks'))}">${ic('send')}</a>`)).join('')}</div>`;
}
const progRows = xs => xs.slice().sort(byTime).map(x => `<div class="row"><b class="time">${esc(T5(x.time) || '—')}</b><div class="rm"${x._own ? ` data-a="edit" data-s="program" data-id="${esc(x.id)}"` : ''}><b>${esc(title(x))}</b>${x.who || x.note ? `<small>${esc([x.who, x.note].filter(Boolean).join(' · '))}</small>` : ''}</div></div>`).join('');
const evRow = e => `<div class="row"><div class="rm" data-a="edit" data-s="event" data-id="${esc(e.id)}"><b>${esc(e.t)}</b><small>${esc([isISO(e.date) ? fmtD(e.date) : '', T5(e.time), e.place].filter(Boolean).join(' · '))}</small></div><span class="amt">${N(evCount(e))} <small>${t('headcount')}</small></span></div>`;
function vEvent() { const xs = items('event').sort(byDT); return xs.length ? `<div class="card">${xs.map(evRow).join('')}</div><p class="tiny">${t('evNote')}</p>` : empty('emptyEvent'); }
function vProg() {
  const xs = items('program').map(x => Object.assign({ _own: 1 }, x));
  let h = xs.length ? `<div class="card">${progRows(xs)}<div class="btns"><button class="btn sm ghost" data-a="print" data-w="day">${ic('print')} ${t('printDay')}</button></div></div>` : empty('emptyProg');
  if (S.w) h += `<div class="card"><h3>${t('teamLink')}</h3><p class="tiny">${t('teamHelp')}</p>${linkBox(location.origin + '/t/' + S.w.team, 'team', 'teamMsg')}</div>`;
  return h;
}
function vHelp() {
  const hs = items('helper').sort(byName), ts = items('task'), HB = S.it.helper || {};
  let h = `<p class="tiny">${t('helpIntro')}</p>`;
  hs.forEach(x => {
    const mine = ts.filter(k => k.helper === x.id).sort(byTime), url = x._tok ? location.origin + '/h/' + x._tok : '';
    h += `<div class="card"><div class="row"><div class="rm" data-a="edit" data-s="helper" data-id="${esc(x.id)}"><b>${esc(x.name)}</b><small>${esc([x.role, mine.length ? N(mine.filter(k => k.done).length) + ' / ' + N(mine.length) : ''].filter(Boolean).join(' · '))}</small></div>${url ? `<a class="ic" data-a="hsend" data-id="${esc(x.id)}" href="#" target="_blank" rel="noopener" aria-label="send">${ic('send')}</a>` : ''}</div>${mine.map(k => row('task', k, 'done', k.t, T5(k.time))).join('')}<div class="btns"><button class="btn sm ghost" data-a="add" data-s="task" data-helper="${esc(x.id)}">+ ${t('addTask')}</button>${url ? `<button class="btn sm ghost" data-a="copy" data-v="${esc(url)}">${ic('link')} ${t('copyLink')}</button>` : ''}</div></div>`;
  });
  const orphan = ts.filter(k => !(k.helper && HB[k.helper]));
  if (orphan.length) h += `<div class="grp">${t('noHelper')}</div><div class="card">${orphan.sort(byTime).map(k => row('task', k, 'done', k.t, T5(k.time))).join('')}</div>`;
  if (!hs.length) h += empty('emptyHelp');
  return h;
}
const boardLocal = () => items('guest').concat(items('mplayer')).filter(x => x.md && x.md.length).map(x => ({ name: x.name, n: x.md.length })).sort((a, b) => b.n - a.n).slice(0, 20);
const boardHTML = b => b.map((x, i) => `<div class="row"><b class="time">${i < 3 ? ['🥇', '🥈', '🥉'][i] : N(i + 1)}</b><div class="rm"><b>${esc(x.name)}</b></div><span class="chip gold">${N(x.n)}</span></div>`).join('');
function vMis() {
  const st = set(), on = !!st.mis, xs = items('mission').sort(byId);
  let h = `<div class="card"><div class="sw"><div><b>${t('misT')}</b><div class="tiny">${t('misHelp')}</div></div><button class="tg${on ? ' on' : ''}" data-a="stg" data-k="mis" aria-label="on/off"></button></div></div>`;
  if (on && S.w) {
    h += `<div class="card"><h3>${t('misLink')}</h3><p class="tiny">${t('misLinkHelp')}</p>${linkBox(location.origin + '/m/' + S.w.mis, 'mis', 'misMsg')}</div>`;
    h += `<div class="card"><div class="sw"><div style="min-width:0"><b>${t('album')}</b><div class="tiny" style="overflow-wrap:anywhere">${esc(st.album || t('albumHint'))}</div></div><button class="btn sm ghost" data-a="edit" data-s="album" data-id="main">${t('edit')}</button></div></div>`;
    const bd = boardLocal(); if (bd.length) h += `<h2 class="grp">${t('board')}</h2><div class="card">${boardHTML(bd)}</div>`;
  }
  return h + `<h2 class="grp">${t('s_mis')} · ${N(xs.length)}</h2>` + (xs.length ? `<div class="card">${xs.map(x => row('mission', x, null, title(x), '')).join('')}</div>` : empty());
}
function showVal(f, v) {
  if (f.type === 'date') return fmtDual(v);
  if (f.type === 'time') return T5(v);
  if (f.type === 'sel') { const o = (typeof f.opts === 'function' ? f.opts() : f.opts).find(x => String(x[0]) === String(v)); return o ? o[1] : v; }
  if (f.k === 'budget' || f.k === 'cost') return M(v);
  return v;
}
function vSettings() {
  const st = set();
  let h = `<div class="card"><div class="sw"><h3>${t('wInfo')}</h3><button class="btn sm" data-a="edit" data-s="settings" data-id="main">${t('edit')}</button></div>`;
  h += SETF.filter(f => st[f.k] != null && st[f.k] !== '').map(f => `<div class="row"><div class="rm"><small>${esc(t(f.l))}</small><b>${esc(showVal(f, st[f.k]))}</b></div></div>`).join('') + '</div>';
  if (DEMO) return h;
  h += `<div class="card"><h3>${t('keyTitle')}</h3><p class="tiny">${t('keyNote')}</p><div class="keybox">${esc(fmtKey(S.key))}</div><div class="btns"><button class="btn sm ghost" data-a="copy" data-v="${esc(fmtKey(S.key))}">${ic('copy')} ${t('copyKey')}</button><button class="btn sm ghost" data-a="other">${t('otherPhone')}</button></div></div>`;
  h += `<div class="card"><h3>${t('more')}</h3><div class="row"><div class="rm"><small>${t('wcode')}</small><b>${esc(S.w ? S.w.code : '')}</b></div></div>${S.w && S.w.end ? `<div class="row"><div class="rm"><small>${t('endsOn')}</small><b>${esc(fmtD(isoOf(S.w.end)))}</b></div></div>` : ''}<div class="btns"><button class="btn sm ghost" data-a="backup">${ic('down')} ${t('backup')}</button><button class="btn sm ghost" data-a="logout">${t('logout')}</button></div></div>`;
  return h + `<div class="card"><h3>${t('delPlanner')}</h3><p class="tiny">${t('delNote')}</p><button class="btn sm ghost red" data-a="wipe">${t('delPlanner')}</button></div>`;
}
const VIEWS = { home: vHome, settings: vSettings, check: vCheck, appt: vAppt, lists: vLists, trad: vTrad, list: vGuests, tables: vTables, meal: vMeal, info: vInfo, door: vDoor, budget: vBudget, pay: vPay, vendor: vVendor, shop: vShop, gift: vGift, event: vEvent, prog: vProg, help: vHelp, mis: vMis };

/* ---------- print sheets ---------- */
function printSheet(w) {
  const st = set(), TB = S.it.table || {}, gs = items('guest').filter(g => g.rsvp === 'y' || (w === 'seat' && g.rsvp !== 'n')).sort(byName);
  let h = `<h1>${esc(coupleTxt(st))}</h1><p>${esc([fmtDual(st.date), st.venue].filter(Boolean).join(' · '))}</p>`;
  if (w === 'day') h += `<h2>${t('s_prog')}</h2><table>${items('program').sort(byTime).map(x => `<tr><td>${esc(T5(x.time))}</td><td><b>${esc(x.t)}</b></td><td>${esc([x.who, x.note].filter(Boolean).join(' · '))}</td></tr>`).join('')}</table>`;
  else {
    if (w === 'cater') { const { ms, c, none } = mealCounts(); h += `<h2>${t('mealT')}</h2><table>${ms.map(m => `<tr><td><b>${esc(m.k)}</b></td><td>${N(c[m.k])}</td></tr>`).join('')}${none ? `<tr><td>${t('noMeal')}</td><td>${N(none)}</td></tr>` : ''}</table>`; }
    items('table').sort(tblSort).concat([{ id: '', name: t('unseated') }]).forEach(x => { const m = gs.filter(g => (TB[g.table] ? g.table : '') === x.id); if (m.length) h += `<h3>${esc(x.name)} · ${N(sum(m, seat))}</h3><table>${m.map(g => `<tr><td>${esc(g.name)}</td><td>${N(seat(g))}</td>${w === 'cater' ? `<td>${esc((g.ml || []).filter(Boolean).join(', '))}</td><td><b>${esc(g.al || '')}</b></td>` : ''}</tr>`).join('')}</table>`; });
  }
  $('#print').innerHTML = h;
}

/* ---------- calendar files ---------- */
const icsEsc = s => String(s || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
function icsFold(line) {
  const te = new TextEncoder(); if (te.encode(line).length <= 74) return line;
  let out = '', cur = '', n = 0;
  for (const ch of line) { const b = te.encode(ch).length; if (n + b > 73) { out += cur + '\r\n '; cur = ''; n = 1; } cur += ch; n += b; }
  return out + cur;
}
function ics(evts) {
  const d8 = s => s.replace(/-/g, ''), stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const Lx = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Both Sides//Wedding Planner//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];
  evts.forEach(e => {
    Lx.push('BEGIN:VEVENT', 'UID:' + e.uid + '@bothsides', 'DTSTAMP:' + stamp);
    if (e.time) Lx.push('DTSTART:' + d8(e.date) + 'T' + toLatin(e.time).replace(':', '').slice(0, 4) + '00', 'DURATION:PT' + (e.dur || 60) + 'M');
    else Lx.push('DTSTART;VALUE=DATE:' + d8(e.date), 'DTEND;VALUE=DATE:' + d8(addDays(e.date, 1)));
    Lx.push('SUMMARY:' + icsEsc(e.title));
    if (e.loc) Lx.push('LOCATION:' + icsEsc(e.loc));
    if (e.desc) Lx.push('DESCRIPTION:' + icsEsc(e.desc));
    Lx.push('BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + icsEsc(e.title), 'TRIGGER:' + (e.time ? '-PT2H' : '-PT15H'), 'END:VALARM', 'END:VEVENT');
  });
  Lx.push('END:VCALENDAR');
  return Lx.map(icsFold).join('\r\n') + '\r\n';
}

/* ---------- welcome ---------- */
const WF = [{ k: 'pc', l: 'pc', hint: 'pcHint', ltr: 1 }, { k: 'p1', l: 'p1' }, { k: 'p2', l: 'p2' }, { k: 'date', l: 'wdate', type: 'date' }, { k: 'l2', l: 'l2', type: 'sel', opts: l2Opts, hint: 'l2Hint' }, { k: 'cur', l: 'cur', type: 'sel', opts: curOpts }];
function renderWelcome() {
  const w = V.w || 'start'; applyTheme({});
  let h = `<main class="pub wel">`;
  if (w === 'new') h += `<div class="card"><h3>${t('new')}</h3>${WF.map(f => fld(f, f.k === 'cur' ? 'USD' : '')).join('')}<div class="btns"><button class="btn" data-a="create">${t('create')}</button><button class="btn ghost" data-a="w" data-v="start">${t('back')}</button></div></div>`;
  else if (w === 'key') h += `<div class="card"><h3>${t('haveKey')}</h3><label class="f"><span>${t('key')}</span><input id="kin" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX-XXXX-XXXX-XXXX-XXXX"></label><div class="hint">${t('keyHint')}</div><div class="btns"><button class="btn" data-a="enterkey">${t('enter')}</button><button class="btn ghost" data-a="w" data-v="start">${t('back')}</button></div></div>`;
  else if (w === 'show') { const u = location.origin + '/#k=' + S.key; h += `<div class="card center"><h3>${t('keyTitle')}</h3><p class="mute">${t('keyNote')}</p><div class="keybox">${esc(fmtKey(S.key))}</div><div class="btns" style="justify-content:center"><button class="btn sm ghost" data-a="copy" data-v="${esc(fmtKey(S.key))}">${ic('copy')} ${t('copyKey')}</button></div><p class="tiny">${t('scanOther')}</p><div class="qr">${qrSvg(u)}</div><button class="btn full" data-a="cont">${t('cont')}</button></div>`; }
  else h += `<section class="hero wl"><i class="ph" style="background-image:url(/img/veil.jpg)"></i><div class="hx"><div class="cn"><span>Both Sides</span></div><div class="ki">${esc(t('tagline'))}</div></div></section><div class="card"><p class="lead">${t('welcomeTxt')}</p><ul class="feat">${['feat1', 'feat2', 'feat3', 'feat4'].map(k => `<li>${t(k)}</li>`).join('')}</ul><div class="choice"><button class="btn" data-a="w" data-v="new">${t('new')}</button><button class="btn ghost" data-a="w" data-v="key">${t('haveKey')}</button><a class="btn ghost" href="/demo">${t('tryDemo')}</a></div></div>`;
  app.innerHTML = h + '</main>';
}
const EVT = { es: ['Ceremonia', 'Recepción'], fr: ['Cérémonie', 'Réception'], it: ['Cerimonia', 'Ricevimento'], pt: ['Cerimônia', 'Recepção'], de: ['Trauung', 'Hochzeitsfeier'], pl: ['Ceremonia', 'Przyjęcie weselne'], zh: ['婚礼仪式', '婚宴'], vi: ['Lễ cưới', 'Tiệc cưới'], hi: ['विवाह समारोह', 'स्वागत समारोह'], ar: ['مراسم الزفاف', 'حفل الاستقبال'], fa: ['مراسم عقد', 'جشن عروسی'] };
function seedOf(v) {
  const st = { cur: v.cur || 'USD', door: 0, mis: 0, start: todayISO() }, out = [{ s: 'settings', id: 'main', d: st }];
  ['p1', 'p2', 'date', 'l2'].forEach(k => { if (v[k]) st[k] = v[k]; });
  CHECK.forEach((c, i) => out.push({ s: 'check', id: 'c' + pad(i), d: { off: c[0], t: c[1] } }));
  BUD.forEach((b, i) => out.push({ s: 'budget', id: 'b' + pad(i), d: { cat: b } }));
  MIS.forEach((m, i) => out.push({ s: 'mission', id: 'm' + pad(i), d: { t: m } }));
  PROG.forEach((p, i) => out.push({ s: 'program', id: 'p' + pad(i), d: { time: p[0], t: p[1] } }));
  LISTS.forEach(l => l[2].forEach((x, i) => out.push({ s: 'list', id: l[0] + pad(i), d: { l: l[0], t: x } })));
  const e2 = EVT[v.l2] || [];
  [['e1', 'Ceremony'], ['e2', 'Reception']].forEach((e, i) => out.push({ s: 'event', id: e[0], d: Object.assign({ t: e[1] }, e2[i] ? { t2: e2[i] } : {}, v.date ? { date: v.date } : {}) }));
  return out;
}

/* ---------- guest-facing pages ---------- */
function langSel(st) {
  const f = ['en', st && st.l2].filter(l => LNAMES[l]), all = f.concat(Object.keys(LNAMES).filter(l => f.indexOf(l) < 0));
  return `<select id="glang" aria-label="Language">${all.map(l => `<option value="${l}"${l === lang ? ' selected' : ''}>${LNAMES[l]}</option>`).join('')}</select>`;
}
function pubShell(st, body, ttl) {
  st = st || {}; document.body.className = 'pubp';
  app.innerHTML = demoBar() + `<header class="top"><div class="brand">${ic('heart')}<div><div class="names">${ttl ? esc(ttl) : namesH(st)}</div></div></div>${P.kind === 'i' || P.kind === 'm' ? langSel(st) : ''}</header><main class="pub">${body}</main>${(P.kind === 'i' || P.kind === 'm') && !st.nofoot && P.d ? `<footer class="made"><a href="${SHOP}" target="_blank" rel="noopener">${T.made}</a></footer>` : ''}`;
}
function pubErr(e) {
  const k = e && e.status === 404 ? 'linkBad' : e && e.status === 403 ? 'off' : e && e.status === 410 ? 'pubExp' : e && e.net ? 'net' : 'err';
  P.render = () => pubShell((e && e.j && e.j.set) || {}, `<div class="card center"><p>${t(k)}</p>${k === 'net' || k === 'err' ? `<button class="btn" data-a="reload">${t('retry')}</button>` : ''}</div>`, 'Both Sides');
  P.render();
}
const mapUrl = st => safeUrl(st.map) || 'https://www.google.com/maps/search/?api=1&query=' + enc(st.addr || st.venue || '');
function venueCard(st) {
  if (!st.venue && !st.addr) return '';
  return `<div class="card center"><b>${esc(st.venue || '')}</b>${st.addr ? `<div class="mute">${esc(st.addr)}</div>` : ''}<div class="btns" style="justify-content:center"><a class="btn sm" href="${esc(mapUrl(st))}" target="_blank" rel="noopener">${ic('pin')} ${t('map')}</a><a class="btn sm ghost" href="https://waze.com/ul?q=${enc(st.addr || st.venue)}" target="_blank" rel="noopener">Waze</a></div></div>`;
}
const progCard = prog => (prog && prog.length ? `<div class="grp">${t('dayPlan')}</div><div class="card">${progRows(prog)}</div>` : '');
const missionsCard = (mis, md, act, album) => `<div class="card"><h3>${t('misT')}</h3><p class="tiny">${t('misGuest')}</p>${mis.slice().sort(byId).map(x => { const on = md.indexOf(x.id) >= 0; return `<div class="row${on ? ' dn' : ''}"><button class="ck${on ? ' on' : ''}" data-a="${act}" data-id="${esc(x.id)}" aria-label="✓"></button><div class="rm"><b dir="auto">${esc(title(x))}</b></div></div>`; }).join('')}${safeUrl(album) ? `<a class="btn full" style="margin-top:12px" href="${esc(safeUrl(album))}" target="_blank" rel="noopener">${ic('cam')} ${t('uploadPhotos')}</a>` : ''}</div>`;

async function guestPage() {
  P.render = rGuest;
  try { P.d = await api('GET', '/api/g/' + P.tok, null, false); } catch (e) { return pubErr(e); }
  setLang(LS.get('bs_gl_' + P.tok) || P.d.g.gl || 'en');
  gInit(); render();
}
function gInit() { const g = P.d.g; P.rv = g.rsvp || null; P.rc = g.rc || g.inv || 1; P.edit = !g.rsvp; P.rm = g.rm; P.al = g.al; P.ml = (g.ml || []).slice(); P.nm = String(g.nm || '').split('\n'); if (!g.nm && (g.inv || 1) > 1 && !/[&+\/]| and | y | et | e | und | i | و /i.test(g.name || '')) P.nm = [g.name || '']; P.er = Object.assign({}, g.er); }
function gKeep() { const a = $('#rm'), b = $('#al'); if (a) P.rm = a.value; if (b) P.al = b.value; $$('[data-ml]').forEach(s => { P.ml[+s.dataset.ml] = s.value; }); $$('[data-nm]').forEach(s => { P.nm[+s.dataset.nm] = s.value; }); }
const split2 = (v, two) => { const p = String(v || '').split('|'); return (two && p[1] ? p[1] : p[0]).trim(); };
const evName = (e, st) => (lang !== 'en' && lang === st.l2 && e.t2 ? e.t2 : e.t);
function rGuest() {
  const st = P.d.set || {}, g = P.d.g, n = isISO(st.date) ? diffDays(st.date) : null, two = lang !== 'en' && lang === st.l2;
  const txt = (lang === 'en' ? st.msg : two ? st.msg2 : '') || t('defInv'), ev = (P.d.ev || []).sort(byDT), ms = mealsOf(st);
  let h = hero(st, { cls: 'inv', photo: P.d.photo, ki: t('youInvited'), hd: `${isISO(st.date) ? `<b>${esc(fmtD(st.date, 1))}</b>` : ''}${st.time ? `<span>${T5(st.time)}</span>` : ''}${st.venue ? `<span>${esc(st.venue)}</span>` : ''}` });
  h += `<section class="card center"><h3 dir="auto">${esc(t('dearX', { n: g.name }))}</h3><p class="lead" dir="auto">${esc(txt)}</p>${n > 0 ? `<p class="mute"><b>${N(n)}</b> ${t('daysLeft')}</p>` : ''}<div class="btns" style="justify-content:center">${st.map || st.addr || st.venue ? `<a class="btn sm ghost" href="${esc(mapUrl(st))}" target="_blank" rel="noopener">${ic('pin')} ${t('map')}</a>` : ''}${n !== null ? `<button class="btn sm ghost" data-a="gics">${ic('cal')} ${t('addCal')}</button>` : ''}</div></section><section class="card">`;
  if (!P.edit && g.rsvp) {
    h += `<h3 class="center">${t(g.rsvp === 'n' ? 'thanksNo' : 'thanksYes')}</h3><p class="center mute">${t('yourAns')}: <b>${t('r_' + g.rsvp)}</b>${g.rsvp !== 'n' ? ' · ' + esc(t('nPeople', { n: N(g.rc || 1) })) : ''}</p>${g.table ? `<p class="center">${t('yourTable')}: <b>${esc(g.table)}</b></p>` : ''}<div class="btns" style="justify-content:center"><button class="btn sm ghost" data-a="redit">${t('change')}</button></div>`;
  } else {
    h += `<h3>${t('rsvpQ')}</h3>${isISO(st.rsvpBy) ? `<p class="tiny">${esc(t('rsvpBy2', { d: fmtD(st.rsvpBy) }))}</p>` : ''}<div class="choice">${['y', 'n', 'm'].map(v => `<button class="${P.rv === v ? 'on' : ''}" data-a="rv" data-v="${v}">${t('ans_' + v)}</button>`).join('')}</div>`;
    if (P.rv && P.rv !== 'n') {
      if ((g.inv || 1) > 1) h += `<p class="center mute sp">${esc(t('howMany', { n: N(g.inv) }))}</p><div class="step"><button data-a="st" data-v="-1" aria-label="-">−</button><b>${N(P.rc)}</b><button data-a="st" data-v="1" aria-label="+">+</button></div>`;
      if (P.rc > 1) { h += `<div class="f"><span class="fl">${t('namesQ')}</span>${t('namesH').trim() ? `<p class="tiny">${t('namesH')}</p>` : ''}</div>`; for (let i = 0; i < P.rc; i++) h += `<label class="f"><span>${esc(t('nameN', { n: N(i + 1) }))}</span><input data-nm="${i}" maxlength="60" autocomplete="off" dir="auto" value="${esc(P.nm[i] || '')}"></label>`; }
      if (ev.length > 1) h += `<div class="f"><span class="fl">${t('whichEv')}</span>${ev.map(e => { const on = P.er[e.id] !== 0; return `<div class="row"><button class="ck${on ? ' on' : ''}" data-a="gev" data-id="${esc(e.id)}" aria-label="✓"></button><div class="rm" data-a="gev" data-id="${esc(e.id)}"><b dir="auto">${esc(evName(e, st))}</b><small>${esc([isISO(e.date) ? fmtD(e.date) : '', T5(e.time), e.place].filter(Boolean).join(' · '))}</small></div></div>`; }).join('')}</div>`;
      if (ms.length) for (let i = 0; i < P.rc; i++) h += `<label class="f"><span>${esc(t('mealN', { n: N(i + 1) }))}</span><select data-ml="${i}"><option value="">${t('mealPick')}</option>${ms.map(m => `<option value="${esc(m.k)}"${P.ml[i] === m.k ? ' selected' : ''}>${esc(two ? m.b : m.k)}</option>`).join('')}</select></label>`;
      h += `<label class="f"><span>${t('allergy')}</span><input id="al" maxlength="300" dir="auto" value="${esc(P.al || '')}"></label>`;
    }
    h += `<label class="f"><span>${t('msgCouple')}</span><textarea id="rm" maxlength="500" dir="auto">${esc(P.rm || '')}</textarea></label><button class="btn full" data-a="rsend"${P.rv ? '' : ' disabled'}>${t('sendAns')}</button>`;
  }
  h += '</section>';
  if (st.door && g.rsvp === 'y') h += `<section class="card center"><h3>${t('entryQR')}</h3><p class="tiny">${t('entryHelp')}</p><div class="qr">${qrSvg(location.origin + '/c/' + P.tok)}</div></section>`;
  const inf = ['dress', 'stay', 'travel', 'kids'].filter(k => st[k]);
  if (inf.length || safeUrl(st.reg)) h += `<section class="card"><h3>${t('info')}</h3>${inf.map(k => `<div class="inf"><b>${t(k)}</b><p dir="auto">${esc(split2(st[k], two))}</p></div>`).join('')}${safeUrl(st.reg) ? `<a class="btn sm ghost" href="${esc(safeUrl(st.reg))}" target="_blank" rel="noopener">${t('registry')}</a>` : ''}</section>`;
  if (st.mis && P.d.mis && P.d.mis.length && n !== null && n <= 1) h += missionsCard(P.d.mis, g.md || [], 'gmis', st.album);
  pubShell(st, h);
}
const hv = (k, a, b, st) => hero(st, { hd: `<b>${esc(a)}</b><span>${esc(b)}</span>` });
async function helperPage() { P.render = rHelper; try { P.d = await api('GET', '/api/h/' + P.tok, null, false); } catch (e) { return pubErr(e); } render(); }
function rHelper() {
  const st = P.d.set || {}, hp = P.d.h || {}, ts = (P.d.tasks || []).slice().sort(byTime);
  let h = hv(0, 'Hi ' + (hp.name || '') + '!', [fmtDual(st.date), T5(st.time)].filter(Boolean).join(' · '), st);
  h += `<h2 class="grp">${t('yourTasks')} · ${N(ts.filter(x => x.done).length)} / ${N(ts.length)}</h2><div class="card">${ts.length ? ts.map(x => `<div class="row${x.done ? ' dn' : ''}"><button class="ck${x.done ? ' on' : ''}" data-a="hck" data-id="${esc(x.id)}" aria-label="✓"></button><div class="rm"><b>${esc(x.t || '')}</b>${x.time ? `<small>${T5(x.time)}</small>` : ''}</div></div>`).join('') : `<div class="list-empty">${t('noTasks')}</div>`}</div>`;
  pubShell(st, h + progCard(P.d.prog) + venueCard(st));
}
let pollT = 0;
async function teamPage(soft) {
  P.render = rTeam;
  try { P.d = await api('GET', '/api/t/' + P.tok, null, false); } catch (e) { if (!soft) pubErr(e); return; }
  render();
  if (!pollT) pollT = setInterval(() => { if (!document.hidden) teamPage(true); }, 60000);
}
function rTeam() {
  const st = P.d.set || {}, ts = P.d.tasks || [];
  let h = hv(0, t('dayPlan'), [fmtDual(st.date), T5(st.time)].filter(Boolean).join(' · '), st) + progCard(P.d.prog);
  if (ts.length) h += `<h2 class="grp">${t('allTasks')}</h2><div class="card">${ts.slice().sort(byTime).map(x => `<div class="row${x.done ? ' dn' : ''}"><span class="ck${x.done ? ' on' : ''}" aria-hidden="true"></span><div class="rm"><b>${esc(x.t)}</b><small>${esc([T5(x.time), x.who].filter(Boolean).join(' · '))}</small></div></div>`).join('')}</div>`;
  pubShell(st, h + venueCard(st));
}
const dStatH = () => { const s = { exp: 0, cip: 0, ci: 0 }, gs = P.d.guests || []; gs.forEach(g => { if (g.rsvp === 'y') s.exp += g.rc || g.inv || 1; if (g.ci) { s.ci++; s.cip += g.cc || 0; } }); return `<div class="stats">${stat(N(s.cip), t('arrivedP'))}${stat(N(s.exp), t('expectedP'))}${stat(N(s.ci) + ' / ' + N(gs.length), t('arrivedG'))}</div>${bar(s.cip, s.exp)}`; };
function doorList() {
  const q = norm2(P.q), st = P.d.set || {}; let gs = (P.d.guests || []).slice();
  if (q) gs = gs.filter(g => norm2(g.name + ' ' + (g.table || '')).indexOf(q) >= 0);
  gs.sort((a, b) => (a.ci ? 1 : 0) - (b.ci ? 1 : 0) || (a.rsvp === 'n' ? 1 : 0) - (b.rsvp === 'n' ? 1 : 0) || String(a.name).localeCompare(String(b.name), 'en'));
  if (!gs.length) return `<div class="card list-empty">${t('noMatch')}</div>`;
  return `<div class="card">${gs.slice(0, 400).map(g => `<div class="row"><div class="rm" data-a="dopen" data-id="${esc(g.id)}"><b>${esc(g.name)}</b><small>${esc([g.table, g.side ? sideTxt(g.side, st) : '', t('nPeople', { n: N(g.rsvp === 'y' && g.rc ? g.rc : g.inv || 1) })].filter(Boolean).join(' · '))}</small></div>${g.ci ? `<span class="chip y">✓ ${N(g.cc)}</span>` : `<span class="chip${g.rsvp === 'y' ? ' gold' : ''}">${t(g.rsvp ? 'r_' + g.rsvp : 'r_none')}</span>`}</div>`).join('')}</div>`;
}
async function dLoad(soft) {
  try { P.d = await api('GET', '/api/d/' + P.tok, null, false); } catch (e) { if (!soft) pubErr(e); return; }
  if (soft && $('#dlist')) { $('#dlist').innerHTML = doorList(); const s = $('#dstat'); if (s) s.innerHTML = dStatH(); } else render();
}
async function doorPage() {
  LS.set('bs_door', P.tok); P.render = rDoor; await dLoad();
  setInterval(() => { if (!document.hidden && !$('#modal').innerHTML) dLoad(true); }, 20000);
}
function rDoor() {
  pubShell(P.d.set || {}, `<div class="card"><h3>${t('doorT')}</h3><div id="dstat">${dStatH()}</div><p class="tiny" style="margin:8px 0 0">${t('doorScan')}</p></div><div class="tools"><input id="dq" type="search" placeholder="${esc(t('searchName'))}" value="${esc(P.q)}" autocomplete="off"></div><div id="dlist">${doorList()}</div>`);
}
function dModal() {
  const g = (P.d.guests || []).find(x => x.id === P.m.id); if (!g) return;
  openModal(`<div class="res"><div class="nm">${esc(g.name)}</div><p class="mute">${esc([g.table ? t('f_table') + ': ' + g.table : '', t('invitedN', { n: N(g.inv || 1) })].filter(Boolean).join(' · '))}</p>${g.ci ? `<p><span class="chip y">✓ ${esc(t('arrivedAt', { t: hm(g.ci) }))}</span></p>` : ''}<div class="step"><button data-a="dst" data-v="-1" aria-label="-">−</button><b id="dcc">${N(P.m.cc)}</b><button data-a="dst" data-v="1" aria-label="+">+</button></div></div><div class="choice"><button class="btn" data-a="dci">${t(g.ci ? 'updCount' : 'checkIn')}</button>${g.ci ? `<button class="btn ghost" data-a="dundo">${t('undo')}</button>` : ''}<button class="btn ghost" data-a="close">${t('close')}</button></div>`, { door: 1 });
}
async function checkinPage() {
  const dt = LS.get('bs_door');
  if (!dt || !/^[A-Z2-9]{16}$/.test(dt)) { location.replace('/i/' + P.tok); return; }
  P.dt = dt; P.render = rCheck;
  try { P.d = await api('POST', '/api/d/' + dt, { gt: P.tok }, false); } catch (e) { return pubErr(e); }
  P.cc = P.d.g.cc || 1; P.undone = false; render();
}
function rCheck() {
  const g = P.d.g;
  let h = `<section class="card res">`;
  if (P.undone) h += `<div class="ok">↩︎</div><div class="nm">${esc(g.name)}</div><p class="mute">${t('undone')}</p>`;
  else h += `<div class="ok">${g.already ? '⚠️' : '✅'}</div><div class="nm">${esc(g.name)}</div><p class="mute">${t(g.already ? 'already' : 'checkedIn')}</p>${g.table ? `<p>${t('f_table')}: <b>${esc(g.table)}</b></p>` : ''}<div class="step"><button data-a="cst" data-v="-1" aria-label="-">−</button><b>${N(P.cc)}</b><button data-a="cst" data-v="1" aria-label="+">+</button></div><div class="tiny">${esc(t('invitedN', { n: N(g.inv || 1) }))}</div><div class="btns" style="justify-content:center"><button class="btn sm" data-a="csave">${t('saveCount')}</button><button class="btn sm ghost" data-a="cundo">${t('undo')}</button></div>`;
  pubShell({}, h + `</section><a class="btn ghost full" href="/d/${esc(P.dt)}">${t('backList')}</a>`, t('doorT'));
}
async function missionPage() {
  P.render = rMis; P.pt = LS.get('bs_mp_' + P.tok) || ''; P.md = jparse(LS.get('bs_mpmd_' + P.tok)) || [];
  try { P.d = await api('GET', '/api/m/' + P.tok, null, false); } catch (e) { return pubErr(e); }
  setLang(LS.get('bs_gl_' + P.tok) || 'en'); render();
}
function rMis() {
  const st = P.d.set || {};
  let h = hv(0, t('misT'), t('misIntroG'), st);
  if (!P.pt) h += `<div class="card"><label class="f"><span>${t('yourName')}</span><input id="mpn" maxlength="40" autocomplete="name"></label><button class="btn full" data-a="mstart">${t('start')}</button></div>`;
  h += missionsCard(P.d.mis || [], P.md, 'mck', st.album);
  if (P.d.board && P.d.board.length) h += `<div class="grp">${t('board')}</div><div class="card">${boardHTML(P.d.board)}</div>`;
  pubShell(st, h);
}
async function misPost(body, el) {
  busy(el, 1);
  try {
    const r = await api('POST', '/api/m/' + P.tok, Object.assign({ pt: P.pt }, body), false);
    P.pt = r.pt; P.md = r.md || []; P.d.board = r.board || [];
    LS.set('bs_mp_' + P.tok, P.pt); LS.set('bs_mpmd_' + P.tok, JSON.stringify(P.md)); render();
  } catch (e) { busy(el, 0); toast(t(e.net ? 'net' : 'err')); }
}


/* ---------- actions ---------- */
const A = {};
A.bgclose = () => closeModal();
A.close = () => closeModal();
A.reload = () => location.reload();
A.tab = el => { V.tab = el.dataset.t; saveV(); render(); scrollTo(0, 0); };
A.sub = el => { V.sub[V.tab] = el.dataset.t; saveV(); render(); scrollTo(0, 0); };
A.go = el => { V.tab = el.dataset.t; if (el.dataset.s) V.sub[V.tab] = el.dataset.s; V.f = el.dataset.f || 'all'; saveV(); render(); scrollTo(0, 0); };
A.ck = el => { const { s, id, f } = el.dataset, x = (S.it[s] || {})[id], p = {}; p[f] = x && x[f] ? 0 : 1; if (s === 'trad' && !tradDef(id)) return editItem('trad', id); save(s, id, p); };
A.edit = el => editItem(el.dataset.s, el.dataset.id);
A.add = el => editItem(el.dataset.s, null, el.dataset.helper ? { helper: el.dataset.helper } : null);
A.fold = el => { V.open[el.dataset.k] = !V.open[el.dataset.k]; render(); };
A.gf = el => { V.f = el.dataset.v; render(); };
A.copy = el => copy(el.dataset.v);
A.stg = el => { const k = el.dataset.k, p = {}; p[k] = set()[k] ? 0 : 1; save('settings', 'main', p); };
A.lst = el => { V.lst = el.dataset.v; render(); };
A.tsched = el => { const id = el.dataset.id, d = tradDef(id), x = (S.it.trad || {})[id] || {}; save('program', newId('p'), Object.assign({ t: d ? d[1] : x.t, tr: id }, x.who ? { who: x.who } : {}, x.note ? { note: x.note } : {})); toast(t('inSched')); };
A.thset = el => save('settings', 'main', { theme: el.dataset.k });
A.phdel = () => remove('photo', 'main');
A.print = el => { printSheet(el.dataset.w); window.print(); };
A.dreset = () => { LS.del('bs_db'); LS.del('bs_v'); location.href = '/demo'; };
A.wipe = async el => {
  if (el.dataset.sure !== '1') { el.dataset.sure = '1'; el.textContent = t('delSure'); setTimeout(() => { if (el.isConnected) { el.dataset.sure = ''; el.textContent = t('delPlanner'); } }, 4000); return; }
  try { await api('POST', '/api/wipe', {}); signOut(false); toast(t('deleted')); } catch (e) { onApiErr(e); }
};
A.fsave = () => {
  if (!MD || !MD.C) return;
  const { s, id, x, C } = MD, v = collect($('#modal .sheet'), C.f);
  if (C.req && !v[C.req]) return toast(t('req'));
  if (s === 'trad' && !id && !v.t) return toast(t('req'));
  const patch = {}, js = a => (a == null || a === '' ? '' : typeof a === 'object' ? JSON.stringify(a) : String(a));
  C.f.forEach(f => { const nv = v[f.k] === undefined ? null : v[f.k]; if (x ? js(nv) !== js(x[f.k]) : nv != null) patch[f.k] = nv; });
  if (s === 'guest' && 'rsvp' in patch) { const g = Object.assign({}, x || {}, patch); if (g.rsvp === 'n') patch.rc = 0; else if (g.rsvp && !g.rc) patch.rc = g.inv || 1; }
  if (s === 'trad' && !id) patch.on = 1;
  closeModal();
  if (Object.keys(patch).length) save(s, id || newId(C.p || 'x'), patch);
};
A.fdel = el => { if (!MD || !sure(el)) return; const { s, id } = MD; closeModal(); remove(s, id); };
A.rotate = async el => {
  if (!sure(el)) return;
  try { const r = await api('POST', '/api/rotate', { which: el.dataset.w }); S.w[el.dataset.w] = r.tok; cacheSoon(); render(); toast(t('linkChanged')); } catch (e) { onApiErr(e); }
};
A.send = el => sendSheet(el.dataset.id);
A.share = el => {
  const g = (S.it.guest || {})[el.dataset.id]; if (!g || !MD) return;
  const msg = ($('#smsg') || {}).value || MD.msg, via = el.dataset.via;
  el.href = via === 'wa' ? 'https://wa.me/' + waNum(g.phone) + '?text=' + enc(msg) : via === 'em' ? 'mailto:?subject=' + enc(tl(g.gl, 'icsWedding', { c: coupleTxt(set()) })) + '&body=' + enc(msg) : 'sms:' + smsNum(g.phone) + '?&body=' + enc(msg);
  markSent(el.dataset.id);
};
A.copysent = () => { if (!MD) return; copy(($('#smsg') || {}).value || MD.msg); markSent(MD.id); };
A.thank = el => {
  const x = (S.it.gift || {})[el.dataset.id]; if (!x) return;
  el.href = 'https://wa.me/' + waNum(x.phone) + '?text=' + enc(t('thankMsg', { n: x.from || '', c: coupleTxt(set(), lang) }));
  if (!x.thanked) save('gift', x.id, { thanked: 1 });
};
A.hsend = el => {
  const x = (S.it.helper || {})[el.dataset.id]; if (!x || !x._tok) return;
  el.href = 'https://wa.me/' + waNum(x.phone) + '?text=' + enc(t('helperMsg', { n: x.name || '', c: coupleTxt(set(), lang), l: location.origin + '/h/' + x._tok }));
};
A.imp = () => openModal(`<h3 class="h">${t('importT')}</h3><p class="tiny">${t('importHelp')}</p><textarea id="imp" style="min-height:170px" dir="auto" placeholder="${esc(t('importPh'))}"></textarea><div class="hint" id="imph"></div>${fld({ k: 'side', l: 'f_side', type: 'sel', opts: sideOpts }, '')}${fld({ k: 'gl', l: 'f_gl', type: 'sel', opts: LANGS }, 'en')}<div class="btns"><button class="btn" data-a="impgo">${t('import')}</button><button class="btn ghost" data-a="close">${t('cancel')}</button></div>`);
A.impgo = () => {
  const rows = parseImp($('#imp').value); if (!rows.length) return toast(t('importNone'));
  const side = $('#modal [name=side]').value, gl = $('#modal [name=gl]').value;
  const list = rows.map(r => { const d = Object.assign({ inv: 1, gl }, r); if (side) d.side = side; return { id: newId('g'), d }; });
  closeModal(); bulk('guest', list); toast(t('imported', { n: N(list.length) }));
};
A.csv = () => {
  const TB = S.it.table || {}, q = c => '"' + String(c == null ? '' : c).replace(/^([=+@-])(?=\D)/, "'$1").replace(/"/g, '""') + '"', ev = items('event').sort(byDT);
  const rows = [['Name', 'Phone', 'Side', 'Language', 'Invited', 'Reply', 'Coming', 'Table', 'Meals', 'Allergies', 'Message', 'Checked in', 'Note'].concat(ev.map(e => e.t))];
  items('guest').sort(byName).forEach(g => rows.push([g.name, g.phone, g.side ? sideTxt(g.side) : '', LNAMES[g.gl] || 'English', g.inv || 1, { y: 'Yes', n: 'No', m: 'Maybe' }[g.rsvp] || '', g.rsvp === 'n' ? 0 : (g.rc || ''), g.table && TB[g.table] ? TB[g.table].name : '', (g.ml || []).filter(Boolean).join('; '), g.al, g.rm, g.ci ? (g.cc || '') : '', g.note].concat(ev.map(e => (!invEv(g, e) ? 'Not invited' : g.rsvp === 'y' ? (g.er && g.er[e.id] === 0 ? 'No' : 'Yes') : '')))));
  download('guests.csv', '\ufeff' + rows.map(r => r.map(q).join(',')).join('\r\n'), 'text/csv;charset=utf-8');
};
A.suite = async el => {
  busy(el, 1);
  try {
    await flush();
    const r = await api('POST', '/api/suite', {});
    openModal(`<h3 class="h">${t('suiteT')}</h3><p>${t('suiteP')}</p><p class="tiny">${t('suiteS')}</p><div class="btns"><a class="btn" href="${esc(r.url + '#g=' + r.tok)}" target="_blank" rel="noopener">${t('suiteO')}</a><button class="btn ghost" data-a="suiteoff">${t('suiteX')}</button><button class="btn ghost" data-a="close">${t('close')}</button></div>`);
  } catch (e) { toast(t(e.net ? 'net' : 'err')); }
  busy(el, 0);
};
A.suiteoff = async () => { try { await api('POST', '/api/suite', { off: 1 }); closeModal(); toast(t('suiteOff')); } catch (e) { toast(t(e.net ? 'net' : 'err')); } };
A.tbl = el => tableSheet(el.dataset.id);
A.tblsave = () => {
  if (!MD || !MD.tbl) return;
  const id = MD.tbl, on = $$('#tbl-g input:checked').map(i => i.value);
  const rows = on.filter(g => MD.before.indexOf(g) < 0).map(g => ({ id: g, d: { table: id } })).concat(MD.before.filter(g => on.indexOf(g) < 0).map(g => ({ id: g, d: { table: null } })));
  closeModal(); if (rows.length) bulk('guest', rows);
};
A.tblmany = () => openModal(`<h3 class="h">${t('addMany')}</h3>${fld({ k: 'n', l: 'tCount', type: 'num' }, 10)}${fld({ k: 'cap', l: 'f_cap', type: 'num' }, 10)}${fld({ k: 'pre', l: 'f_tname' }, t('tableWord'))}<div class="btns"><button class="btn" data-a="tblmanygo">${t('add')}</button><button class="btn ghost" data-a="close">${t('cancel')}</button></div>`);
A.tblmanygo = () => {
  const v = collect($('#modal .sheet'), [{ k: 'n', type: 'num' }, { k: 'cap', type: 'num' }, { k: 'pre' }]);
  const n = Math.min(80, Math.max(1, Math.round(v.n || 1))), start = items('table').length + 1, rows = [];
  for (let i = 0; i < n; i++) rows.push({ id: newId('t'), d: { name: (v.pre || t('tableWord')) + ' ' + fd(String(start + i)), cap: Math.max(1, Math.round(v.cap || 10)) } });
  closeModal(); bulk('table', rows);
};
A.ics = () => {
  const st = set(), ev = [], code = S.w ? S.w.code : 'bs';
  if (isISO(st.date)) ev.push({ uid: code + '-wedding', title: t('icsWedding', { c: coupleTxt(st) }), date: st.date, time: st.time, dur: 300, loc: [st.venue, st.addr].filter(Boolean).join(', ') });
  items('check').filter(x => !x.done).forEach(x => { const d = dueOf(x); if (d) ev.push({ uid: code + '-c-' + x.id, title: title(x), date: d, desc: x.note }); });
  items('pay').filter(x => !x.done && isISO(x.due)).forEach(x => ev.push({ uid: code + '-y-' + x.id, title: 'Pay: ' + x.t + ' ' + M(x.amt), date: x.due, desc: x.vendor }));
  items('appt').filter(x => !x.done && isISO(x.date)).forEach(x => ev.push({ uid: code + '-a-' + x.id, title: title(x), date: x.date, time: x.time, loc: x.place, desc: x.note }));
  if (!ev.length) return toast(t('nothingCal'));
  download('bothsides.ics', ics(ev), 'text/calendar;charset=utf-8');
};
A.other = () => { const u = location.origin + '/#k=' + S.key; openModal(`<h3 class="h">${t('otherPhone')}</h3><p class="tiny">${t('otherNote')}</p><div class="qr">${qrSvg(u)}</div><div class="copy"><code>${esc(u)}</code><button class="ic" data-a="copy" data-v="${esc(u)}" aria-label="copy">${ic('copy')}</button></div><div class="btns"><button class="btn ghost" data-a="close">${t('close')}</button></div>`); };
A.backup = () => { const out = { app: 'bothsides', code: S.w && S.w.code, at: new Date().toISOString(), items: {} }; Object.keys(S.it).forEach(s => { out.items[s] = items(s).map(x => { const o = Object.assign({}, x); delete o._tok; delete o._u; return o; }); }); download('bothsides-backup-' + todayISO() + '.json', JSON.stringify(out, null, 1), 'application/json'); };
A.logout = el => { if (sure(el)) signOut(false); };
A.w = el => { V.w = el.dataset.v; renderWelcome(); };
A.create = async el => {
  const v = collect(app, WF);
  if (!v.pc) return toast(t('needPc'));
  busy(el, 1);
  try {
    const r = await api('POST', '/api/create', { pc: v.pc, seed: seedOf(v) }, false);
    S.key = r.key; LS.set('bs_key', r.key); V.w = 'show'; renderWelcome(); scrollTo(0, 0);
  } catch (e) { busy(el, 0); toast(t(e.status === 403 ? 'badPc' : e.status === 429 ? 'busy' : e.net ? 'net' : 'err')); }
};
A.enterkey = async el => {
  const k = normKey(($('#kin') || {}).value || ''); if (k.length < 20) return toast(t('badKey'));
  busy(el, 1); const old = S.key; S.key = k;
  try {
    const r = await api('GET', '/api/all');
    LS.set('bs_key', k); V.w = null; S.w = r.w; S.it = {}; S.srv = r.now || 0; S.loaded = true; ingest(r.items, true); render();
  } catch (e) { S.key = old; busy(el, 0); toast(t(e.status === 401 ? 'badKey' : e.net ? 'net' : 'err')); }
};
A.cont = () => { V.w = null; S.loaded = false; S.w = null; render(); load(); };
A.rv = el => { gKeep(); P.rv = el.dataset.v; render(); };
A.st = el => { gKeep(); P.rc = Math.min(Math.max(1, P.d.g.inv || 1), Math.max(1, P.rc + Number(el.dataset.v))); render(); };
A.gev = el => { gKeep(); const id = el.dataset.id; P.er[id] = P.er[id] === 0 ? 1 : 0; render(); };
A.rsend = async el => {
  if (!P.rv) return; gKeep(); busy(el, 1);
  const y = P.rv !== 'n', er = {}; (P.d.ev || []).forEach(e => { er[e.id] = P.er[e.id] === 0 ? 0 : 1; });
  try { P.d = await api('POST', '/api/g/' + P.tok, { rsvp: P.rv, rc: y ? P.rc : 0, rm: P.rm || '', al: y ? P.al || '' : '', ml: y ? Array.from({ length: P.rc }, (_, i) => P.ml[i] || '') : [], nm: y && P.rc > 1 ? Array.from({ length: P.rc }, (_, i) => P.nm[i] || '') : [], er }, false); gInit(); P.edit = false; render(); scrollTo(0, 0); toast(t('saved')); }
  catch (e) { busy(el, 0); toast(t(e.net ? 'net' : 'err')); }
};
A.redit = () => { gInit(); P.edit = true; render(); };
A.gmis = async el => { const id = el.dataset.id, md = P.d.g.md || []; try { P.d = await api('POST', '/api/g/' + P.tok, { mis: id, done: md.indexOf(id) < 0 }, false); render(); } catch (e) { toast(t('net')); } };
A.gics = () => { const st = P.d.set || {}, loc = [st.venue, st.addr].filter(Boolean).join(', '); const ev = (P.d.ev || []).filter(e => isISO(e.date) && P.d.g.er[e.id] !== 0).map(e => ({ uid: 'wedding-' + e.id + '-' + P.tok, title: evName(e, st) + ' · ' + coupleTxt(st), date: e.date, time: e.time, dur: 180, loc: e.place || loc })); download('wedding.ics', ics(ev.length ? ev : [{ uid: 'wedding-' + P.tok, title: t('icsWedding', { c: coupleTxt(st) }), date: st.date, time: st.time, dur: 300, loc }]), 'text/calendar;charset=utf-8'); };
A.hck = async el => {
  const id = el.dataset.id, x = (P.d.tasks || []).find(k => k.id === id); if (!x) return;
  const done = x.done ? 0 : 1; x.done = done; render();
  try { P.d = await api('POST', '/api/h/' + P.tok, { task: id, done }, false); render(); } catch (e) { x.done = done ? 0 : 1; render(); toast(t('net')); }
};
A.dopen = el => { const g = (P.d.guests || []).find(x => x.id === el.dataset.id); if (!g) return; P.m = { id: g.id, cc: g.ci ? (g.cc || 1) : (g.rsvp === 'y' && g.rc ? g.rc : g.inv || 1) }; dModal(); };
A.dst = el => { P.m.cc = Math.min(50, Math.max(1, P.m.cc + Number(el.dataset.v))); const b = $('#dcc'); if (b) b.textContent = N(P.m.cc); };
A.dci = async el => { busy(el, 1); try { const r = await api('POST', '/api/d/' + P.tok, { gid: P.m.id, cc: P.m.cc }, false); closeModal(); toast(t('welcomeIn', { n: r.g.name })); dLoad(true); } catch (e) { busy(el, 0); toast(t(e.net ? 'net' : 'err')); } };
A.dundo = async el => { if (!sure(el)) return; try { await api('POST', '/api/d/' + P.tok, { gid: P.m.id, undo: 1 }, false); closeModal(); toast(t('undone')); dLoad(true); } catch (e) { toast(t('net')); } };
A.cst = el => { P.cc = Math.min(50, Math.max(1, P.cc + Number(el.dataset.v))); render(); };
A.csave = async el => { busy(el, 1); try { P.d = await api('POST', '/api/d/' + P.dt, { gt: P.tok, cc: P.cc }, false); P.d.g.already = false; render(); toast(t('saved')); } catch (e) { busy(el, 0); toast(t('net')); } };
A.cundo = async el => { if (!sure(el)) return; try { P.d = await api('POST', '/api/d/' + P.dt, { gt: P.tok, undo: 1 }, false); P.undone = true; render(); } catch (e) { toast(t('net')); } };
A.mstart = el => { const n = (($('#mpn') || {}).value || '').trim(); if (!n) return toast(t('nameFirst')); misPost({ name: n }, el); };
A.mck = el => { if (!P.pt) { toast(t('nameFirst')); const i = $('#mpn'); if (i) i.focus(); return; } const id = el.dataset.id; misPost({ mis: id, done: P.md.indexOf(id) < 0 }, null); };

/* ---------- photo ---------- */
function loadPhoto(file) {
  const u = URL.createObjectURL(file), im = new Image();
  im.onload = () => {
    let w = 1000, q = .82, src = '';
    for (let i = 0; i < 6; i++) { const k = Math.min(1, w / im.width), c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); src = c.toDataURL('image/jpeg', q); if (src.length < 230000) break; w *= .8; q -= .06; }
    URL.revokeObjectURL(u); if (src.length < 250000) save('photo', 'main', { src }); else toast(t('err'));
  };
  im.onerror = () => { URL.revokeObjectURL(u); toast(t('err')); };
  im.src = u;
}

/* ---------- events + start ---------- */
document.addEventListener('click', e => {
  const el = e.target.closest('[data-a]'); if (!el) return;
  const f = A[el.dataset.a]; if (!f) return;
  if (el.dataset.a === 'bgclose' && e.target !== el) return;
  if (el.tagName === 'A' && el.getAttribute('href') === '#' && !/^(share|thank|hsend)$/.test(el.dataset.a)) e.preventDefault();
  f(el, e);
});
document.addEventListener('input', e => {
  const el = e.target;
  if (el.id === 'gq') { V.q = el.value; const b = $('#glist'); if (b) b.innerHTML = guestList(); }
  else if (el.id === 'dq') { P.q = el.value; const b = $('#dlist'); if (b) b.innerHTML = doorList(); }
  else if (el.id === 'imp') { const h = $('#imph'); if (h) h.textContent = t('importCount', { n: N(parseImp(el.value).length) }); }
  else if (el.dataset && el.dataset.h) { const h = el.parentNode.querySelector('.hint'); if (h) h.textContent = el.value ? fmtDual(el.value) : (el.dataset.ht || ''); }
});
document.addEventListener('change', e => { if (e.target.closest && e.target.closest('#tbl-g')) tbSum(); });
document.addEventListener('change', e => {
  if (e.target.closest && e.target.closest('#tbl-g')) tbSum();
  if (e.target.id === 'phf' && e.target.files[0]) loadPhoto(e.target.files[0]);
  if (e.target.id === 'glang') { gKeep(); setLang(e.target.value); LS.set('bs_gl_' + P.tok, lang); render(); }
});
let drag = null;
document.addEventListener('dragstart', e => { const g = e.target.closest && e.target.closest('[data-g]'); if (!g) return; drag = g.dataset.g; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', drag); });
document.addEventListener('dragover', e => { const d = drag && e.target.closest && e.target.closest('[data-drop]'); $$('.dz').forEach(x => { if (x !== d) x.classList.remove('dz'); }); if (d) { e.preventDefault(); d.classList.add('dz'); } });
document.addEventListener('drop', e => { const d = drag && e.target.closest && e.target.closest('[data-drop]'); if (!d) return; e.preventDefault(); const id = drag, to = d.dataset.drop || null; drag = null; const g = (S.it.guest || {})[id]; if (g && (g.table || null) !== to) save('guest', id, { table: to }); else render(); });
document.addEventListener('dragend', () => { drag = null; $$('.dz').forEach(x => x.classList.remove('dz')); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && $('#modal').innerHTML) closeModal();
  if (e.key === 'Enter' && e.target.id === 'kin') A.enterkey($('[data-a=enterkey]'));
  if (e.key === 'Enter' && e.target.id === 'mpn') A.mstart($('[data-a=mstart]'));
});
document.addEventListener('focusout', () => setTimeout(() => { if (S.dirty) softRender(); }, 80));

function boot() {
  setLang('en'); applyTheme({});
  const m = location.pathname.match(/^\/([ihtdcm])\/([A-Z2-9]{16})$/);
  if (m) { P.kind = m[1]; P.tok = m[2]; ({ i: guestPage, h: helperPage, t: teamPage, d: doorPage, c: checkinPage, m: missionPage })[m[1]](); return; }
  const hk = !DEMO && location.hash.match(/k=([A-Za-z0-9-]{20,40})/);
  if (hk) { S.key = normKey(hk[1]); LS.set('bs_key', S.key); history.replaceState(null, '', '/'); }
  setInterval(sync, DEMO ? 4000 : 30000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) sync(); });
  window.addEventListener('online', () => { flush().then(sync); });
  if (!S.key) return renderWelcome();
  const c = DEMO ? null : jparse(LS.get('bs_c'));
  if (c && c.k === S.key.slice(0, 8) && c.w) { S.w = c.w; S.it = c.it || {}; }
  Q.forEach(op => hold(op, 1));
  render(); load();
}
boot();
})();
