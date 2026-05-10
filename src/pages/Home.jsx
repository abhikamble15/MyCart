import { useState } from "react";

import ProductCard from "../components/ProductCard";

import products from "../data/Products.json";

const Home = () => {

  const [search, setSearch] = useState("");

  const [category, setCategory] = useState("All");

  // UNIQUE CATEGORIES
  const categories = [
    "All",
    ...new Set(products.map(p => p.category))
  ];

  // FILTER PRODUCTS
  const filteredProducts = products.filter(product => {

    const matchesSearch =
      product.name
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesCategory =
      category === "All"
        ? true
        : product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <>

      <h2 className="mb-4">
        Latest Products
      </h2>

      {/* SEARCH + FILTER */}

      <div className="row mb-4">

        <div className="col-md-6">

          <input
            type="text"
            className="form-control"
            placeholder="Search products..."

            value={search}

            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

        </div>

        <div className="col-md-3">

          <select
            className="form-select"

            value={category}

            onChange={(e) =>
              setCategory(e.target.value)
            }
          >

            {
              categories.map(cat => (

                <option key={cat}>
                  {cat}
                </option>

              ))
            }

          </select>

        </div>

      </div>

      {/* PRODUCTS */}

      <div className="row">

        {
          filteredProducts.length === 0 ? (

            <h4>No Products Found</h4>

          ) : (

            filteredProducts.map(product => (

              <div
                className="col-md-3 mb-4"
                key={product.id}
              >

                <ProductCard
                  product={product}
                />

              </div>

            ))

          )
        }

      </div>

    </>
  );
};

export default Home;