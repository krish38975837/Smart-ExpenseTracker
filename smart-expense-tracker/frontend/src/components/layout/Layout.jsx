import Sidebar from './Sidebar';

const Layout = ({ children }) => {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />
      <main
        style={{
          flex: 1,
          padding: '2rem',
          overflowY: 'auto',
          maxWidth: '100%',
        }}
        className="main-content"
      >
        {children}
      </main>
      <style>{`
        @media (max-width: 768px) {
          .main-content {
            padding: 1rem;
            padding-top: 4rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Layout;
