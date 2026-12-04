const question = document.querySelector('#question');
const toast = document.querySelector('#toast');
const showToast = (message) => { toast.textContent = message; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 2600); };
document.querySelectorAll('.quick-prompts button').forEach((button) => button.addEventListener('click', () => { question.value = button.textContent; question.focus(); }));
document.querySelector('#askBtn').addEventListener('click', () => { if (!question.value.trim()) { question.focus(); showToast('Pehle apna sawaal likhiye.'); return; } showToast('Aapka sawaal CIVIQ tak pahunch gaya.'); });
document.querySelector('#micBtn').addEventListener('click', () => showToast('Voice help jald available hoga.'));
document.querySelectorAll('.nav-item').forEach((item) => item.addEventListener('click', () => { document.querySelectorAll('.nav-item').forEach((nav) => nav.classList.remove('active')); item.classList.add('active'); }));
