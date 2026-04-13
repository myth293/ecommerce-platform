import { Card, Button, Badge, Rate, message, Tag, Modal, Divider } from 'antd';
import { ShoppingCartOutlined, ZoomInOutlined } from '@ant-design/icons';
import { useDispatch } from 'react-redux';
import { useState } from 'react';
import { addToCart } from '../redux/slices/cartSlice';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const [modalOpen, setModalOpen] = useState(false);
  const [imgError, setImgError] = useState(false);

  const DEFAULT_IMAGE = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="300" height="300"%3E%3Crect fill="%23f0f0f0" width="300" height="300"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="18" fill="%23999"%3ENo Image Available%3C/text%3E%3C/svg%3E';
  const imageUrl = (product.image && product.image.trim() && !imgError) ? product.image : DEFAULT_IMAGE;

  const handleImageError = () => {
    setImgError(true);
  };

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    message.success('Added to cart!');
  };

  const stockBadge = (
    <Badge
      status={product.stock > 0 ? 'success' : 'error'}
      text={product.stock > 0 ? 'In Stock' : 'Out of Stock'}
    />
  );

  return (
    <Card
      hoverable
      className="product-card"
      cover={
        <div className="product-image-container">
          <img
            alt={product.name}
            src={imageUrl}
            className="product-image"
            onError={handleImageError}
          />
          {product.discount > 0 && (
            <Badge
              count={`-${product.discount}%`}
              style={{ backgroundColor: '#fa541c' }}
              className="discount-badge"
            />
          )}
          <div className="product-overlay">
            <Button
              type="primary"
              shape="circle"
              icon={<ZoomInOutlined />}
              size="large"
              onClick={() => setModalOpen(true)}
            />
          </div>
        </div>
      }
    >
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>

        <div className="product-rating">
          <Rate disabled value={Math.round(product.rating)} size="small" />
          <span className="rating-text">({product.rating})</span>
        </div>

        <div className="product-price">
          <span className="price">${product.price.toFixed(2)}</span>
          {product.discount > 0 && (
            <span className="discount">
              ${(product.price * (1 - product.discount / 100)).toFixed(2)}
            </span>
          )}
        </div>

        <div className="product-tags">
          <Tag color="blue">{product.category}</Tag>
          <Tag>{product.subcategory}</Tag>
        </div>

        <div className="product-footer">
          <div>{stockBadge}</div>
          <Button
            type="primary"
            icon={<ShoppingCartOutlined />}
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="add-cart-btn"
          >
            Add
          </Button>
        </div>
      </div>

      {/* Product Details Modal */}
      <Modal
        title={product.name}
        open={modalOpen}
        onCancel={() => setModalOpen(false)}
        width={450}
        footer={null}
        className="product-modal"
      >
        <div className="modal-content">
          <img
            src={imageUrl}
            alt={product.name}
            className="modal-image"
            style={{ width: '100%', height: '250px', objectFit: 'cover', borderRadius: '8px', marginBottom: '16px' }}
            onError={handleImageError}
          />

          <div className="modal-details">
            <div className="detail-row">
              <span className="label">Brand:</span>
              <span className="value">{product.brand}</span>
            </div>

            <div className="detail-row">
              <span className="label">Category:</span>
              <span className="value">{product.category}</span>
            </div>

            <div className="detail-row">
              <span className="label">Subcategory:</span>
              <span className="value">{product.subcategory}</span>
            </div>

            <Divider />

            <div className="detail-row">
              <span className="label">Price:</span>
              <span className="value price">${product.price.toFixed(2)}</span>
            </div>

            {product.discount > 0 && (
              <div className="detail-row">
                <span className="label">Discount:</span>
                <span className="value discount">{product.discount}% OFF</span>
              </div>
            )}

            <Divider />

            <div className="detail-row">
              <span className="label">Rating:</span>
              <Rate disabled value={Math.round(product.rating)} />
              <span style={{ marginLeft: '8px' }}>({product.rating})</span>
            </div>

            <div className="detail-row">
              <span className="label">Stock:</span>
              <Tag color={product.stock > 0 ? 'green' : 'red'}>
                {product.stock > 0 ? `${product.stock} units available` : 'Out of Stock'}
              </Tag>
            </div>

            <Divider />

            <div className="detail-row">
              <span className="label">Description:</span>
            </div>
            <p style={{ color: '#666', lineHeight: '1.6' }}>{product.description}</p>

            <Divider />

            <Button
              type="primary"
              size="large"
              block
              icon={<ShoppingCartOutlined />}
              onClick={() => {
                handleAddToCart();
                setModalOpen(false);
              }}
              disabled={product.stock === 0}
            >
              Add to Cart
            </Button>
          </div>
        </div>
      </Modal>
    </Card>
  );
};

export default ProductCard;
