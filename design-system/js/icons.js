'use strict';
const $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>Array.from(p.querySelectorAll(s));
const symbols={
down:'M6 9l6 6 6-6',close:'M6 6l12 12M6 18L18 6',menu:'M3 6h18M3 12h18M3 18h18',
play:'M7 4.8Q7 3 8.5 4L20 11Q21.5 12 20 13L8.5 20Q7 21 7 19Z',
pause:'M6 5h3v14H6zM15 5h3v14h-3z',check:'M4.5 12l5 5 10-10',plus:'M4 12h16M12 4v16',
monitor:'M4 4h16q2 0 2 2v9q0 2-2 2H4q-2 0-2-2V6q0-2 2-2ZM12 17v4M8 21h8',phone:'M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM11 18h2',
calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM7 3v4M17 3v4M3 10h18M8.5 15l2.5 2.5 4.5-4.5',
route:'M9 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM21 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM9 7h8a2.5 2.5 0 0 1 0 5H7a2.5 2.5 0 0 0 0 5h8',
call:'M5 3h4l1.5 5-2.4 2.3q1.8 3.8 5.6 5.6l2.3-2.4 5 1.5v4q0 2-2 2C10 20 4 14 3 5q0-2 2-2Z',
elevator:'M3 21V3h18v18zM7 21V8h10v13M12 8v13M10 5.5h4',wind:'M3 9h10a3 3 0 1 0-3-3M2 13h17a2.5 2.5 0 1 0-2.5-2.5M4 17h8a2.5 2.5 0 1 1-2.5 2.5',
bolt:'M14 2L4 14h7l-1 8 10-12h-7z',drop:'M12 2C10 6 5 11 5 15a7 7 0 0 0 14 0c0-4-5-9-7-13zM8.5 15q.5 3 3.5 3',crane:'M3 21h18M5 21V6l3-4 3 4v15M3 6h15l3 3H3zM18 9v6a1.5 1.5 0 1 1-3 0M5 10l6 5-6 5',
grid:'M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z',
expand:'M4 9V4h5M15 4h5v5M4 15v5h5M15 20h5v-5',replay:'M3 11a9 9 0 1 1 2 7M3 4v7h7',
swatch:'M4 3h6v15a3 3 0 0 1-6 0ZM10 10l6-6 4 4-10 10M14 15h7v6H7M7 18v-.2',
offline:'M3 3l18 18M6 6L2 9M9.5 5A16 16 0 0 1 22 9M5 13a10 10 0 0 1 5-3M15 10q2 .2 4 3M8 17q4-4 8 0M12 20v.3',
cloud:'M6 18a4 4 0 0 1-1-8 7 7 0 0 1 14-1 5 5 0 0 1 0 9M9 15l3 3 4-5',
user:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0',
headset:'M3 14v-3a9 9 0 0 1 18 0v7q0 3-3 3h-5M3 12h4v6H3zM21 12h-4v6h4z',
book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
pin:'M12 22s-8-7-8-13a8 8 0 0 1 16 0c0 6-8 13-8 13ZM15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
file:'M5 2h10l4 4v16H5zM14 2v5h5M9 12h6M9 16h5',chat:'M4 4h16v13H9l-5 4zM8 9h8M8 12h5',
camera:'M3 7h4l2-3h6l2 3h4v13H3ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
pen:'M4 16L16 4q2-2 4 0t0 4L8 20l-5 1zM14 6l4 4M13 21h8',bell:'M4 17h16q-2-2-2-5V9a6 6 0 0 0-12 0v3q0 3-2 5M10 20q2 3 4 0M12 2v1',
layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
sales:'M4 20V4h16v16zM7 15l4-5 3 2 3-5',
arrow:'M4 12h16M14 6l6 6-6 6',escalator:'M2 17h5l9-10h6M2 21h7l9-10h4M2 17v4M22 7v4',
door:'M3 21V9l9-6 9 6v12M6 21v-9h12v9M6 15h12M6 18h12',flame:'M12 22a7 7 0 0 0 7-7c0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-3 3-5 5-5 8a7 7 0 0 0 7 7Z',download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5'
};
function icon(name){return '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="'+(['play','pause'].includes(name)?'currentColor':'none')+'" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="'+symbols[name]+'"/></svg>'}
$$('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)');

