"use strict";
const data=window.ACADEMIC; data.publications=window.PUBLICATIONS;
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const authorText=s=>esc(s).replace(/\bOmara,? T\b/g, match=>"<strong>"+match+"</strong>");
const safeUrl=s=>/^(https:\/\/|assets\/)/i.test(s??"")?s:"";
const external=(url,label,cls="")=>safeUrl(url)?`<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`:"";
const fill=(id,value)=>{$(id).textContent=value;};
const iconPaths={
 particles:'<circle cx="14" cy="15" r="4"/><circle cx="31" cy="26" r="6"/><path d="M11 36l9-5 6 6-7 5zM28 7l10 4-5 8-7-4z"/>',
 spectrum:'<path d="M5 41V7M5 41h39M9 30l5-4 4 6 5-19 5 22 5-11 5 3 5-11"/>',
 water:'<path d="M24 4C20 13 10 23 10 31a14 14 0 0028 0C38 23 28 13 24 4zM15 33c1 5 4 8 9 9"/>',
 flask:'<path d="M18 5h12M20 5v14L8 39a4 4 0 004 5h24a4 4 0 004-5L28 19V5M14 30h20M20 35h.1M27 39h.1"/>'
};
const icon=name=>`<svg class="research-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name]??iconPaths.particles}</svg>`;
["name","affiliation","headline","summary","biography","experience"].forEach(k=>fill(k,data[k]));
const links=data.profiles.map(p=>external(p.url,p.label)).join("");
$("profile-links").innerHTML=links;$("contact-links").innerHTML=links;
if(safeUrl(data.portrait)){let image=document.createElement("img");image.src=data.portrait;image.alt="Portrait of Dr. Timothy OMARA";image.addEventListener("load",()=>{$("hero-image").classList.add("portrait");$("hero-image").setAttribute("aria-label",image.alt);$("hero-image").append(image);$("visual-caption").innerHTML=`<strong>${esc(data.portraitName||data.name)}</strong><span class="portrait-affiliation">Makerere University</span>`;});}
else {let image=new Image();image.onload=()=>{$("hero-image").classList.add("with-image");$("hero-image").setAttribute("aria-label","Illustrative laboratory scene, not an actual research facility");$("visual-caption").innerHTML="<span>ILLUSTRATIVE RESEARCH IMAGE</span><strong>From the laboratory to Lake Victoria.</strong>";};image.src="assets/research-hero.png";}
$("portrait-note").textContent=data.portrait?"":"Professional portrait to be added.";
$("portrait-note").hidden=!!data.portrait;
const contactEmails=[data.personalEmail,data.email].filter(email=>email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email));
if(contactEmails.length){$("email-link").innerHTML=contactEmails.map(email=>`<a class="text-link" href="mailto:${esc(email)}">${esc(email)}</a>`).join("<br>");}
$("education").innerHTML=data.education.map(x=>`<div class="education-item"><span>${esc(x.year)}</span><div><strong>${esc(x.degree)}</strong><p>${esc(x.institution)}</p></div></div>`).join("");
$("research-grid").innerHTML=data.research.map(x=>`<article class="research-card">${icon(x.icon)}<h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></article>`).join("");
const featured=data.publications.filter(x=>x.featuredRank).sort((a,b)=>a.featuredRank-b.featuredRank);
$("featured-list").innerHTML=featured.map(x=>`<article class="featured-card${x.image?"":" featured-text-only"}">
${x.image?`<figure class="featured-figure"><a href="${esc(x.doi)}" target="_blank" rel="noopener noreferrer"><img src="${esc(x.image)}" alt="${esc(x.caption)}" loading="lazy" referrerpolicy="no-referrer"><span class="image-fallback">View original figure on the publisher's website</span></a><figcaption>${esc(x.caption)}<br><span>${esc(x.credit)} · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">Licence</a></span></figcaption></figure>`:""}
<div class="featured-content"><div class="pub-category">${esc(x.topic)} · ${x.year}</div><h3>${esc(x.title)}</h3><p class="pub-meta">${authorText(x.authors)}</p><p class="pub-meta"><em>${esc(x.journal)}</em></p><p class="feature-summary">${esc(x.summary)}</p>${external(x.doi,"Read article","text-link")}</div></article>`).join("");
document.querySelectorAll('.featured-figure img').forEach(img=>{const fallback=img.parentElement.querySelector('.image-fallback'); const failed=()=>{img.hidden=true;fallback.style.display='grid';};img.addEventListener('error',failed);if(img.complete&&!img.naturalWidth)failed();});
$("memberships").innerHTML=data.memberships.map(x=>`<li>${esc(x)}</li>`).join("");
$("editorial").innerHTML=data.editorial.map(x=>typeof x==="string"?`<li>${esc(x)}</li>`:`<li><em>${esc(x.role)}</em>, ${esc(x.journal)}. ${esc(x.period)}.</li>`).join("");
// Presentation citations: bold Timothy Omara and underline the nominated presenter.
const presentationAuthors=x=>(x.authors||"").split(",").map(a=>{
 const name=a.trim();let out=esc(name);
 if(/^Omara(?: T)?$/i.test(name))out=`<strong>${out}</strong>`;
 if(name===x.presenter)out=`<u>${out}</u>`;
 return out;
}).join(", ");
const presentationTitle=x=>{
 let title=esc(x.title);
 for(const term of x.italicTerms||[])title=title.replace(esc(term),`<i>${esc(term)}</i>`);
 return title;
};
const presentationEvent=x=>{
 const event=esc(x.event);
 const link=x.url&&/^https?:\/\//i.test(x.url)?`<a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${event}</a>`:event;
 return `<i>${link}, ${esc(x.date)}. ${esc(x.venue)}.${x.presented?` Presented ${esc(x.presented)}.`:""}</i>`;
};
$("presentation-list").innerHTML=(data.conferencePresentations||[]).map(x=>`<article class="conference presentation"><span>${esc(x.year)}</span><div><h3>${presentationTitle(x)}</h3>${x.authors?`<p class="presentation-authors">${presentationAuthors(x)}.</p>`:""}<p class="presentation-event">In: ${presentationEvent(x)}</p></div></article>`).join("");
$("conference-list").innerHTML=data.conferences.map(x=>`<article class="conference"><span>${esc(x.year)}</span><div><h3>${safeUrl(x.url)?external(x.url,x.title,"text-link"):esc(x.title)}</h3><p class="pub-meta">${esc(x.place)}</p>${x.theme?`<p><i>${esc(x.theme)}</i></p>`:""}${x.text?`<p>${esc(x.text)}</p>`:""}</div></article>`).join("");
const topics=[...new Set(data.publications.map(x=>x.category))].sort();
const years=[...new Set(data.publications.map(x=>x.year))].sort((a,b)=>b-a);
$("pub-year").innerHTML+=years.map(x=>`<option value="${x}">${x}</option>`).join("");
let limit=10;
$("pub-topic").innerHTML+=[...topics].map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join("");
function renderPublications(){
 const query=$("pub-search").value.trim().toLowerCase();const topic=$("pub-topic").value;const year=$("pub-year").value;
 const rows=data.publications.filter(x=>(!topic||x.category===topic)&&(!year||String(x.year)===year)&&(!query||[x.title,x.authors,x.year,x.journal,x.category].join(" ").toLowerCase().includes(query))).sort((a,b)=>b.year-a.year);
 fill("pub-count",`Showing ${Math.min(limit,rows.length)} of ${rows.length} matching publications · ${data.publications.length} total`); $("show-more").hidden=rows.length<=limit;
 $("pub-list").innerHTML=rows.length?rows.slice(0,limit).map(x=>`<article class="pub-item"><div class="pub-year">${esc(x.year)}</div><div><div class="pub-category">${esc(x.category)}</div><h3 class="pub-title">${esc(x.title)}</h3><p class="pub-meta">${authorText(x.authors)}</p><p class="pub-meta">${esc(x.journal)}</p></div>${external(x.doi,"View publication","button light")}</article>`).join(""):'<p>No publications match this search. Try another term or reset the filters.</p>';
}
function resetPublications(){limit=10;renderPublications();} $("pub-search").addEventListener("input",resetPublications);$("pub-topic").addEventListener("change",resetPublications);$("pub-year").addEventListener("change",resetPublications);$("show-more").addEventListener("click",()=>{limit+=10;renderPublications();});renderPublications();
$("project-list").innerHTML=data.projects.map(x=>`<article class="project-card"><div class="status">${esc(x.status)}</div><h3>${esc(x.title)}${x.scientificName?` (<i>${esc(x.scientificName)}</i>)`:""}</h3><p>${esc(x.text)}</p>${external(x.url,x.link,"text-link")}</article>`).join("");
const gallery=(data.gallery||[]).filter(x=>safeUrl(x.image));
$("research-gallery").hidden=!gallery.length;
$("gallery-list").innerHTML=gallery.map(x=>`<figure class="gallery-card"><a href="${esc(x.image)}" target="_blank" rel="noopener noreferrer"><img src="${esc(x.image)}" alt="${esc(x.alt||x.caption||"Research activity photograph")}" loading="lazy"></a>${x.caption?`<figcaption>${esc(x.caption)}${x.credit?`<small>Photo: ${esc(x.credit)}</small>`:""}${x.url?`<small>${external(x.url,x.link||"Read publication","text-link")}</small>`:""}</figcaption>`:""}</figure>`).join("");
$("grant-list").innerHTML=data.grants.map(x=>`<article class="grant-card"><div class="grant-date">${esc(x.date)}</div><h4>${esc(x.title)}</h4><strong>${esc(x.funder)}</strong>${x.amount?`<div class="grant-amount">${esc(x.amount)}</div>`:""}<p>${esc(x.text)}</p>${x.poster?`<p class="poster-citation">${esc(x.poster.authors).replace(/\bOmara T\b/g,"<u>Omara T</u>")} ${esc(x.poster.title)} In: <i>${esc(x.poster.event)}</i> <i>${esc(x.poster.organiser)}</i></p>`:""}${x.url?external(x.url,x.link||"Read publication","text-link"):""}</article>`).join("");
$("student-list").innerHTML=data.supervision.map(x=>`<article class="student-card"><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></article>`).join("");
const upcomingEvents=data.upcomingEvents||[];
if(upcomingEvents.length){
  $("news-list").insertAdjacentHTML("beforebegin",`<section aria-labelledby="upcoming-events-heading"><h3 class="subhead" id="upcoming-events-heading">Upcoming events</h3><div class="news-list">${upcomingEvents.map(x=>`<article class="news-item"><time>${esc(x.date)}</time><div><p class="pub-meta"><strong>${esc(x.type)}</strong></p><h3>${esc(x.title)}</h3><p>${esc(x.location)}</p><p>${esc(x.text)}</p></div></article>`).join("")}</div></section><h3 class="subhead">Latest news</h3>`);
}
$("news-list").innerHTML=data.news.map(x=>`<article class="news-item"><time>${esc(x.date)}</time><div><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p>${external(x.url,"Read publication","text-link")}</div></article>`).join("");
fill("year",new Date().getFullYear());
const menu=document.querySelector(".menu-toggle");
function closeMenu(){menu.setAttribute("aria-expanded","false");$("nav").classList.remove("open");}
menu.addEventListener("click",()=>{const open=menu.getAttribute("aria-expanded")==="true";if(open)closeMenu();else{menu.setAttribute("aria-expanded","true");$("nav").classList.add("open");}});
$("nav").querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu();});
