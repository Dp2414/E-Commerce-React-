import React, { useState } from "react";
import axios from "axios";

const Edit = ({ category, product = null, onSave }) => {
  const [formData, setFormData] = useState({
    title: product?.title || "",
    brand: product?.brand || "",
    price: product?.price || "",
    rating: product?.rating || "",
    description: product?.description || "",
    image: product?.image || "",
    expectedDelivery: product?.expectedDelivery || "",
  });

const handleSubmit = async (e) => {
  e.preventDefault();

  const productData = {
    ...formData,
    price: Number(formData.price),
    rating: Number(formData.rating),
    category: category,
    reviews: product?.reviews || [],
  };

  if (product) {
    // Edit existing product
    await axios.put(
      `http://localhost:8000/${category}/${product.id}`,
      productData
    );
  } else {
    // Add new product - get highest ID from ALL categories
    const categories = [
      "Mobiles",
      "Laptops",
      "TVs",
      "ACs",
      "Electronics",
      "Clothing",
    ];
    let maxId = 0;

    // Check all categories to find the highest ID
    for (const cat of categories) {
      const response = await axios.get(`http://localhost:8000/${cat}`);
      const products = response.data;
      if (products.length > 0) {
        const categoryMaxId = Math.max(...products.map((p) => Number(p.id)));
        maxId = Math.max(maxId, categoryMaxId);
      }
    }

    const nextId = String(maxId + 1); // Convert to string
    const newProductData = { ...productData, id: nextId }; // Assign as string

    await axios.post(`http://localhost:8000/${category}`, newProductData);
  }

  onSave();
};
  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label className="form-label">Title</label>
        <input
          type="text"
          className="form-control"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          required
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Brand</label>
        <input
          type="text"
          className="form-control"
          value={formData.brand}
          onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
          required
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Price</label>
        <input
          type="number"
          className="form-control"
          value={formData.price}
          onChange={(e) => setFormData({ ...formData, price: e.target.value })}
          required
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Image URL</label>
        <input
          type="url"
          className="form-control"
          value={formData.image}
          onChange={(e) => setFormData({ ...formData, image: e.target.value })}
          required
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Rating (0-5)</label>
        <input
          type="number"
          className="form-control"
          step="0.1"
          min="0"
          max="5"
          value={formData.rating}
          onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
          required
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Description</label>
        <textarea
          className="form-control"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          required
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Expected Delivery</label>
        <input
          type="text"
          className="form-control"
          value={formData.expectedDelivery}
          onChange={(e) => setFormData({ ...formData, expectedDelivery: e.target.value })}
          required
        />
      </div>
      <button type="submit" className="btn btn-primary">
        {product ? "Update" : "Add"} Product
      </button>
    </form>
  );
};
export default Edit;