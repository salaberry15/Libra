
  const btnSearch = document.getElementById('btn-search');
  const inputSearch = document.getElementById('input-search');

  btnSearch.addEventListener('click', () => {
    inputSearch.classList.toggle('show');
    if(inputSearch.classList.contains('show')) {
      inputSearch.focus();
    } else {
      inputSearch.value = '';
    }
  });

