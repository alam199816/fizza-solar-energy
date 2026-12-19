import { Outlet } from 'react-router-dom'
import TopBar from '../components/layout/TopBar'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import WhatsAppFloat from '../components/layout/WhatsAppFloat'
export default function PublicLayout() {
  return (<><TopBar /><Navbar /><main><Outlet /></main><Footer /><WhatsAppFloat /></>)
}
