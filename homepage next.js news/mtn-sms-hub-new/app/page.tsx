export default function Home() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      padding: '20px',
      background: '#f5f5f5'
    }}>
      <h1 style={{ fontSize: '3rem', color: '#333' }}>
        📱 MTN SMS Hub
      </h1>
      <p style={{ fontSize: '1.2rem', color: '#666', marginTop: '10px' }}>
        Welcome to SMS Management
      </p>
      <div style={{
        marginTop: '30px',
        padding: '20px',
        background: 'white',
        borderRadius: '10px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        maxWidth: '400px',
        width: '100%',
        textAlign: 'center'
      }}>
        <p>Your SMS hub is ready!</p>
        <p style={{ fontSize: '0.9rem', color: '#999', marginTop: '10px' }}>
          Start building your SMS application
        </p>
      </div>
    </div>
  );
}
