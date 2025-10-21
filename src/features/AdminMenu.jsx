import React, { useEffect, useState } from 'react';
import EditMenuItemForm from '../components/EditMenuItem.jsx';
import MenuItemForm from '../components/AddMenuItem.jsx';
import '../styles/adminmenu.css';

// Step 1: Import your db.json
import db from '../data/db.json';  // adjust path as needed

const AdminMenu = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingItem, setEditingItem] = useState(null);
  const [addingItem, setAddingItem] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMenuItems();
  }, []);

  const fetchMenuItems = async () => {
    try {
      const response = await fetch(`https://localhost:7264/api/MenuItems`);
      const data = await response.json();

      // Step 2: Replace images by matching item id between API data and db.json Menu
      // Assume API returns itemId; db.json Menu uses id
      const updatedMenu = data.map(apiItem => {
        // Find matching item in db.json Menu
        const matchingItem = db.Menu.find(dbItem => dbItem.id === apiItem.itemId);
        if (matchingItem) {
          // Return a new object merging API item with image_url from db.json
          return {
            ...apiItem,
            imageUrl: matchingItem.image_url,  // Override imageUrl with db.json's image_url
          };
        }
        return apiItem;  // no match, keep as is
      });

      setMenuItems(updatedMenu);
      setError(null);
    } catch (error) {
      console.error('Error fetching menu items:', error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  // ...rest of your handlers like handleDelete, handleEdit remain unchanged

  const handleDelete = async (itemId) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;
 
    try {
      const response = await fetch(`https://localhost:7264/admin/menu/${itemId}`, { 
        method: 'DELETE',
      });
 
      if (!response.ok) throw new Error('Failed to delete item');
      fetchMenuItems(); // Refresh list
    } catch (error) {
      console.error('Error deleting item:', error);
    }
  };
 
  const handleEdit = (item) => {
    setEditingItem(item);
  };
 
  const handleEditSuccess = () => {
    setEditingItem(null);
    fetchMenuItems(); // Refresh list
  };


  if (loading) return <p>Loading menu items...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="admin-menu">
      <h1>Manage Menu</h1>

      <button onClick={() => setAddingItem(true)} className="add-button">+ Add New Item</button>

      <div className="menu-grid">
        {menuItems.map(item => (
          <div key={item.itemId} className="menu-card">
            {/* Step 3: Use the updated imageUrl */}
            <img src={item.imageUrl} alt={item.itemName} className="menu-img" />
            {console.log("image Url", item.imageUrl)}
            <h3>{item.itemName}</h3>
            <p><strong>Category:</strong> {item.category}</p>
            <p>{item.description}</p>
            <p><strong>Price:</strong> R{parseFloat(item.price).toFixed(2)}</p>

            <div className="menu-actions">
              <button onClick={() => handleEdit(item)} className="edit-btn">Edit</button>
              <button onClick={() => handleDelete(item.itemId)} className="delete-btn">Delete</button>
            </div>
          </div>
        ))}
      </div>

      {addingItem && (
        <div className="modal-backdrop">
          <div className="modal-content">
            <MenuItemForm
              onClose={() => setAddingItem(false)}
              onSuccess={fetchMenuItems}
            />
          </div>
        </div>
      )}

      {editingItem && (
        <div className="modal-backdrop">
          <div className="modal-content">
            <EditMenuItemForm
              item={editingItem}
              onClose={() => setEditingItem(null)}
              onSuccess={() => {
                setEditingItem(null);
                fetchMenuItems();
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminMenu;
