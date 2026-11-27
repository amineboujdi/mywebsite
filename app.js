var FREE=40;
var P=[
{id:1,n:"Écouteurs sans fil",c:"Électronique",p:12.9,o:34,s:8200,r:4.5,e:"🎧",bg:"#d9d4ff"},
{id:2,n:"Montre connectée",c:"Électronique",p:24.5,o:59,s:5100,r:4.3,e:"⌚",bg:"#cfe8ff"},
{id:3,n:"Coque de téléphone",c:"Électronique",p:3.2,o:9,s:21000,r:4.6,e:"📱",bg:"#ffd9de"},
{id:4,n:"Robe d’été fleurie",c:"Mode",p:14.9,o:39,s:9400,r:4.4,e:"👗",bg:"#ffe3c2"},
{id:5,n:"Baskets légères",c:"Mode",p:27,o:55,s:6300,r:4.2,e:"👟",bg:"#d4f3e4"},
{id:6,n:"Sac bandoulière",c:"Mode",p:11.5,o:28,s:7700,r:4.5,e:"👜",bg:"#f3d6ff"},
{id:7,n:"Lampe de chevet LED",c:"Maison",p:8.9,o:22,s:4800,r:4.7,e:"💡",bg:"#fff1b8"},
{id:8,n:"Set de 6 tasses",c:"Maison",p:13.4,o:30,s:3900,r:4.4,e:"☕",bg:"#ffe0cc"},
{id:9,n:"Organisateur de cuisine",c:"Maison",p:7.8,o:19,s:11200,r:4.6,e:"🧺",bg:"#d1f0f0"},
{id:10,n:"Palette de maquillage",c:"Beauté",p:9.9,o:26,s:15000,r:4.5,e:"💄",bg:"#ffd0e4"},
{id:11,n:"Sérum visage",c:"Beauté",p:6.5,o:18,s:12400,r:4.3,e:"🧴",bg:"#e2efd0"},
{id:12,n:"Ballon de football",c:"Sport",p:15.9,o:36,s:5600,r:4.6,e:"⚽",bg:"#d6e4ff"}
];
var cart={},cat="Tout",$=function(i){return document.getElementById(i)};
function eur(n){return n.toLocaleString("fr-FR",{style:"currency",currency:"EUR"})}
function pct(p){return Math.round((1-p.p/p.o)*100)}
function cats(){
 var list=["Tout"].concat(P.map(function(p){return p.c}).filter(function(c,i,a){return a.indexOf(c)===i}));
 $("cats").innerHTML="";
 list.forEach(function(c){
  var b=document.createElement("button");b.type="button";b.className="chip";b.textContent=c;
  b.setAttribute("aria-pressed",c===cat);
  b.onclick=function(){cat=c;cats();draw()};
  $("cats").appendChild(b);
 });
}
function draw(){
 var t=$("q").value.trim().toLowerCase(),s=$("sort").value;
 var L=P.filter(function(p){return (cat==="Tout"||p.c===cat)&&(p.n.toLowerCase().indexOf(t)>-1||p.c.toLowerCase().indexOf(t)>-1)});
 L.sort(function(a,b){return s==="asc"?a.p-b.p:s==="desc"?b.p-a.p:s==="disc"?pct(b)-pct(a):b.s-a.s});
 var g=$("grid");g.innerHTML="";
 if(!L.length){g.innerHTML='<div class="empty">Aucun produit trouvé. Essayez un autre mot ou une autre catégorie.</div>';return}
 L.forEach(function(p){
  var d=document.createElement("div");d.className="card";
  d.innerHTML='<div class="pic" style="background:'+p.bg+'"><span class="tag">-'+pct(p)+'%</span><span aria-hidden="true">'+p.e+'</span></div>'
  +'<div class="info"><h3>'+p.n+'</h3><div class="meta">★ '+p.r.toString().replace(".",",")+' · '+p.s.toLocaleString("fr-FR")+' vendus</div>'
  +'<div class="price"><b>'+eur(p.p)+'</b><s>'+eur(p.o)+'</s></div><button class="add" type="button">Ajouter au panier</button></div>';
  d.querySelector(".add").onclick=function(){cart[p.id]=(cart[p.id]||0)+1;renderCart();$("msg").textContent=""};
  g.appendChild(d);
 });
}
function renderCart(){
 var tot=0,n=0,box=$("items");box.innerHTML="";
 P.forEach(function(p){
  var q=cart[p.id];if(!q)return;
  tot+=q*p.p;n+=q;
  var l=document.createElement("div");l.className="line";
  l.innerHTML='<span class="e">'+p.e+'</span><div>'+p.n+'<br><span class="meta">'+eur(p.p)+'</span></div><span class="q"><button type="button" aria-label="Retirer un">−</button><b>'+q+'</b><button type="button" aria-label="Ajouter un">+</button></span>';
  var b=l.querySelectorAll("button");
  b[0].onclick=function(){cart[p.id]--;if(!cart[p.id])delete cart[p.id];renderCart()};
  b[1].onclick=function(){cart[p.id]++;renderCart()};
  box.appendChild(l);
 });
 if(!n)box.innerHTML='<p class="meta">Votre panier est vide. Ajoutez un produit pour commencer.</p>';
 $("cnt").textContent=n;$("tot").textContent=eur(tot);
 $("bar").style.width=Math.min(100,tot/FREE*100)+"%";
 $("ship").textContent=tot>=FREE?"Livraison offerte !":"Plus que "+eur(FREE-tot)+" pour la livraison offerte";
 $("pay").disabled=!n;
}
$("pay").onclick=function(){cart={};renderCart();$("msg").textContent="Commande confirmée. Merci !"};
$("open").onclick=function(){$("cart").classList.add("open")};
$("close").onclick=function(){$("cart").classList.remove("open")};
$("q").oninput=draw;$("sort").onchange=draw;
var end=Date.now()+6*3600*1000;
function tick(){var s=Math.max(0,Math.floor((end-Date.now())/1000));
 function z(n){return String(n).padStart(2,"0")}
 $("clock").textContent=z(Math.floor(s/3600))+":"+z(Math.floor(s%3600/60))+":"+z(s%60)}
tick();setInterval(tick,1000);
cats();draw();renderCart();
