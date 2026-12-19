// All admin pages. Each "ResourcePage" below is driven by a simple description of its form fields,
// so adding a new field later means adding one line here and one column in the backend.
import { Routes, Route, Navigate } from 'react-router-dom'
import AdminLayout from './AdminLayout'
import Login from './Login'
import Dashboard from './Dashboard'
import ResourcePage from './ResourcePage'
import Inbox from './Inbox'
import Settings from './Settings'

const CATEGORIES = [['inverter', 'Home Inverter & Batteries'], ['auto', 'Automotive Batteries'], ['solar', 'Solar Panels & Systems'], ['appliances', 'Electrical Appliances']]

const products = {
  title: 'Products', route: 'products', fileField: 'image_url', fileLabel: 'Product photo', accept: 'image/*',
  hint: 'Products you publish appear in the "Featured products" section of the website.',
  fields: [
    { name: 'name', label: 'Product name', required: true },
    { name: 'brand', label: 'Brand' },
    { name: 'category', label: 'Category', type: 'select', options: CATEGORIES, required: true, default: 'inverter' },
    { name: 'specs', label: 'Key specs (separate with commas, e.g. 12V, 150Ah)' },
    { name: 'description', label: 'Short description', type: 'textarea' },
    { name: 'featured', label: 'Show first (featured)', type: 'checkbox' },
    { name: 'published', label: 'Visible on website', type: 'checkbox', default: true }
  ],
  columns: ['name', 'brand', 'category', 'published']
}
const offers = {
  title: 'Offers', route: 'offers', fileField: 'image_url', fileLabel: 'Offer banner (optional)', accept: 'image/*',
  hint: 'An offer shows on the website only while it is switched on AND today is between its start and end dates.',
  fields: [
    { name: 'title', label: 'Offer title', required: true },
    { name: 'description', label: 'Description', type: 'textarea' },
    { name: 'start_date', label: 'Starts on', type: 'date' },
    { name: 'end_date', label: 'Ends on', type: 'date' },
    { name: 'terms', label: 'Terms and conditions (optional)', type: 'textarea' },
    { name: 'cta_text', label: 'Button text (e.g. Ask on WhatsApp)' },
    { name: 'cta_link', label: 'Button link (leave empty to open WhatsApp)' },
    { name: 'sort_order', label: 'Display order (small number shows first)', type: 'number', default: 0 },
    { name: 'active', label: 'Switched on', type: 'checkbox', default: true }
  ],
  columns: ['title', 'start_date', 'end_date', 'active']
}
const gallery = {
  title: 'Gallery', route: 'gallery', fileField: 'url', fileLabel: 'Photo or video', accept: 'image/*,video/mp4,video/webm', typeField: 'media_type',
  hint: 'Upload showroom photos and short videos (JPG, PNG, WEBP, MP4, WEBM up to 50 MB).',
  fields: [
    { name: 'title', label: 'Title', required: true },
    { name: 'category', label: 'Category', type: 'select', options: [['Showroom', 'Showroom'], ['Products', 'Products'], ['Solar', 'Solar'], ['Installation', 'Installation'], ['Promotion', 'Promotion']], default: 'Showroom' },
    { name: 'sort_order', label: 'Display order (small number shows first)', type: 'number', default: 0 },
    { name: 'published', label: 'Visible on website', type: 'checkbox', default: true }
  ],
  columns: ['title', 'category', 'media_type', 'published']
}

export default function AdminApp() {
  return (
    <Routes>
      <Route path="login" element={<Login />} />
      <Route element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="products" element={<ResourcePage {...products} />} />
        <Route path="offers" element={<ResourcePage {...offers} />} />
        <Route path="gallery" element={<ResourcePage {...gallery} />} />
        <Route path="enquiries" element={<Inbox kind="enquiries" />} />
        <Route path="complaints" element={<Inbox kind="complaints" />} />
        <Route path="settings" element={<Settings />} />
      </Route>
      <Route path="*" element={<Navigate to="/admin" replace />} />
    </Routes>
  )
}
