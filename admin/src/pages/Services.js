import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { api } from '../config/api';
import './Services.css';

function Services({ setIsAuthenticated }) {
  const [services, setServices] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    categoryId: '',
    categoryName: '',
    price: '',
    description: '',
    benefits: '',
    documentsRequired: '',
  });

  useEffect(() => {
    fetchServices();
    fetchCategories();
  }, []);

  const fetchServices = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const data = await api.getAllServices(token);

      if (data.success) {
        setServices(data.data);
      }
      setLoading(false);
    } catch (error) {
      console.error('Fetch services error:', error);
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const data = await api.getAllCategories(token);

      if (data.success) {
        setCategories(data.data);
      }
    } catch (error) {
      console.error('Fetch categories error:', error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    // Auto-set category name when category is selected
    if (name === 'categoryId') {
      const category = categories.find(cat => cat.id === value);
      setFormData(prev => ({
        ...prev,
        categoryId: value,
        categoryName: category ? category.name : ''
      }));
    }
  };

  const openAddModal = () => {
    setEditMode(false);
    setSelectedService(null);
    setFormData({
      name: '',
      categoryId: '',
      categoryName: '',
      price: '',
      description: '',
      benefits: '',
      documentsRequired: '',
    });
    setShowModal(true);
  };

  const openEditModal = (service) => {
    setEditMode(true);
    setSelectedService(service);
    setFormData({
      name: service.name || '',
      categoryId: service.categoryId || '',
      categoryName: service.categoryName || '',
      price: service.price || '',
      description: service.description || '',
      benefits: Array.isArray(service.benefits) ? service.benefits.join('\n') : '',
      documentsRequired: Array.isArray(service.documentsRequired) ? service.documentsRequired.join('\n') : '',
    });
    setShowModal(true);
  };

  const handleSubmit = async () => {
    try {
      const token = localStorage.getItem('adminToken');

      // Convert newline-separated strings to arrays
      const benefits = formData.benefits.split('\n').filter(b => b.trim());
      const documentsRequired = formData.documentsRequired.split('\n').filter(d => d.trim());

      const serviceData = {
        ...formData,
        price: parseFloat(formData.price),
        benefits,
        documentsRequired,
      };

      let data;
      if (editMode && selectedService) {
        data = await api.updateService(token, selectedService.id, serviceData);
      } else {
        data = await api.createService(token, serviceData);
      }

      if (data.success) {
        alert(editMode ? 'Service updated successfully!' : 'Service created successfully!');
        setShowModal(false);
        fetchServices();
      } else {
        alert('Failed to save service');
      }
    } catch (error) {
      console.error('Save service error:', error);
      alert('Error saving service');
    }
  };

  const handleDelete = async (serviceId) => {
    if (!window.confirm('Are you sure you want to delete this service?')) {
      return;
    }

    try {
      const token = localStorage.getItem('adminToken');
      const data = await api.deleteService(token, serviceId);

      if (data.success) {
        alert('Service deleted successfully!');
        fetchServices();
      } else {
        alert('Failed to delete service');
      }
    } catch (error) {
      console.error('Delete service error:', error);
      alert('Error deleting service');
    }
  };

  if (loading) {
    return (
      <Layout setIsAuthenticated={setIsAuthenticated}>
        <div>Loading...</div>
      </Layout>
    );
  }

  return (
    <Layout setIsAuthenticated={setIsAuthenticated}>
      <div className="services-page">
        <div className="page-header">
          <h1>Services Management</h1>
          <button className="btn btn-primary" onClick={openAddModal}>
            + Add New Service
          </button>
        </div>

        <div className="card">
          <table>
            <thead>
              <tr>
                <th>Service ID</th>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {services.length > 0 ? (
                services.map((service) => (
                  <tr key={service.id}>
                    <td>{service.id.substring(0, 8)}...</td>
                    <td>{service.name}</td>
                    <td>{service.categoryName}</td>
                    <td>₹{service.price?.toLocaleString()}</td>
                    <td>
                      <button
                        className="btn btn-primary"
                        onClick={() => openEditModal(service)}
                        style={{ fontSize: '12px', padding: '6px 12px', marginRight: '8px' }}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-secondary"
                        onClick={() => handleDelete(service.id)}
                        style={{ fontSize: '12px', padding: '6px 12px', backgroundColor: '#EF4444' }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center', padding: '40px' }}>
                    No services found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {showModal && (
          <div className="modal-overlay" onClick={() => setShowModal(false)}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <h2>{editMode ? 'Edit Service' : 'Add New Service'}</h2>

              <div className="form-group">
                <label>Service Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g., GST Registration"
                  required
                />
              </div>

              <div className="form-group">
                <label>Category *</label>
                <select
                  name="categoryId"
                  value={formData.categoryId}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select a category</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Price *</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  placeholder="e.g., 2999"
                  required
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Brief description of the service..."
                  rows="3"
                />
              </div>

              <div className="form-group">
                <label>Benefits (one per line)</label>
                <textarea
                  name="benefits"
                  value={formData.benefits}
                  onChange={handleInputChange}
                  placeholder="Fast processing&#10;Expert guidance&#10;Document verification"
                  rows="4"
                />
              </div>

              <div className="form-group">
                <label>Documents Required (one per line)</label>
                <textarea
                  name="documentsRequired"
                  value={formData.documentsRequired}
                  onChange={handleInputChange}
                  placeholder="PAN Card&#10;Aadhaar Card&#10;Address Proof"
                  rows="4"
                />
              </div>

              <div className="modal-actions">
                <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button className="btn btn-primary" onClick={handleSubmit}>
                  {editMode ? 'Update Service' : 'Create Service'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}

export default Services;
