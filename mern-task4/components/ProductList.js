import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../features/productsSlice';
import API from '../api';

function ProductList() {
  const dispatch = useDispatch();
  const { items, status } = useSelector(state => state.products);

  const [pagination, setPagination] = useState({ page: 1, limit: 10 });
  const [products, setProducts] = useState([]);
  const [paginationMeta, setPaginationMeta] = useState(null);

  // Load paginated products
  const loadProducts = async () => {
    const res = await API.get(`/products?page=${pagination.page}&limit=${pagination.limit}`);
    setProducts(res.data.data);
    setPaginationMeta(res.data.pagination);
  };

  useEffect(() => {
    dispatch(fetchProducts()); // Redux approach
    loadProducts();            // Direct pagination approach
  }, [dispatch, pagination]);

  if (status === 'loading') return <p>Loading...</p>;

  return (
    <div>
      <h2>Products</h2>
      <ul>
        {items.map(product => (
          <li key={product._id}>{product.name} - ${product.price}</li>
        ))}
      </ul>

      {paginationMeta && (
        <div>
          <button
            disabled={pagination.page === 1}
            onClick={() => setPagination(p => ({ ...p, page: p.page - 1 }))}
          >
            Prev
          </button>
          <span> Page {paginationMeta.currentPage} of {paginationMeta.totalPages} </span>
          <button
            disabled={pagination.page === paginationMeta.totalPages}
            onClick={() => setPagination(p => ({ ...p, page: p.page + 1 }))}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default ProductList;
