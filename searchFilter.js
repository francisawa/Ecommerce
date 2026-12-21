// Usage: searchFilter(products, { name: "shoe", minPrice: 20, maxPrice: 100 });

export default function searchFilter(products, filters = {}, minPrice, maxPrice) {
    if (!Array.isArray(products)) {
        return [];
    }

    let name;
    if (typeof filters === "string") {
        name = filters;
    } else {
        name = filters?.name ?? "";
        minPrice = filters?.minPrice ?? minPrice;
        maxPrice = filters?.maxPrice ?? maxPrice;
    }

    const normalizedName = String(name ?? "").toLowerCase();
    const minimum = minPrice == null || minPrice === "" ? -Infinity : Number(minPrice);
    const maximum = maxPrice == null || maxPrice === "" ? Infinity : Number(maxPrice);

    return products.filter((product) => {
        const productName = String(product?.name ?? "").toLowerCase();
        const productPrice = Number(product?.price);

        return productName.includes(normalizedName)
            && productPrice >= minimum
            && productPrice <= maximum;
    });
}

export { searchFilter };
