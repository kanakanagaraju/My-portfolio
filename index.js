// ========== GLOBAL STORAGE ==========
let skillsData = JSON.parse(localStorage.getItem('portfolioSkills')) || [];
let projectsData = JSON.parse(localStorage.getItem('portfolioProjects')) || [];
let certsData = JSON.parse(localStorage.getItem('portfolioCerts')) || [];

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', function() {
  renderAllSkills();
  renderAllProjects();
  renderAllCerts();
});

// ========== TAB SWITCHING ==========
function showTab(e, tabName) {
  e.preventDefault();
  
  // Hide all panels
  document.querySelectorAll('.tab-panel').forEach(panel => {
    panel.classList.remove('active');
  });
  
  // Remove active from all buttons
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  
  // Show selected panel
  document.getElementById(tabName).classList.add('active');
  e.target.classList.add('active');
}

// ========== SKILLS SECTION ==========
function toggleSkillForm() {
  const form = document.getElementById('skill-form-box');
  form.style.display = form.style.display === 'none' ? 'block' : 'none';
}

function submitSkill() {
  const name = document.getElementById('skill-name-input').value.trim();
  const imageInput = document.getElementById('skill-image-input');

  if (!name) {
    alert('Please enter skill name');
    return;
  }

  if (!imageInput.files[0]) {
    alert('Please select an image');
    return;
  }

  const file = imageInput.files[0];
  if (!file.type.startsWith('image/')) {
    alert('Please select an image file');
    return;
  }

  const reader = new FileReader();
  reader.onload = function(e) {
    skillsData.push({
      id: Date.now(),
      name: name,
      image: e.target.result
    });
    localStorage.setItem('portfolioSkills', JSON.stringify(skillsData));
    
    document.getElementById('skill-name-input').value = '';
    imageInput.value = '';
    document.getElementById('skill-form-box').style.display = 'none';
    renderAllSkills();
  };
  reader.readAsDataURL(file);
}

function deleteSkill(id) {
  skillsData = skillsData.filter(s => s.id !== id);
  localStorage.setItem('portfolioSkills', JSON.stringify(skillsData));
  renderAllSkills();
}

function renderAllSkills() {
  const container = document.getElementById('skills-container');
  
  if (skillsData.length === 0) {
    container.innerHTML = '<p class="empty-msg">No skills added yet. Click "Add Skill" to get started!</p>';
    return;
  }

  let html = '';
  skillsData.forEach(skill => {
    html += `
      <div class="skill-card">
        <button class="card-delete-btn" onclick="deleteSkill(${skill.id})" title="Delete">×</button>
        <img src="${skill.image}" alt="${skill.name}" class="skill-image" />
        <h4>${skill.name}</h4>
      </div>
    `;
  });
  container.innerHTML = html;
}

// ========== PROJECTS SECTION ==========
function toggleProjectForm() {
  const form = document.getElementById('project-form-box');
  form.style.display = form.style.display === 'none' ? 'block' : 'none';
}

function submitProject() {
  const name = document.getElementById('project-name-input').value.trim();
  const desc = document.getElementById('project-desc-input').value.trim();
  const tags = document.getElementById('project-tags-input').value.trim();
  const demo = document.getElementById('project-demo-input').value.trim();
  const code = document.getElementById('project-code-input').value.trim();
  const imageInput = document.getElementById('project-image-input');

  if (!name || !desc) {
    alert('Please enter project name and description');
    return;
  }

  if (!imageInput.files[0]) {
    alert('Please select an image');
    return;
  }

  const file = imageInput.files[0];
  if (!file.type.startsWith('image/')) {
    alert('Please select an image file');
    return;
  }

  const reader = new FileReader();
  reader.onload = function(e) {
    projectsData.push({
      id: Date.now(),
      name: name,
      description: desc,
      tags: tags ? tags.split(',').map(t => t.trim()) : [],
      demoUrl: demo,
      sourceUrl: code,
      image: e.target.result
    });
    localStorage.setItem('portfolioProjects', JSON.stringify(projectsData));
    
    document.getElementById('project-name-input').value = '';
    document.getElementById('project-desc-input').value = '';
    document.getElementById('project-tags-input').value = '';
    document.getElementById('project-demo-input').value = '';
    document.getElementById('project-code-input').value = '';
    imageInput.value = '';
    document.getElementById('project-form-box').style.display = 'none';
    renderAllProjects();
  };
  reader.readAsDataURL(file);
}

function deleteProject(id) {
  projectsData = projectsData.filter(p => p.id !== id);
  localStorage.setItem('portfolioProjects', JSON.stringify(projectsData));
  renderAllProjects();
}

function renderAllProjects() {
  const container = document.getElementById('projects-container');
  
  if (projectsData.length === 0) {
    container.innerHTML = '<p class="empty-msg">No projects added yet. Click "Add Project" to showcase your work!</p>';
    return;
  }

  let html = '';
  projectsData.forEach(project => {
    const tagsHtml = project.tags.map(tag => `<span class="tag">${tag}</span>`).join('');
    html += `
      <div class="project-card">
        <button class="card-delete-btn" onclick="deleteProject(${project.id})" title="Delete">×</button>
        <img src="${project.image}" alt="${project.name}" class="project-image" />
        <div class="project-content">
          <h4>${project.name}</h4>
          <p>${project.description}</p>
          ${tagsHtml ? `<div class="tags-group">${tagsHtml}</div>` : ''}
          <div class="project-links">
            ${project.demoUrl ? `<a href="${project.demoUrl}" target="_blank" class="link-btn demo">Demo</a>` : ''}
            ${project.sourceUrl ? `<a href="${project.sourceUrl}" target="_blank" class="link-btn code">Code</a>` : ''}
          </div>
        </div>
      </div>
    `;
  });
  container.innerHTML = html;
}

// ========== CERTIFICATES SECTION ==========
function toggleCertForm() {
  const form = document.getElementById('cert-form-box');
  form.style.display = form.style.display === 'none' ? 'block' : 'none';
}

function submitCert() {
  const name = document.getElementById('cert-name-input').value.trim();
  const issuer = document.getElementById('cert-issuer-input').value.trim();
  const date = document.getElementById('cert-date-input').value.trim();
  const skills = document.getElementById('cert-skills-input').value.trim();
  const url = document.getElementById('cert-url-input').value.trim();
  const imageInput = document.getElementById('cert-image-input');

  if (!name || !issuer || !date) {
    alert('Please enter certificate name, issuer, and date');
    return;
  }

  if (!imageInput.files[0]) {
    alert('Please select an image');
    return;
  }

  const file = imageInput.files[0];
  if (!file.type.startsWith('image/')) {
    alert('Please select an image file');
    return;
  }

  const reader = new FileReader();
  reader.onload = function(e) {
    certsData.push({
      id: Date.now(),
      name: name,
      issuer: issuer,
      date: date,
      skills: skills ? skills.split(',').map(s => s.trim()) : [],
      url: url,
      image: e.target.result
    });
    localStorage.setItem('portfolioCerts', JSON.stringify(certsData));
    
    document.getElementById('cert-name-input').value = '';
    document.getElementById('cert-issuer-input').value = '';
    document.getElementById('cert-date-input').value = '';
    document.getElementById('cert-skills-input').value = '';
    document.getElementById('cert-url-input').value = '';
    imageInput.value = '';
    document.getElementById('cert-form-box').style.display = 'none';
    renderAllCerts();
  };
  reader.readAsDataURL(file);
}

function deleteCert(id) {
  certsData = certsData.filter(c => c.id !== id);
  localStorage.setItem('portfolioCerts', JSON.stringify(certsData));
  renderAllCerts();
}

function renderAllCerts() {
  const container = document.getElementById('certs-container');
  
  if (certsData.length === 0) {
    container.innerHTML = '<p class="empty-msg">No certificates added yet. Click "Add Certificate" to add your achievements!</p>';
    return;
  }

  let html = '';
  certsData.forEach(cert => {
    const skillsHtml = cert.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('');
    html += `
      <div class="cert-card">
        <button class="card-delete-btn" onclick="deleteCert(${cert.id})" title="Delete">×</button>
        <img src="${cert.image}" alt="${cert.name}" class="cert-image" />
        <div class="cert-content">
          <h4>${cert.name}</h4>
          <p class="cert-issuer">${cert.issuer} • ${cert.date}</p>
          ${skillsHtml ? `<div class="skills-group">${skillsHtml}</div>` : ''}
          ${cert.url ? `<a href="${cert.url}" target="_blank" class="cert-link">View Certificate</a>` : ''}
        </div>
      </div>
    `;
  });
  container.innerHTML = html;
}

// ========== EMAIL FUNCTION ==========
function sendEmail() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const address = document.getElementById("linkedin").value.trim();
  const message = document.getElementById("message").value.trim();
  const formStatus = document.getElementById("formStatus");

  if (!name || !email || !phone || !address || !message) {
    formStatus.textContent = "❗ Please fill in all fields.";
    formStatus.style.color = "red";
    return;
  }

  emailjs.send("service_q96vt7b", "template_rlfp745", {
    from_name: name,
    from_email: email,
    phone: phone,
    Address: address,
    message: message
  }).then(
    () => {
      formStatus.textContent = "✅ Message sent successfully!";
      formStatus.style.color = "green";
      document.getElementById("contactForm").reset();
    },
    (error) => {
      formStatus.textContent = "❌ Failed to send. Please try again.";
      formStatus.style.color = "red";
      console.error("EmailJS Error:", error);
    }
  );
}
