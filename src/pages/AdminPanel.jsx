import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  InputNumber,
  Select,
  message,
  Popconfirm,
  Space,
  Tag,
  Row,
  Col,
  Card,
  Spin,
} from 'antd';
import {
  EditOutlined,
  DeleteOutlined,
  CopyOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import {
  addProductAsync,
  updateProductAsync,
  deleteProductAsync,
  fetchProducts,
} from '../redux/slices/productSlice';
import './AdminPanel.css';

const AdminPanel = () => {
  const dispatch = useDispatch();
  const products = useSelector(state => state.products.items);
  const loading = useSelector(state => state.products.loading);
  const [form] = Form.useForm();
  const [editing, setEditing] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [pageSize, setPageSize] = useState(10);
  const [selectedRows, setSelectedRows] = useState([]);

  // Fetch products on mount
  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const categories = [...new Set(products.map(p => p.category))];
  const subcategories = [...new Set(products.map(p => p.subcategory))];

  const handleAdd = () => {
    setEditing(null);
    form.resetFields();
    setModalOpen(true);
  };

  const handleEdit = (product) => {
    setEditing(product);
    form.setFieldsValue(product);
    setModalOpen(true);
  };

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      if (editing) {
        dispatch(updateProductAsync({ id: editing.id, updates: values }));
        message.success('Product updated successfully!');
      } else {
        dispatch(addProductAsync(values));
        message.success('Product added successfully!');
      }
      setModalOpen(false);
      setEditing(null);
    } catch (error) {
      message.error('Failed to save product');
    }
  };

  const handleDelete = (id) => {
    dispatch(deleteProductAsync(id));
    message.success('Product deleted!');
  };

  const handleDuplicate = (product) => {
    const duplicated = { ...product };
    delete duplicated.id;
    duplicated.name = `${product.name} (Copy)`;
    dispatch(addProductAsync(duplicated));
    message.success('Product duplicated!');
  };

  const handleBulkDelete = () => {
    selectedRows.forEach(id => dispatch(deleteProductAsync(id)));
    message.success(`${selectedRows.length} products deleted!`);
    setSelectedRows([]);
  };

  const columns = [
    {
      title: 'Product',
      dataIndex: 'name',
      key: 'name',
      render: (text, record) => (
        <div className="product-name-col">
          <img src={record.image} alt={text} className="product-thumb" />
          <span>{text}</span>
        </div>
      ),
      width: 250,
    },
    {
      title: 'Category',
      dataIndex: 'category',
      key: 'category',
      render: (category) => <Tag color="blue">{category}</Tag>,
      width: 120,
    },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
      render: (price) => `$${price.toFixed(2)}`,
      width: 100,
    },
    {
      title: 'Stock',
      dataIndex: 'stock',
      key: 'stock',
      render: (stock) => (
        <Tag color={stock > 0 ? 'green' : 'red'}>{stock} units</Tag>
      ),
      width: 100,
    },
    {
      title: 'Rating',
      dataIndex: 'rating',
      key: 'rating',
      render: (rating) => `⭐ ${rating}`,
      width: 80,
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Space size="small">
          <Button
            size="small"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          />
          <Button
            size="small"
            icon={<CopyOutlined />}
            onClick={() => handleDuplicate(record)}
          />
          <Popconfirm
            title="Delete product"
            description="Are you sure?"
            onConfirm={() => handleDelete(record.id)}
          >
            <Button size="small" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
      width: 120,
    },
  ];

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>Admin Panel - Product Management</h1>
        <div className="admin-actions">
          <Button
            type="primary"
            icon={<PlusOutlined />}
            size="large"
            onClick={handleAdd}
          >
            Add Product
          </Button>
          {selectedRows.length > 0 && (
            <Popconfirm
              title={`Delete ${selectedRows.length} products?`}
              description="This action cannot be undone"
              onConfirm={handleBulkDelete}
            >
              <Button danger>
                Delete Selected ({selectedRows.length})
              </Button>
            </Popconfirm>
          )}
        </div>
      </div>

      <Card className="admin-card">
        <Spin spinning={loading}>
          <Table
            dataSource={products}
            columns={columns}
            rowKey="id"
            pagination={{
              pageSize,
              showSizeChanger: true,
              pageSizeOptions: ['10', '20', '50'],
              onShowSizeChange: (_, size) => setPageSize(size),
              showTotal: (total) => `Total ${total} items`,
            }}
            rowSelection={{
              selectedRowKeys: selectedRows,
              onChange: setSelectedRows,
            }}
            className="admin-table"
            scroll={{ x: 1000 }}
            locale={{ emptyText: 'No products found' }}
          />
        </Spin>
      </Card>

      {/* Product Form Modal */}
      <Modal
        title={editing ? 'Edit Product' : 'Add New Product'}
        open={modalOpen}
        onOk={handleSave}
        onCancel={() => setModalOpen(false)}
        width={600}
        className="product-modal"
      >
        <Form
          form={form}
          layout="vertical"
          requiredMark="optional"
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="Product Name"
                name="name"
                rules={[
                  { required: true, message: 'Please enter product name' },
                ]}
              >
                <Input placeholder="e.g., Wireless Headphones" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="Brand"
                name="brand"
                rules={[{ required: true, message: 'Please enter brand' }]}
              >
                <Input placeholder="e.g., SoundTech" />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="Price"
                name="price"
                rules={[{ required: true, message: 'Please enter price' }]}
              >
                <InputNumber
                  min={0}
                  step={0.01}
                  precision={2}
                  style={{ width: '100%' }}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="Discount %"
                name="discount"
                initialValue={0}
              >
                <InputNumber min={0} max={100} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="Category"
                name="category"
                rules={[{ required: true, message: 'Please select category' }]}
              >
                <Select
                  placeholder="Select category"
                  options={[
                    ...categories.map(cat => ({ label: cat, value: cat })),
                    { label: 'Add new', value: undefined },
                  ]}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="Subcategory"
                name="subcategory"
                rules={[
                  { required: true, message: 'Please select subcategory' },
                ]}
              >
                <Select
                  placeholder="Select subcategory"
                  options={subcategories.map(sub => ({
                    label: sub,
                    value: sub,
                  }))}
                />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="Stock Quantity"
                name="stock"
                initialValue={0}
              >
                <InputNumber min={0} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="Rating"
                name="rating"
                initialValue={4}
              >
                <InputNumber min={0} max={5} step={0.1} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            label="Description"
            name="description"
            initialValue=""
          >
            <Input.TextArea rows={3} />
          </Form.Item>

          <Form.Item
            label="Image URL"
            name="image"
            rules={[{ required: true, message: 'Please enter image URL' }]}
          >
            <Input placeholder="https://example.com/image.jpg" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default AdminPanel;
