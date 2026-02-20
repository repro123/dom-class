"use strict";

const form = document.getElementById("userForm");
const resetBtns = document.querySelectorAll(".reset");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const ageInput = document.getElementById("age");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const phoneError = document.getElementById("phoneError");
const ageError = document.getElementById("ageError");

const successCard = document.getElementById("successCard");

const resultName = document.getElementById("resultName");
const resultEmail = document.getElementById("resultEmail");
const resultPhone = document.getElementById("resultPhone");
const resultAge = document.getElementById("resultAge");

const phonePattern = /^\d{11}$/;
