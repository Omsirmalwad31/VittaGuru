import { useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import './PageWrapper.css';

const SIDEBAR_ROUTES = ['/dashboard', '/chat', '/threat', '/learn', '/tools', '/schemes', '/expenses'];

export default function PageWrapper({ children }) {
  const { pathname } = useLocation();
  const showSidebar = SIDEBAR_ROUTES.includes(pathname);

  if (!showSidebar) {
    return children;
  }

  return (
    <div className="page-wrapper">
      <Sidebar />
      <div className="page-content">{children}</div>
    </div>
  );
}
