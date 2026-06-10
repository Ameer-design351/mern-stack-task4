import React, { useState } from 'react';
import API from '../api';

function AddProduct() {
  const [imageUrl, setImageUrl] = useState('');
  const [formData, setFormData] = useState({ name: '', price: '', description: '' });

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    const data = new FormData();
    data.append('image', file); // Matches multer field name

    const res = await API.post('/upload', data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    setImageUrl(res.data.imageUrl);
  };

  const handleSubmit = async () => {
    await API.post('/products', { ...formData, image: imageUrl });
    alert('Product created!');
  };

  return (
    <div>
      <h2>Add Product</h2>
      <input
        type="text"
        placeholder="Name"
        value={formData.name}
        onChange={e => setFormData({ ...formData, name: e.target.value })}
      />
      <input
        type="number"
        placeholder="Price"
        value={formData.price}
        onChange={e => setFormData({ ...formData, price: e.target.value })}
      />
      <input type="file" accept="image/*" onChange={handleImageUpload} />
      {imageUrl && <img src={imageUrl} alt="Preview" width="100" />}
      <button onClick={handleSubmit}>Add Product</button>
    </div>
  );
}

export default AddProduct;
