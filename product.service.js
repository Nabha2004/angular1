(function () {
  'use strict';
  angular.module('ecommerceApp')
    .service('ProductService', function (PRODUCTS_DATA) {
      // Make a private copy so mutations don't change the original value object
      var products = angular.copy(PRODUCTS_DATA);

      // --- Getters ---
      this.getProducts = function () {
        return products;
      };

      this.getProductById = function (id) {
        return products.find(function (p) { return p.id === id; }) || null;
      };

      this.isInStock = function (id) {
        var p = this.getProductById(id);
        return !!(p && p.stock > 0);
      };

      // --- Setters / Updates ---
      this.setStock = function (id, newStock) {
        var p = this.getProductById(id);
        if (!p) return;
        var parsed = parseInt(newStock, 10);
        p.stock = isNaN(parsed) ? 0 : Math.max(0, parsed);
      };

      this.decrementStock = function (id) {
        var p = this.getProductById(id);
        if (p && p.stock > 0) p.stock -= 1;
      };
    });
})();
