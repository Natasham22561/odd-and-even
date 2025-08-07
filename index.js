// ==== STATE VARIABLES ====
let numberBank = [];
let oddNumbers = [];
let evenNumbers = [];

// ==== COMPONENT FUNCTION to create a section with a list ====
function NumberList(title, numbers) {
  const section = document.createElement('section');
  section.style.marginBottom = '1rem';

  const heading = document.createElement('h2');
  heading.textContent = title;
  section.appendChild(heading);

  if (numbers.length === 0) {
    const emptyMsg = document.createElement('p');
    emptyMsg.textContent = '(none)';
    section.appendChild(emptyMsg);
  } else {
    const ul = document.createElement('ul');
    for (const number of numbers) {
      const li = document.createElement('li');
      li.textContent = number;
      ul.appendChild(li);
    }
    section.appendChild(ul);
  }
  return section;
}

// ==== RENDER FUNCTION ====
function renderApp() {
  // Remove previous app container if it exists
  const existingApp = document.getElementById('app');
  if (existingApp) {
    existingApp.remove();
  }

  // Create root app container
  const app = document.createElement('div');
  app.id = 'app';
  app.style.fontFamily = 'Arial, sans-serif';
  app.style.maxWidth = '400px';
  app.style.margin = '20px auto';
  app.style.padding = '1rem';
  app.style.border = '1px solid #ccc';
  app.style.borderRadius = '8px';
  app.style.backgroundColor = '#fff';

  // Title
  const title = document.createElement('h1');
  title.textContent = 'Odds and Events';
  title.style.textAlign = 'center';
  app.appendChild(title);

  // --- Number input form ---
  const form = document.createElement('form');

  const input = document.createElement('input');
  input.type = 'number';
  input.name = 'numberInput';
  input.placeholder = 'Enter a number';
  input.required = true;
  input.style.fontSize = '1rem';
  input.style.padding = '0.25rem 0.5rem';
  input.style.width = '60%';
  form.appendChild(input);

  const addButton = document.createElement('button');
  addButton.type = 'submit';
  addButton.textContent = 'Add number';
  addButton.style.marginLeft = '0.5rem';
  form.appendChild(addButton);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const val = input.value.trim();
    if (val === '') return;

    const number = Number(val);

    if (!Number.isInteger(number)) {
      alert('Please enter a valid integer.');
      return;
    }

    numberBank.push(number);
    input.value = '';
    renderApp();
  });

  app.appendChild(form);

  // --- Sorting buttons ---
  const buttonsDiv = document.createElement('div');
  buttonsDiv.style.margin = '1rem 0';
  buttonsDiv.style.textAlign = 'center';

  const sortOneBtn = document.createElement('button');
  sortOneBtn.textContent = 'Sort 1';
  sortOneBtn.style.marginRight = '1rem';
  sortOneBtn.disabled = numberBank.length === 0;
  buttonsDiv.appendChild(sortOneBtn);

  const sortAllBtn = document.createElement('button');
  sortAllBtn.textContent = 'Sort All';
  sortAllBtn.disabled = numberBank.length === 0;
  buttonsDiv.appendChild(sortAllBtn);

  app.appendChild(buttonsDiv);

  // --- Add event listeners after app elements exist ---
  sortOneBtn.addEventListener('click', () => {
    if (numberBank.length === 0) return;
    const num = numberBank.shift();
    if (num % 2 === 0) {
      evenNumbers.push(num);
    } else {
      oddNumbers.push(num);
    }
    renderApp();
  });

  sortAllBtn.addEventListener('click', () => {
    while (numberBank.length > 0) {
      const num = numberBank.shift();
      if (num % 2 === 0) {
        evenNumbers.push(num);
      } else {
        oddNumbers.push(num);
      }
    }
    renderApp();
  });

  // --- Display sections ---
  app.appendChild(NumberList('Number Bank', numberBank));

  const categoriesDiv = document.createElement('div');
  categoriesDiv.style.display = 'flex';
  categoriesDiv.style.justifyContent = 'space-between';

  const oddSection = NumberList('Odd Numbers', oddNumbers);
  oddSection.style.width = '48%';
  const evenSection = NumberList('Even Numbers', evenNumbers);
  evenSection.style.width = '48%';

  categoriesDiv.appendChild(oddSection);
  categoriesDiv.appendChild(evenSection);

  app.appendChild(categoriesDiv);

  // Append to document body
  document.body.appendChild(app);
}

// Initial render when page loads
renderApp();