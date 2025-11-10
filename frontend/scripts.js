const API = 'http://localhost:3000/api';

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('regForm');
  const refreshBtn = document.getElementById('refreshBtn');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const payload = {
      name: document.getElementById('name').value.trim(),
      roll_no: document.getElementById('roll_no').value.trim(), 
      email: document.getElementById('email').value.trim(),
      branch: document.getElementById('branch').value.trim(),
      department: document.getElementById('department').value.trim(),
      phone: document.getElementById('phone').value.trim(),
      event_name: document.getElementById('event_name').value.trim()
    };

    //  Basic Required Field Check
    if (!payload.name || !payload.email || !payload.event_name) {
      alert('Please fill required fields.');
      return;
    }

    // PHONE VALIDATION: must be EXACTLY 10 digits
    if (payload.phone && (payload.phone.length !== 10 || isNaN(payload.phone))) {
      alert('Phone number must be 10 digits only.');
      return;
    }

    try {
      const res = await fetch(`${API}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Error');

   
      const msg = document.getElementById('successMsg');
      msg.innerText = '✅ Registered Successfully!';
      msg.style.color = 'green';
      msg.style.fontWeight = 'bold';

      setTimeout(() => {
        msg.innerText = '';
      }, 3000);

      form.reset();
      loadList();

    } catch (err) {
      console.error(err);
      alert('Error: ' + err.message);
    }
  });

  refreshBtn.addEventListener('click', loadList);
  loadList();
});

async function loadList() {
  try {
    const res = await fetch(`${API}/registrations`);
    const rows = await res.json();

    const tbody = document.querySelector('#listTable tbody');
    tbody.innerHTML = '';

    rows.forEach(r => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${r.id}</td>
        <td>${escapeHtml(r.name)}</td>
        <td>${escapeHtml(r.roll_no || '')}</td> 
        <td>${escapeHtml(r.email)}</td>
        <td>${escapeHtml(r.branch || '')}</td>
        <td>${escapeHtml(r.department || '')}</td>
        <td>${escapeHtml(r.phone || '')}</td>
        <td>${escapeHtml(r.event_name)}</td>
        <td>${new Date(r.registration_time).toLocaleString()}</td>
        <td><button onclick="deleteReg(${r.id})">Delete</button></td>
      `;
      tbody.appendChild(tr);
    });

  } catch (err) {
    console.error(err);
  }
}

async function deleteReg(id) {
  if (!confirm('Delete this registration?')) return;

  try {
    const res = await fetch(`${API}/registrations/${id}`, { method: 'DELETE' });
    if (!res.ok) {
      const d = await res.json();
      throw new Error(d.message || 'Error');
    }
    loadList();
  } catch (err) {
    console.error(err);
    alert('Error deleting: ' + err.message);
  }
}

function escapeHtml(text) {
  if (!text) return '';
  return text.replace(/[&<>"']/g, (m) => ({
    '&':'&amp;',
    '<':'&lt;',
    '>':'&gt;',
    '"':'&quot;',
    "'":"&#39;"
  }[m]));
}
