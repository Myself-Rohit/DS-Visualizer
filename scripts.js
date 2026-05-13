// Data structures
let array = [];
let stack = [];
let queue = [];
let linkedList = [];

// Tab switching
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    const tabName = this.getAttribute("data-tab");
    switchTab(tabName);
  });
});

function switchTab(tabName) {
  // Hide all tabs
  document.querySelectorAll(".tab-content").forEach((tab) => {
    tab.classList.remove("active");
  });
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.classList.remove("active");
  });

  // Show selected tab
  document.getElementById(tabName).classList.add("active");
  event.target.classList.add("active");
}

// ==================== ARRAY OPERATIONS ====================
function arrayInsert() {
  const value = parseInt(document.getElementById("arrayInput").value);
  const index = parseInt(document.getElementById("arrayIndex").value);

  if (isNaN(value)) {
    showMessage("arrayInfo", "Please enter a valid value");
    return;
  }

  if (!isNaN(index) && index >= 0 && index <= array.length) {
    array.splice(index, 0, value);
    showMessage("arrayInfo", `✓ Inserted ${value} at index ${index}`);
  } else if (isNaN(index)) {
    array.push(value);
    showMessage("arrayInfo", `✓ Appended ${value} to end`);
  } else {
    showMessage("arrayInfo", "Invalid index");
    return;
  }

  document.getElementById("arrayInput").value = "";
  document.getElementById("arrayIndex").value = "";
  renderArray();
}

function arrayDelete() {
  const index = parseInt(document.getElementById("arrayIndex").value);

  if (isNaN(index)) {
    showMessage("arrayInfo", "Please enter an index to delete");
    return;
  }

  if (index >= 0 && index < array.length) {
    const deleted = array.splice(index, 1);
    showMessage("arrayInfo", `✓ Deleted ${deleted[0]} from index ${index}`);
    renderArray();
  } else {
    showMessage("arrayInfo", "Invalid index");
  }

  document.getElementById("arrayIndex").value = "";
}

function arraySearch() {
  const value = parseInt(document.getElementById("arrayInput").value);

  if (isNaN(value)) {
    showMessage("arrayInfo", "Please enter a value to search");
    return;
  }

  const index = array.indexOf(value);
  if (index !== -1) {
    showMessage("arrayInfo", `✓ Found ${value} at index ${index}`);
    highlightArrayItem(index);
  } else {
    showMessage("arrayInfo", `✗ Value ${value} not found`);
  }
}

function arrayClear() {
  array = [];
  showMessage("arrayInfo", "Array cleared");
  renderArray();
}

function renderArray() {
  const container = document.getElementById("arrayVis");
  container.innerHTML = "";

  if (array.length === 0) {
    container.innerHTML = '<div class="empty-state">Array is empty</div>';
    return;
  }

  array.forEach((value, index) => {
    const item = document.createElement("div");
    item.className = "array-item";
    item.innerHTML = `${value}<div class="array-item-index">${index}</div>`;
    container.appendChild(item);
  });
}

function highlightArrayItem(index) {
  const items = document.querySelectorAll(".array-item");
  items[index].classList.add("highlight");
  setTimeout(() => items[index].classList.remove("highlight"), 600);
}

// ==================== STACK OPERATIONS ====================
function stackPush() {
  const value = parseInt(document.getElementById("stackInput").value);

  if (isNaN(value)) {
    showMessage("stackInfo", "Please enter a valid value");
    return;
  }

  stack.push(value);
  showMessage("stackInfo", `✓ Pushed ${value}`);
  document.getElementById("stackInput").value = "";
  renderStack();
}

function stackPop() {
  if (stack.length === 0) {
    showMessage("stackInfo", "✗ Stack is empty (underflow)");
    return;
  }

  const value = stack.pop();
  showMessage("stackInfo", `✓ Popped ${value}`);
  renderStack();
}

function stackPeek() {
  if (stack.length === 0) {
    showMessage("stackInfo", "✗ Stack is empty");
    return;
  }

  const value = stack[stack.length - 1];
  showMessage("stackInfo", `✓ Top element: ${value}`);
  highlightStackTop();
}

function stackClear() {
  stack = [];
  showMessage("stackInfo", "Stack cleared");
  renderStack();
}

function renderStack() {
  const container = document.getElementById("stackVis");
  container.innerHTML = "";

  if (stack.length === 0) {
    container.innerHTML = '<div class="empty-state">Stack is empty</div>';
    return;
  }

  stack.forEach((value, index) => {
    const item = document.createElement("div");
    item.className = "stack-item";
    if (index === stack.length - 1) {
      item.classList.add("top");
      item.innerHTML = `${value}<span class="stack-label">Top</span>`;
    } else {
      item.innerHTML = value;
    }
    container.appendChild(item);
  });
}

function highlightStackTop() {
  const items = document.querySelectorAll(".stack-item");
  const topItem = items[items.length - 1];
  topItem.classList.add("highlight");
  setTimeout(() => topItem.classList.remove("highlight"), 600);
}

// ==================== QUEUE OPERATIONS ====================
function queueEnqueue() {
  const value = parseInt(document.getElementById("queueInput").value);

  if (isNaN(value)) {
    showMessage("queueInfo", "Please enter a valid value");
    return;
  }

  queue.push(value);
  showMessage("queueInfo", `✓ Enqueued ${value}`);
  document.getElementById("queueInput").value = "";
  renderQueue();
}

function queueDequeue() {
  if (queue.length === 0) {
    showMessage("queueInfo", "✗ Queue is empty (underflow)");
    return;
  }

  const value = queue.shift();
  showMessage("queueInfo", `✓ Dequeued ${value}`);
  renderQueue();
}

function queuePeek() {
  if (queue.length === 0) {
    showMessage("queueInfo", "✗ Queue is empty");
    return;
  }

  const value = queue[0];
  showMessage("queueInfo", `✓ Front element: ${value}`);
  highlightQueueFront();
}

function queueClear() {
  queue = [];
  showMessage("queueInfo", "Queue cleared");
  renderQueue();
}

function renderQueue() {
  const container = document.getElementById("queueVis");
  container.innerHTML = "";

  if (queue.length === 0) {
    container.innerHTML = '<div class="empty-state">Queue is empty</div>';
    return;
  }

  queue.forEach((value, index) => {
    const item = document.createElement("div");
    item.className = "queue-item";
    if (index === 0) {
      item.classList.add("front");
    }
    if (index === queue.length - 1) {
      item.classList.add("rear");
    }
    item.innerHTML = value;
    container.appendChild(item);
  });
}

function highlightQueueFront() {
  const items = document.querySelectorAll(".queue-item");
  items[0].classList.add("highlight");
  setTimeout(() => items[0].classList.remove("highlight"), 600);
}

// ==================== LINKED LIST OPERATIONS ====================
class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

function llInsert() {
  const value = parseInt(document.getElementById("llInput").value);
  const position = parseInt(document.getElementById("llIndex").value);

  if (isNaN(value)) {
    showMessage("llInfo", "Please enter a valid value");
    return;
  }

  const newNode = new Node(value);

  if (linkedList.length === 0 || isNaN(position)) {
    newNode.next = linkedList.length > 0 ? linkedList[0] : null;
    linkedList.unshift(newNode);
    showMessage("llInfo", `✓ Inserted ${value} at beginning`);
  } else if (position >= 0 && position <= linkedList.length) {
    if (position === 0) {
      newNode.next = linkedList[0];
      linkedList[0] = newNode;
    } else {
      newNode.next = linkedList[position];
      linkedList[position - 1].next = newNode;
      linkedList.splice(position, 0, newNode);
    }
    showMessage("llInfo", `✓ Inserted ${value} at position ${position}`);
  } else {
    showMessage("llInfo", "Invalid position");
    return;
  }

  document.getElementById("llInput").value = "";
  document.getElementById("llIndex").value = "";
  renderLinkedList();
}

function llDelete() {
  const position = parseInt(document.getElementById("llIndex").value);

  if (isNaN(position)) {
    showMessage("llInfo", "Please enter a position to delete");
    return;
  }

  if (position >= 0 && position < linkedList.length) {
    const deleted = linkedList.splice(position, 1);
    if (position > 0 && position - 1 < linkedList.length) {
      linkedList[position - 1].next =
        position < linkedList.length ? linkedList[position] : null;
    }
    showMessage(
      "llInfo",
      `✓ Deleted ${deleted[0].value} from position ${position}`,
    );
    renderLinkedList();
  } else {
    showMessage("llInfo", "Invalid position");
  }

  document.getElementById("llIndex").value = "";
}

function llSearch() {
  const value = parseInt(document.getElementById("llInput").value);

  if (isNaN(value)) {
    showMessage("llInfo", "Please enter a value to search");
    return;
  }

  for (let i = 0; i < linkedList.length; i++) {
    if (linkedList[i].value === value) {
      showMessage("llInfo", `✓ Found ${value} at position ${i}`);
      highlightLLNode(i);
      return;
    }
  }

  showMessage("llInfo", `✗ Value ${value} not found`);
}

function llReverse() {
  linkedList.reverse();
  showMessage("llInfo", `✓ Linked list reversed`);
  renderLinkedList();
}

function llClear() {
  linkedList = [];
  showMessage("llInfo", "Linked list cleared");
  renderLinkedList();
}

function renderLinkedList() {
  const container = document.getElementById("llVis");
  container.innerHTML = "";

  if (linkedList.length === 0) {
    container.innerHTML = '<div class="empty-state">Linked list is empty</div>';
    return;
  }

  linkedList.forEach((node, index) => {
    const nodeDiv = document.createElement("div");
    nodeDiv.className = "ll-node";

    const box = document.createElement("div");
    box.className = "ll-box";
    box.textContent = node.value;

    nodeDiv.appendChild(box);

    if (index < linkedList.length - 1) {
      const arrow = document.createElement("div");
      arrow.className = "ll-arrow";
      arrow.textContent = "→";
      nodeDiv.appendChild(arrow);
    } else {
      const nullBox = document.createElement("div");
      nullBox.className = "ll-null";
      nullBox.textContent = "null";
      nodeDiv.appendChild(nullBox);
    }

    container.appendChild(nodeDiv);
  });
}

function highlightLLNode(index) {
  const boxes = document.querySelectorAll(".ll-box");
  boxes[index].classList.add("highlight");
  setTimeout(() => boxes[index].classList.remove("highlight"), 600);
}

// ==================== UTILITY FUNCTIONS ====================
function showMessage(elementId, message) {
  const element = document.getElementById(elementId);
  element.textContent = message;
  setTimeout(() => {
    element.textContent = "";
  }, 3000);
}

// Initialize all visualizations
renderArray();
renderStack();
renderQueue();
renderLinkedList();
