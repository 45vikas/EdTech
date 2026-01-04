const courses = [
  {
    title: "Frontend Basics",
    category: "Frontend",
    level: "Beginner",
    price: "Free"
  },
  {
    title: "Advanced JavaScript",
    category: "Frontend",
    level: "Advanced",
    price: "Paid"
  },
  {
    title: "Backend Fundamentals",
    category: "Backend",
    level: "Beginner",
    price: "Free"
  }
];

const courseContainer = document.getElementById("courseContainer");
const categoryFilter = document.getElementById("categoryFilter");
const levelFilter = document.getElementById("levelFilter");

function displayCourses(courseList) {
  courseContainer.innerHTML = "";

  courseList.forEach(course => {
    const card = document.createElement("div");
    card.className = "course-card";

    card.innerHTML = `
      <h3>${course.title}</h3>
      <p>Category: ${course.category}</p>
      <p>Level: ${course.level}</p>
      <p>Price: ${course.price}</p>
      <button>Enroll Now</button>
    `;

    courseContainer.appendChild(card);
  });
}

function filterCourses() {
  let filtered = courses;

  if (categoryFilter.value !== "All") {
    filtered = filtered.filter(c => c.category === categoryFilter.value);
  }

  if (levelFilter.value !== "All") {
    filtered = filtered.filter(c => c.level === levelFilter.value);
  }

  displayCourses(filtered);
}

categoryFilter.addEventListener("change", filterCourses);
levelFilter.addEventListener("change", filterCourses);

// Initial render
displayCourses(courses);
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent =
    document.body.classList.contains("dark") ? "☀️" : "🌙";
});
