
'use strict';

// ==========================================
// ELEMENT TOGGLE FUNCTION
// ==========================================

const elementToggleFunc = function (elem) {
  if (elem) elem.classList.toggle("active");
};


// ==========================================
// SIDEBAR TOGGLE
// ==========================================

const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

if (sidebar && sidebarBtn) {
  sidebarBtn.addEventListener("click", function () {
    elementToggleFunc(sidebar);
  });
}


// ==========================================
// PAGE NAVIGATION
// ==========================================

const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

navigationLinks.forEach((link) => {

  link.addEventListener("click", function () {

    const targetPage = this.textContent.trim().toLowerCase();

    // Remove active class from all pages
    pages.forEach((page) => {
      page.classList.remove("active");
    });

    // Remove active class from all navigation buttons
    navigationLinks.forEach((navLink) => {
      navLink.classList.remove("active");
    });

    // Activate selected page
    const selectedPage = document.querySelector(
      `[data-page="${targetPage}"]`
    );

    if (selectedPage) {
      selectedPage.classList.add("active");
      this.classList.add("active");

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    }

  });

});


// ==========================================
// PORTFOLIO FILTER
// ==========================================

const filterItems = document.querySelectorAll("[data-filter-item]");
const filterButtons = document.querySelectorAll("[data-filter-btn]");
const selectItems = document.querySelectorAll("[data-select-item]");

const select = document.querySelector("[data-select]");
const selectValue = document.querySelector("[data-selecct-value]");

const filterFunc = function (selectedValue) {

  filterItems.forEach((item) => {

    const category = item.dataset.category;

    if (
      selectedValue === "all" ||
      selectedValue === category
    ) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }

  });

};


// Desktop filter buttons

filterButtons.forEach((button) => {

  button.addEventListener("click", function () {

    const selectedValue = this.textContent.trim().toLowerCase();

    filterFunc(selectedValue);

    // Update active button
    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    this.classList.add("active");

    // Update mobile select label
    if (selectValue) {
      selectValue.textContent = this.textContent.trim();
    }

  });

});


// Mobile dropdown toggle

if (select) {

  select.addEventListener("click", function () {
    elementToggleFunc(this);
  });

}


// Mobile dropdown options

selectItems.forEach((item) => {

  item.addEventListener("click", function () {

    const selectedValue = this.textContent.trim().toLowerCase();

    if (selectValue) {
      selectValue.textContent = this.textContent.trim();
    }

    if (select) {
      select.classList.remove("active");
    }

    filterFunc(selectedValue);

    // Sync desktop filter buttons
    filterButtons.forEach((button) => {

      button.classList.toggle(
        "active",
        button.textContent.trim().toLowerCase() === selectedValue
      );

    });

  });

});


// ==========================================
// CONTACT FORM VALIDATION
// ==========================================

const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

if (form && formBtn) {

  const validateForm = function () {

    if (form.checkValidity()) {
      formBtn.removeAttribute("disabled");
    } else {
      formBtn.setAttribute("disabled", "");
    }

  };

  formInputs.forEach((input) => {

    input.addEventListener("input", validateForm);

  });

  form.addEventListener("submit", function (event) {

    if (!form.checkValidity()) {
      event.preventDefault();
      validateForm();
    }

  });

}


// ==========================================
// OPTIONAL TESTIMONIAL MODAL
// Works only if modal elements exist in HTML
// ==========================================

const testimonialsItem = document.querySelectorAll(
  "[data-testimonials-item]"
);

const modalContainer = document.querySelector(
  "[data-modal-container]"
);

const modalCloseBtn = document.querySelector(
  "[data-modal-close-btn]"
);

const overlay = document.querySelector("[data-overlay]");

const modalImg = document.querySelector("[data-modal-img]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalText = document.querySelector("[data-modal-text]");

const testimonialsModalFunc = function () {

  if (modalContainer) {
    modalContainer.classList.toggle("active");
  }

  if (overlay) {
    overlay.classList.toggle("active");
  }

};


if (modalContainer && overlay) {

  testimonialsItem.forEach((item) => {

    item.addEventListener("click", function () {

      const avatar = this.querySelector("[data-testimonials-avatar]");
      const title = this.querySelector("[data-testimonials-title]");
      const text = this.querySelector("[data-testimonials-text]");

      if (avatar && modalImg) {
        modalImg.src = avatar.src;
        modalImg.alt = avatar.alt;
      }

      if (title && modalTitle) {
        modalTitle.innerHTML = title.innerHTML;
      }

      if (text && modalText) {
        modalText.innerHTML = text.innerHTML;
      }

      testimonialsModalFunc();

    });

  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener(
      "click",
      testimonialsModalFunc
    );
  }

  overlay.addEventListener(
    "click",
    testimonialsModalFunc
  );

}


// ==========================================
// END OF SCRIPT
// ==========================================

console.log("Ashish Panchal Portfolio Loaded Successfully!");
