import Link from 'next/link';

export default function Home() {
  return (
    <main style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      backgroundColor: '#f5f5f5'
    }}>
      <h1 style={{
        fontSize: '2.5rem',
        marginBottom: '2rem',
        textAlign: 'center'
      }}>UI Bug Detection & Fix Demo</h1>
      
      <div style={{
        display: 'flex',
        gap: '2rem',
        flexWrap: 'wrap',
        justifyContent: 'center'
      }}>
        <Link href="/buggy" style={{
          padding: '1rem 2rem',
          backgroundColor: '#dc3545',
          color: 'white',
          textDecoration: 'none',
          borderRadius: '8px',
          fontSize: '1.1rem',
          fontWeight: 'bold',
          transition: 'transform 0.2s',
        }}>
          View Buggy Version
        </Link>
        
        <Link href="/fixed" style={{
          padding: '1rem 2rem',
          backgroundColor: '#28a745',
          color: 'white',
          textDecoration: 'none',
          borderRadius: '8px',
          fontSize: '1.1rem',
          fontWeight: 'bold',
          transition: 'transform 0.2s',
        }}>
          View Fixed Version
        </Link>
      </div>
      
      <div style={{
        marginTop: '3rem',
        maxWidth: '600px',
        padding: '2rem',
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ marginBottom: '1rem' }}>Known Issues:</h2>
        <ul style={{ paddingLeft: '1.5rem' }}>
          <li><strong>UI-001:</strong> Button overlaps with the title when viewport width &lt; 400px</li>
          <li><strong>UI-002:</strong> Text input placeholder is unreadable in dark mode</li>
          <li><strong>UI-003:</strong> Modal dialog does not center vertically</li>
        </ul>
      </div>
    </main>
  );
}
