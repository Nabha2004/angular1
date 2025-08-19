(function () {
  'use strict';
  angular.module('ecommerceApp')
    .component('productList', {
      templateUrl: 'product.component.html',
      controller: ['ProductService', function (ProductService) {
        var vm = this;

        vm.$onInit = function () {
          vm.products = ProductService.getProducts();
          vm.query = '';
          vm.sortKey = 'name';
        };

        vm.isAvailable = function (product) {
          return product.stock > 0;
        };

        vm.addToCart = function (product) {
          if (!vm.isAvailable(product)) return;
          ProductService.decrementStock(product.id);
          // Simple inline toast for demo
          vm.toast = product.name + ' added to cart!';
          setTimeout(function () { vm.toast = null; }, 1200);
        };
      }]
    });
})();
