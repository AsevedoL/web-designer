const showRelated = document.querySelectorAll('.js-related');
const elementRelated = document.querySelectorAll('.element-related section');

function activateItem(index) {
  // remove de todas
  elementRelated.forEach((section) => {
    section.classList.remove('ativo');
  });

  // adiciona somente na section correta
  elementRelated[index].classList.add('ativo');
}

showRelated.forEach((relatedE, index) => {
  relatedE.addEventListener('click', () => {
    activateItem(index);
  });
});
