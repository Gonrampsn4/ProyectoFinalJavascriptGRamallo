// GymFlow — storage.js
// Módulo simple para manejar localStorage de forma centralizada.
// Se expone como window.GymStorage para usarlo desde main.js sin bundlers.

(() => {
  'use strict';

  const STORAGE_KEYS = {
    members: 'gymflow.members.v1',
    routine: 'gymflow.routine.v1',
    booking: 'gymflow.booking.v1',
  };

  const safeParse = (value, fallback) => {
    try {
      return JSON.parse(value) ?? fallback;
    } catch {
      return fallback;
    }
  };

  const save = (key, data) => localStorage.setItem(key, JSON.stringify(data));
  const load = (key, fallback) => safeParse(localStorage.getItem(key), fallback);

  window.GymStorage = { STORAGE_KEYS, save, load };
})();
