/*LOAD HEADER and FOOTER in all pages*/
window.addEventListener('DOMContentLoaded', () => {
  // Load Header
  fetch('header.html')
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.text();
    })
    .then(data => {
      document.getElementById('header-container').innerHTML = data;
    })
    .catch(error => {
      console.error('Error loading header:', error);
    });



  // Load Footer
  fetch('footer.html')
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.text();
    })
    .then(data => {
      document.getElementById('footer').innerHTML = data;
    })
    .catch(error => {
      console.error('Error loading footer:', error);
    });
});



/*WEB-LISTVIEW html PAGE */
/*expand less*/
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".expand-less").forEach(function (img) {
    img.addEventListener("click", function () {
      const filterHeader = img.parentElement;
      const filterBlock = filterHeader.nextElementSibling;
      if (filterBlock && filterBlock.classList.contains("filter-block")) {
        filterBlock.classList.toggle("hidden");
      }
    });
  });
});



/* To add selected checkbox's value in filter-section */
document.addEventListener("DOMContentLoaded", function () {
  // Helper to get label text for a filter input
  function getLabelText(input) {
    const label = input.closest('.filter-content')?.querySelector('label');
    return label ? label.textContent.trim() : input.value;
  }

  // Add or remove filter tags
  function updateFilterTags() {
    const filterTagsContainer = document.querySelector('.filters .filter-tags');

    // Add null check
    if (!filterTagsContainer) {
      return;
    }

    filterTagsContainer.innerHTML = ''; // Clear all tags
   



    // Get all checked checkboxes and radios in sidebar
    const checkedInputs = document.querySelectorAll('.sidebar input[type="checkbox"]:checked, .sidebar input[type="radio"]:checked');
    checkedInputs.forEach(input => {
      if (input.id === "any") return;

      const tag = document.createElement('span');
      tag.className = 'filter-tag';
      tag.textContent = getLabelText(input);

      // Add remove button
      const removeBtn = document.createElement('button');
      removeBtn.className = 'remove-filter';
      removeBtn.innerHTML = '&times;';
      removeBtn.onclick = function () {
        input.checked = false;
        input.dispatchEvent(new Event('change', { bubbles: true }));
      };

      tag.appendChild(removeBtn);
      filterTagsContainer.appendChild(tag);
    });
  }

  // event listener for changes on all sidebar checkboxes and radios
  document.querySelectorAll('.sidebar input[type="checkbox"], .sidebar input[type="radio"]').forEach(input => {
    input.addEventListener('change', updateFilterTags);
  });

  // evet Listener for "Clear All Filter" button
  const clearBtn = document.querySelector('.filters button');
  if (clearBtn) {
    clearBtn.addEventListener('click', function () {
      document.querySelectorAll('.sidebar input[type="checkbox"], .sidebar input[type="radio"]').forEach(input => {
        if (input.checked) {
          input.checked = false;
          input.dispatchEvent(new Event('change', { bubbles: true }));
        }
      });
    });
  }

  // Initial population on page load
  updateFilterTags();
});



/* button b/w grid and listview in WEB-LISTVIEW page */
document.addEventListener("DOMContentLoaded", function () {
  const gridBtn = document.getElementById('gridBtn');
  const listBtn = document.getElementById('listBtn');
  const gridView = document.querySelector('.grid-view');
  const listView = document.querySelector('.list-view');

  if (gridBtn && listBtn && gridView && listView) {
    gridBtn.addEventListener('click', function () {
      gridView.style.display = 'flex';
      listView.style.display = 'none';
      gridBtn.classList.add('active');
      listBtn.classList.remove('active');
    });

    listBtn.addEventListener('click', function () {
      gridView.style.display = 'none';
      listView.style.display = 'flex';
      listBtn.classList.add('active');
      gridBtn.classList.remove('active');
    });
  }
});
