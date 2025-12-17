// Update year
document.getElementById("year").textContent = new Date().getFullYear();

// Load members from localStorage
const aboutGrid = document.getElementById("aboutGrid");
let members = JSON.parse(localStorage.getItem("members")) || [];

// Function to render members
function renderMembers() {
  aboutGrid.innerHTML = "";
  members.forEach((member, index) => {
    const card = document.createElement("div");
    card.className = "col-sm-6 col-md-4 col-lg-3";
    card.innerHTML = `
      <div class="card glass h-100 text-center">
        <img src="${member.image}" class="card-img-top" alt="${member.name}">
        <div class="card-body">
          <h5 class="card-title">${member.name}</h5>
          <p class="card-text">${member.role}</p>
          <button class="delete-btn" onclick="deleteMember(${index})">Delete</button>
        </div>
      </div>
    `;
    aboutGrid.appendChild(card);
  });
}

// Delete member
function deleteMember(index) {
  members.splice(index, 1);
  localStorage.setItem("members", JSON.stringify(members));
  renderMembers();
}

// Add About Member dynamically
const aboutForm = document.getElementById("aboutForm");

aboutForm.addEventListener("submit", function(e){
  e.preventDefault();

  const name = document.getElementById("memberName").value;
  const role = document.getElementById("memberRole").value;
  const imageInput = document.getElementById("memberImage");
  const file = imageInput.files[0];

  if(file){
    const reader = new FileReader();
    reader.onload = function(){
      const imgSrc = reader.result;

      // Add member to array and save in localStorage
      members.push({ name: name, role: role, image: imgSrc });
      localStorage.setItem("members", JSON.stringify(members));

      renderMembers(); // re-render the member list

      aboutForm.reset();
      const modal = bootstrap.Modal.getInstance(document.getElementById('aboutModal'));
      modal.hide();
    }
    reader.readAsDataURL(file);
  }
});

// Initial render on page load
renderMembers();
