// Get elements
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Handle form submission
taskForm.addEventListener("submit", (e) => {
  e.preventDefault(); // prevent page reload

  const taskText = taskInput.value.trim();

  if (taskText === "") return;

  // Create a new list item
  const li = document.createElement("li");
  li.classList.add("task-item");

  // Task text span
  const span = document.createElement("span");
  span.textContent = taskText;

  // Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "❌";
  deleteBtn.classList.add("delete-btn");

  // Mark complete button
  const doneBtn = document.createElement("button");
  doneBtn.textContent = "✔️";
  doneBtn.classList.add("done-btn");

  // Append everything
  li.appendChild(span);
  li.appendChild(doneBtn);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);

  // Clear input
  taskInput.value = "";

  // Event for delete
  deleteBtn.addEventListener("click", () => {
    li.remove();
  });

  // Event for mark done
  doneBtn.addEventListener("click", () => {
    li.classList.toggle("completed");
  });
});
