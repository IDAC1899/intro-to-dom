const titleElement = document.querySelector('#main-title');
console.dir(titleElement);

const paragraphElement = document.querySelector('.cool');
console.dir(paragraphElement);

const bodyElement = document.querySelector('body');
console.dir(bodyElement);

// Insert lesson header (from lesson content)
const lessonHeader = document.createElement('h1');
lessonHeader.innerHTML = `
  <span class="headline">Intro to the DOM</span>
  <span class="subhead">Element Attributes</span>
`;
bodyElement.insertBefore(lessonHeader, bodyElement.firstChild);

const h2Element = document.createElement('h2');
h2Element.textContent = 'Comments section';
bodyElement.appendChild(h2Element);
console.dir(h2Element);
console.log(h2Element);

let commentsList = document.querySelector('#comments');
if (!commentsList) {
  commentsList = document.createElement('ul');
  commentsList.id = 'comments';
  bodyElement.appendChild(commentsList);
}

const optionTexts = [
  'this is my first option',
  'this is my second option',
  'this is my third option',
];

commentsList.innerHTML = '';
optionTexts.forEach((text) => {
  const listItem = document.createElement('li');
  listItem.textContent = text;
  commentsList.appendChild(listItem);
});

const commentElements = document.querySelectorAll('#comments li');
console.log(commentElements);

commentElements.forEach((commentElement, idx) => {
  commentElement.style.fontSize = '30px';

  if (idx % 2) {
    commentElement.style.backgroundColor = '#a47DAB';
  }
});

let buttonElement = document.querySelector('button');
if (!buttonElement) {
  buttonElement = document.createElement('button');
  buttonElement.textContent = 'Submit';
  bodyElement.appendChild(buttonElement);
}

if (buttonElement) {
  console.log('buttonElement:', buttonElement);

  if (buttonElement.hasAttribute('disabled') === true) {
    buttonElement.removeAttribute('disabled');
    console.log('Removed disabled attribute from button.');
  }

  buttonElement.setAttribute('id', 'submit');
  console.log('Set button id to submit.');

  buttonElement.classList.add('btn');
  console.log('Added btn class to button.');

  buttonElement.classList.remove('btn');
  buttonElement.classList.add('action-button');
  console.log('Replaced btn class with action-button.');

  console.log('Button attributes:', {
    id: buttonElement.getAttribute('id'),
    class: buttonElement.getAttribute('class'),
    hasDisabled: buttonElement.hasAttribute('disabled'),
  });
} else {
  console.warn('No button found in the document.');
}


