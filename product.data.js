(function () {
  'use strict';
  // Separate "object file" holding product data
  angular.module('ecommerceApp')
    .value('PRODUCTS_DATA', [
      {
        id: 1,
        name: 'Wireless Earbuds',
        price: 1999,
        stock: 12,
        image: 'assets/placeholder.png',
        description: 'Compact earbuds with clear sound, Bluetooth 5.2, and 24h case battery.'
      },
      {
        id: 2,
        name: 'Smartwatch',
        price: 3499,
        stock: 0,
        image: 'assets/placeholder.png',
        description: 'Fitness tracking, notifications, and customizable faces with long battery life.'
      },
      {
        id: 3,
        name: 'Laptop Sleeve 14"',
        price: 899,
        stock: 5,
        image: 'assets/placeholder.png',
        description: 'Water-resistant fabric, soft lining, and a slim, minimal profile.'
      },
      {
        id: 4,
        name: 'USB-C Charger 30W',
        price: 1199,
        stock: 2,
        image: 'assets/placeholder.png',
        description: 'Fast charging for phones, tablets, and small laptops.'
      }
    ]);
})();
