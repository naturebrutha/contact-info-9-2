"use strict";

const getElement = selector => document.querySelector(selector);

const clearErrors = () => {
    document.querySelectorAll("form span").forEach(span => {
        span.textContent = "";
    });
};

const validateForm = event => {
    clearErrors();

    let isValid = true;

    const name = getElement("#name");
    const email = getElement("#email");
    const phone = getElement("#phone");
    const zip = getElement("#zip");
    const dob = getElement("#dob");

    // Validate name
    if (name.value.trim() === "") {
        getElement("#name_error").textContent = "Required.";
        isValid = false;
    }

    // Require at least one contact method
    if (email.value.trim() === "" && phone.value.trim() === "") {
        getElement("#email_error").textContent = "Email or phone required.";
        getElement("#phone_error").textContent = "Email or phone required.";
        isValid = false;
    }

    // Validate email if provided
    if (email.value !== "" && email.validity.typeMismatch) {
        getElement("#email_error").textContent = "Invalid email.";
        isValid = false;
    }

    // Validate phone if provided
    if (phone.value !== "" && phone.validity.patternMismatch) {
        getElement("#phone_error").textContent = "Use nnn-nnn-nnnn.";
        isValid = false;
    }

    // Validate ZIP code
    if (zip.value.trim() === "") {
        getElement("#zip_error").textContent = "Required.";
        isValid = false;
    } else if (!/^[0-9]{5}$/.test(zip.value)) {
        getElement("#zip_error").textContent = "Enter five digits.";
        isValid = false;
    }

    // Validate date of birth
    if (dob.value === "") {
        getElement("#dob_error").textContent = "Required.";
        isValid = false;
    } else {
        const birthDate = new Date(dob.value + "T00:00:00");
        const today = new Date();

        today.setHours(0, 0, 0, 0);

        if (birthDate >= today) {
            getElement("#dob_error").textContent = "Must be in the past.";
            isValid = false;
        }
    }

    // Prevent submission if any field is invalid
    if (!isValid) {
        event.preventDefault();
    }
};

document.addEventListener("DOMContentLoaded", () => {
    const form = getElement("form");

    form.addEventListener("submit", validateForm);
    form.addEventListener("reset", clearErrors);

    getElement("#name").focus();
});
