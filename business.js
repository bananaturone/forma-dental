const seed = [
  ['09:00 am','Routine cleaning','Sample patient · 30 min','Room 1'],
  ['09:30 am','Smile consultation','Sample patient · 45 min','Room 2'],
  ['10:00 am','Restorative visit','Sample patient · 60 min','Room 1'],
  ['10:30 am','Routine check-up','Sample patient · 30 min','Room 2'],
  ['11:00 am','Follow-up conversation','Sample patient · 30 min','Room 1'],
  ['11:30 am','Everyday care','Sample patient · 45 min','Room 2'],
  ['01:00 pm','Smile consultation','Sample patient · 45 min','Room 1'],
  ['01:30 pm','Routine cleaning','Sample patient · 30 min','Room 2'],
  ['02:00 pm','Restorative visit','Sample patient · 60 min','Room 1'],
  ['02:30 pm','Everyday care','Sample patient · 30 min','Room 2'],
  ['03:00 pm','Follow-up conversation','Sample patient · 30 min','Room 1'],
  ['03:30 pm','Routine check-up','Sample patient · 30 min','Room 2'],
];
const list = document.querySelector('#schedule-list');
const dialog = document.querySelector('#visit-dialog');
const key = 'forma-daybook-visits-v1';
let extra = [];
try { extra = JSON.parse(localStorage.getItem(key) || '[]'); if (!Array.isArray(extra)) extra = []; } catch { extra = []; }
function render() {
  list.replaceChildren();
  [...seed, ...extra].sort((a,b) => a[0].localeCompare(b[0])).forEach(([time,title,detail,room]) => {
    const row = document.createElement('article'); row.className = 'visit';
    const t = document.createElement('time'); t.textContent = time;
    const mark = document.createElement('span'); mark.className = 'visit-mark'; mark.setAttribute('aria-hidden','true');
    const info = document.createElement('div'); info.className = 'visit-info';
    const name = document.createElement('b'); name.textContent = title;
    const sub = document.createElement('small'); sub.textContent = detail;
    const roomTag = document.createElement('span'); roomTag.className = 'room'; roomTag.textContent = room;
    info.append(name,sub); row.append(t,mark,info,roomTag); list.append(row);
  });
}
render();
document.querySelector('#new-visit').addEventListener('click',()=>dialog.showModal());
document.querySelector('#visit-form').addEventListener('submit',event=>{
  if (event.submitter?.value !== 'save') return;
  event.preventDefault();
  const name = document.querySelector('#patient').value.trim();
  if (!name) return;
  const visit = [document.querySelector('#time').value,document.querySelector('#kind').value,`${name} · sample entry`,'Room 1'];
  extra.push(visit);
  try { localStorage.setItem(key,JSON.stringify(extra)); } catch { extra.pop(); alert('Browser storage is unavailable. Your sample visit was not saved.'); return; }
  render(); event.currentTarget.reset(); dialog.close();
});
document.querySelectorAll('.attention li button').forEach(button=>button.addEventListener('click',()=>{
  const done=button.classList.toggle('done'); button.textContent=done?'✓':'○'; button.setAttribute('aria-pressed',String(done));
}));
document.querySelector('#prev-day').addEventListener('click',()=>alert('This daybook sample includes one illustrative day.'));
document.querySelector('#next-day').addEventListener('click',()=>alert('This daybook sample includes one illustrative day.'));
