export default function PageContainer({ children }) {
  return (
    <div style={{ maxWidth: '1200px', width: '90%', margin: '0 auto', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '40px 0' }}>
      {children}
    </div>
  );
}