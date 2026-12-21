import test from "node:test";
import assert from "node:assert/strict";

import searchFilter from "./searchFilter.js";

const products = [
    { name: "Running Shoes", price: 75 },
    { name: "Casual Shoe", price: 40 },
    { name: "Winter Coat", price: 120 },
];

test("filters product names case-insensitively by partial match", () => {
    assert.deepEqual(searchFilter(products, { name: "sHoE" }), products.slice(0, 2));
});

test("filters products using inclusive minimum and maximum prices", () => {
    assert.deepEqual(
        searchFilter(products, { minPrice: 40, maxPrice: 75 }),
        products.slice(0, 2),
    );
});

test("combines name and price filters and supports positional arguments", () => {
    assert.deepEqual(searchFilter(products, "shoe", 50, 80), [products[0]]);
});
