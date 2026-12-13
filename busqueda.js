"use strict";
const q = new URLSearchParams(location.search).get("q") || "";
const normalize = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
document.querySelector("#q").value=q;
const items=[...document.querySelectorAll("#results article")];
let count=0;
for(const item of items){const match=normalize(item.dataset.keywords).includes(normalize(q));item.hidden=!match;if(match)count++;}
document.querySelector("#result-title").textContent=q ? `Resultados para «${q}»` : "Todos los cursos";
document.querySelector("#status").textContent=count===0 ? "No se han encontrado cursos. Prueba otro término." : `${count} curso${count===1?"":"s"} disponible${count===1?"":"s"}.`;
