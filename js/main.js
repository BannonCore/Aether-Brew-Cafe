const siteModal=document.getElementById("site-modal");
const modalTitle=document.getElementById("modal-title");
const modalBody=document.getElementById("modal-body");
const menuModal=document.getElementById("menu-modal");
const menuImage=document.getElementById("visual-menu-image");
const menuTabs=[...document.querySelectorAll(".menu-tab")];
let lastFocused=null;

const content={
gallery:{title:"Gallery",body:"<p>The café gallery will showcase venue screenshots, special events and memorable moments with our guests.</p><p>This section is ready for your images when we build the gallery.</p>"},
community:{title:"Our Community",body:"<p>The Aether Brew Café is proudly owned and operated by <strong>The Aetheryte Lounge FC</strong>.</p><p>We are creating a friendly place to relax, meet new people and enjoy events together.</p>"},
discord:{title:"Join Our Discord",body:"<p>Your Discord invitation will open from this button once its invite address has been added.</p><p>Until then, this page remains fully usable without it.</p>"},
bannon:{title:"Meet Bannon",body:"<p><strong>Head Barista</strong></p><p>Welcome to The Aether Brew Café!</p><p>I'm Bannon, and whether you're stopping in after a long adventure or simply looking for a quiet place to relax, I'm always happy to put the kettle on.</p><p><em>“Pull up a chair, friend. The coffee's hot, the pastries are fresh, and there's always room for one more at the table.”</em></p>"},
relax:{title:"Relax & Unwind",body:"<p>A cozy place to take a break after a long day of adventuring.</p>"},
company:{title:"Great Company",body:"<p>Meet new friends, catch up with familiar faces and enjoy a welcoming atmosphere.</p>"},
entertainment:{title:"Live Entertainment",body:"<p>Enjoy music and performances while you relax at the café.</p>"},
"fun-events":{title:"Fun Events",body:"<p>Join our community events, themed evenings and special celebrations.</p>"},
location:{title:"Visit the Café",body:"<p><strong>World:</strong> Sephirot</p><p><strong>Residential District:</strong> Shirogane</p><p><strong>Ward 23 · Plot 49</strong></p>"}
};

const visualMenus={
  coffee:{
    title:"Signature Brews",
    src:"assets/signature-brews.png",
    alt:"Illustrated Signature Brews menu page featuring Espresso con Panna and Creamy Hot Chocolate."
  },
  desserts:{
    title:"Sweet Treats",
    src:"assets/sweet-treats.png",
    alt:"Illustrated Sweet Treats menu page featuring Apple Tart, Honey Croissant and Ginger Cookie."
  },
  meals:{
    title:"Hearty Bites",
    src:"assets/hearty-bites.png",
    alt:"Illustrated Hearty Bites menu page featuring Scrambled Eggs and Finger Sandwich."
  },
  specials:{
    title:"Special Creations",
    src:"assets/special-creations.png",
    alt:"Illustrated Special Creations menu page featuring Chamomile Tea and Pixieberry Cheesecake."
  }
};

function lockPage(){document.body.classList.add("modal-open")}
function unlockPage(){document.body.classList.remove("modal-open")}

function openSiteModal(key,trigger){
  const item=content[key];
  if(!item)return;
  lastFocused=trigger;
  modalTitle.textContent=item.title;
  modalBody.innerHTML=item.body;
  siteModal.classList.add("open");
  siteModal.setAttribute("aria-hidden","false");
  lockPage();
  siteModal.querySelector(".modal-close").focus();
}
function closeSiteModal(){
  siteModal.classList.remove("open");
  siteModal.setAttribute("aria-hidden","true");
  unlockPage();
  if(lastFocused)lastFocused.focus();
}

function renderVisualMenu(category){
  const item=visualMenus[category] || visualMenus.coffee;
  menuTabs.forEach(tab=>{
    const active=tab.dataset.category===category;
    tab.classList.toggle("active",active);
    tab.setAttribute("aria-selected",String(active));
  });
  document.getElementById("menu-title").textContent=item.title;
  menuImage.src=item.src;
  menuImage.alt=item.alt;
}
function openMenu(category,trigger){
  lastFocused=trigger;
  renderVisualMenu(category || "coffee");
  menuModal.classList.add("open");
  menuModal.setAttribute("aria-hidden","false");
  lockPage();
  menuModal.querySelector(".modal-close").focus();
}
function closeMenu(){
  menuModal.classList.remove("open");
  menuModal.setAttribute("aria-hidden","true");
  unlockPage();
  if(lastFocused)lastFocused.focus();
}

document.querySelectorAll(".modal-trigger").forEach(button=>{
  button.addEventListener("click",()=>openSiteModal(button.dataset.modal,button));
});
document.querySelectorAll(".menu-trigger").forEach(button=>{
  button.addEventListener("click",()=>openMenu(button.dataset.category,button));
});
menuTabs.forEach(tab=>tab.addEventListener("click",()=>renderVisualMenu(tab.dataset.category)));
document.querySelectorAll("[data-close-modal]").forEach(el=>el.addEventListener("click",closeSiteModal));
document.querySelectorAll("[data-close-menu]").forEach(el=>el.addEventListener("click",closeMenu));
document.addEventListener("keydown",event=>{
  if(event.key!=="Escape")return;
  if(menuModal.classList.contains("open"))closeMenu();
  else if(siteModal.classList.contains("open"))closeSiteModal();
});


const galleryModal=document.getElementById("gallery-modal");
const galleryMainImage=document.getElementById("gallery-main-image");
const galleryCaption=document.getElementById("gallery-caption");
const galleryThumbs=[...document.querySelectorAll(".gallery-thumb")];
const galleryImages=[
  {
    src:"assets/gallery/cafe-overview.png",
    alt:"Wide overview of The Aether Brew Café interior with blue sofas, tables, crystal lamps and the service counter.",
    caption:"A welcoming overview of the café."
  },
  {
    src:"assets/gallery/cafe-seating-and-counter.png",
    alt:"The Aether Brew Café seating area with blue couches, red tablecloths, glowing crystals and the counter in the background.",
    caption:"Comfortable seating beside the café counter."
  },
  {
    src:"assets/gallery/cafe-service-counter.png",
    alt:"Close view of The Aether Brew Café service counter with baked goods, cakes and glowing crystal decorations.",
    caption:"The counter, where fresh drinks and treats are served."
  },
  {
    src:"assets/gallery/cafe-lounge.png",
    alt:"The lounge area of The Aether Brew Café with blue couches, bookshelves, plants and glowing aether crystals.",
    caption:"A quiet lounge for relaxing with friends."
  }
];
let galleryIndex=0;

function showGalleryImage(index){
  galleryIndex=(index+galleryImages.length)%galleryImages.length;
  const image=galleryImages[galleryIndex];
  galleryMainImage.src=image.src;
  galleryMainImage.alt=image.alt;
  galleryCaption.textContent=image.caption;
  galleryThumbs.forEach((thumb,i)=>{
    thumb.classList.toggle("active",i===galleryIndex);
    thumb.setAttribute("aria-current",i===galleryIndex?"true":"false");
  });
}

function openGallery(trigger){
  lastFocused=trigger;
  showGalleryImage(0);
  galleryModal.classList.add("open");
  galleryModal.setAttribute("aria-hidden","false");
  lockPage();
  galleryModal.querySelector(".gallery-close").focus();
}
function closeGallery(){
  galleryModal.classList.remove("open");
  galleryModal.setAttribute("aria-hidden","true");
  unlockPage();
  if(lastFocused)lastFocused.focus();
}

document.querySelectorAll(".gallery-trigger").forEach(button=>{
  button.addEventListener("click",()=>openGallery(button));
});
document.querySelectorAll("[data-close-gallery]").forEach(element=>{
  element.addEventListener("click",closeGallery);
});
galleryThumbs.forEach(thumb=>{
  thumb.addEventListener("click",()=>showGalleryImage(Number(thumb.dataset.galleryIndex)));
});
document.querySelector(".gallery-arrow.previous").addEventListener("click",()=>showGalleryImage(galleryIndex-1));
document.querySelector(".gallery-arrow.next").addEventListener("click",()=>showGalleryImage(galleryIndex+1));

document.addEventListener("keydown",event=>{
  if(!galleryModal.classList.contains("open"))return;
  if(event.key==="ArrowLeft")showGalleryImage(galleryIndex-1);
  if(event.key==="ArrowRight")showGalleryImage(galleryIndex+1);
  if(event.key==="Escape")closeGallery();
});


const eventsModal=document.getElementById("events-modal");
const eventsList=document.getElementById("events-list");
const eventDetailsIcon=document.getElementById("event-details-icon");
const eventDetailsType=document.getElementById("event-details-type");
const eventDetailsTitle=document.getElementById("event-details-title");
const eventDetailsSummary=document.getElementById("event-details-summary");
const eventDetailsExpect=document.getElementById("event-details-expect");
const eventDetailsSchedule=document.getElementById("event-details-schedule");
let activeEventId="coffee-conversation";

function renderEventList(){
  eventsList.innerHTML=window.AETHER_EVENTS.map(event=>`
    <button class="event-card ${event.id===activeEventId?"active":""}" type="button" data-event-id="${event.id}" role="listitem">
      <span class="event-card-icon" aria-hidden="true">${event.icon}</span>
      <span>
        <small>${event.type}</small>
        <strong>${event.title}</strong>
      </span>
    </button>
  `).join("");

  eventsList.querySelectorAll(".event-card").forEach(card=>{
    card.addEventListener("click",()=>selectEvent(card.dataset.eventId));
  });
}

function selectEvent(id){
  const event=window.AETHER_EVENTS.find(item=>item.id===id)||window.AETHER_EVENTS[0];
  activeEventId=event.id;
  eventDetailsIcon.textContent=event.icon;
  eventDetailsType.textContent=event.type;
  eventDetailsTitle.textContent=event.title;
  eventDetailsSummary.textContent=event.summary;
  eventDetailsExpect.textContent=event.expect;
  eventDetailsSchedule.textContent=event.schedule;

  eventsList.querySelectorAll(".event-card").forEach(card=>{
    const active=card.dataset.eventId===event.id;
    card.classList.toggle("active",active);
    card.setAttribute("aria-pressed",String(active));
  });
}

function openEvents(eventId,trigger){
  lastFocused=trigger;
  activeEventId=eventId||"coffee-conversation";
  renderEventList();
  selectEvent(activeEventId);
  eventsModal.classList.add("open");
  eventsModal.setAttribute("aria-hidden","false");
  lockPage();
  eventsModal.querySelector(".events-close").focus();
}

function closeEvents(){
  eventsModal.classList.remove("open");
  eventsModal.setAttribute("aria-hidden","true");
  unlockPage();
  if(lastFocused)lastFocused.focus();
}

document.querySelectorAll(".events-trigger").forEach(button=>{
  button.addEventListener("click",()=>openEvents(button.dataset.event,button));
});
document.querySelectorAll("[data-close-events]").forEach(element=>{
  element.addEventListener("click",closeEvents);
});
document.addEventListener("keydown",event=>{
  if(event.key==="Escape"&&eventsModal.classList.contains("open"))closeEvents();
});


const communityModal=document.getElementById("community-modal");
const communityContent=document.getElementById("community-content");
const communityTabs=[...document.querySelectorAll(".community-tab")];
let activeCommunityView="overview";

const communityViews={
  overview:{
    title:"Welcome to Our Community",
    icon:"☕",
    html:`
      <figure class="community-welcome-image">
        <img src="assets/community/welcome-community-background.png" alt="The Aether Brew Café interior with chibi-style FFXIV-inspired characters enjoying the café together.">
        <figcaption>Inside The Aether Brew Café</figcaption>
      </figure>
      <p>The Aether Brew Café was created as a friendly place where visitors can unwind, enjoy a warm drink and meet people at their own pace.</p>
      <p>Roleplay is welcome, but never required. Whether you stay for a few minutes or spend the evening with us, there is always room for one more.</p>
      <div class="community-points">
        <div class="community-point"><strong>Welcoming</strong><span>New visitors and regulars are equally welcome.</span></div>
        <div class="community-point"><strong>Relaxed</strong><span>No pressure—simply enjoy the atmosphere.</span></div>
        <div class="community-point"><strong>Community First</strong><span>Friendship is at the heart of the café.</span></div>
      </div>`
  },
  fc:{
    title:"The Aetheryte Lounge FC",
    icon:"✦",
    html:`
      <figure class="fc-logo-figure">
        <img src="assets/community/aetheryte-lounge-fc-logo.gif" alt="The Aetheryte Lounge Free Company logo featuring a glowing blue aetheryte crystal.">
        <figcaption>The Aetheryte Lounge FC</figcaption>
      </figure>
      <p><strong>The Aetheryte Lounge</strong> is the Free Company that owns and operates The Aether Brew Café.</p>
      <p>The FC brings together adventurers who enjoy friendly conversation, community events and spending time together across Eorzea.</p>`
  },
  discord:{
    title:"Join Our Discord",
    icon:"◈",
    html:`
      <p>The Discord is our community hub for café announcements, opening times, live entertainment and upcoming events.</p>
      <p>Join us to keep up with everything brewing at The Aether Brew Café.</p>
      <a class="discord-invite-button" href="https://discord.gg/9XVGeYyPXB" target="_blank" rel="noopener noreferrer">Join The Discord</a>`
  },
  visit:{
    title:"Visit the Café",
    icon:"⌂",
    html:`
      <p>Find The Aether Brew Café in the residential district of Shirogane.</p>
      <div class="community-location">
        <div><span>World</span><strong>Sephirot</strong></div>
        <div><span>District</span><strong>Shirogane</strong></div>
        <div><span>Ward</span><strong>23</strong></div>
        <div><span>Plot</span><strong>49</strong></div>
      </div>
      <button class="community-copy" type="button" id="copy-location">Copy Venue Location</button>
      <p class="copy-status" id="copy-status" aria-live="polite"></p>`
  }
};

function renderCommunity(view){
  const item=communityViews[view]||communityViews.overview;
  activeCommunityView=view in communityViews?view:"overview";
  communityTabs.forEach(tab=>{
    const active=tab.dataset.view===activeCommunityView;
    tab.classList.toggle("active",active);
    tab.setAttribute("aria-selected",String(active));
  });

  communityContent.innerHTML=`
    <article class="community-card">
      <div class="community-icon" aria-hidden="true">${item.icon}</div>
      <h3>${item.title}</h3>
      ${item.html}
    </article>`;

  const copyButton=document.getElementById("copy-location");
  if(copyButton){
    copyButton.addEventListener("click",async()=>{
      const location="Sephirot — Shirogane, Ward 23, Plot 49";
      const status=document.getElementById("copy-status");
      try{
        await navigator.clipboard.writeText(location);
        status.textContent="Venue location copied.";
      }catch(error){
        status.textContent=location;
      }
    });
  }
}

function openCommunity(view,trigger){
  lastFocused=trigger;
  renderCommunity(view||"overview");
  communityModal.classList.add("open");
  communityModal.setAttribute("aria-hidden","false");
  lockPage();
  communityModal.querySelector(".community-close").focus();
}

function closeCommunity(){
  communityModal.classList.remove("open");
  communityModal.setAttribute("aria-hidden","true");
  unlockPage();
  if(lastFocused)lastFocused.focus();
}

document.querySelectorAll(".community-trigger").forEach(button=>{
  button.addEventListener("click",()=>openCommunity(button.dataset.communityView,button));
});
communityTabs.forEach(tab=>{
  tab.addEventListener("click",()=>renderCommunity(tab.dataset.view));
});
document.querySelectorAll("[data-close-community]").forEach(element=>{
  element.addEventListener("click",closeCommunity);
});
document.addEventListener("keydown",event=>{
  if(event.key==="Escape"&&communityModal.classList.contains("open"))closeCommunity();
});


const brewingScreen=document.getElementById("brewing-screen");
const backToTop=document.getElementById("back-to-top");
const siteStatus=document.getElementById("site-status");

window.addEventListener("load",()=>{
  window.setTimeout(()=>{
    brewingScreen?.classList.add("hidden");
    if(siteStatus)siteStatus.textContent="The Aether Brew Café is ready.";
  },750);
});

window.addEventListener("scroll",()=>{
  if(!backToTop)return;
  backToTop.classList.toggle("visible",window.scrollY>500);
},{passive:true});

backToTop?.addEventListener("click",()=>{
  window.scrollTo({top:0,behavior:"smooth"});
  if(siteStatus)siteStatus.textContent="Returned to the top of the café.";
});


const visitModal=document.getElementById("visit-modal");
const visitCopyButton=document.getElementById("visit-copy-button");
const visitCopyStatus=document.getElementById("visit-copy-status");
const cafeLocation="Sephirot — Shirogane, Ward 23, Plot 49";

function openVisitPopup(trigger){
  lastFocused=trigger;
  visitCopyStatus.textContent="";
  visitModal.classList.add("open");
  visitModal.setAttribute("aria-hidden","false");
  lockPage();
  visitModal.querySelector(".visit-close").focus();
}

function closeVisitPopup(){
  visitModal.classList.remove("open");
  visitModal.setAttribute("aria-hidden","true");
  unlockPage();
  if(lastFocused)lastFocused.focus();
}

document.querySelectorAll(".visit-trigger").forEach(button=>{
  button.addEventListener("click",()=>openVisitPopup(button));
});

document.querySelectorAll("[data-close-visit]").forEach(element=>{
  element.addEventListener("click",closeVisitPopup);
});

visitCopyButton?.addEventListener("click",async()=>{
  try{
    await navigator.clipboard.writeText(cafeLocation);
    visitCopyStatus.textContent="Café location copied.";
  }catch(error){
    visitCopyStatus.textContent=cafeLocation;
  }
});

document.addEventListener("keydown",event=>{
  if(event.key==="Escape"&&visitModal.classList.contains("open")){
    closeVisitPopup();
  }
});
