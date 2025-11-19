'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function FixedPage() {
  const [isDark, setIsDark] = useState(false);
  const [showModal, setShowModal] = useState(false);

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: isDark ? '#1a1a1a' : '#ffffff',
      color: isDark ? '#ffffff' : '#000000',
      transition: 'all 0.3s',
      padding: '1rem'
    }}>
      {/* Fix UI-001: Use flexbox with proper responsive wrapping */}
      <header style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        padding: '1rem',
        backgroundColor: isDark ? '#2a2a2a' : '#f8f9fa',
        borderBottom: `1px solid ${isDark ? '#444' : '#dee2e6'}`,
        zIndex: 100
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          maxWidth: '1200px',
          margin: '0 auto',
          gap: '1rem',
          // Fix: Allow wrapping on small screens
          flexWrap: 'wrap'
        }}>
          <h1 style={{ 
            fontSize: 'clamp(1.2rem, 4vw, 1.5rem)', 
            margin: 0,
            // Fix: Allow title to shrink
            minWidth: 0,
            flex: '1 1 auto'
          }}>Fixed UI Demo</h1>
          <button
            data-testid="theme-toggle"
            onClick={() => setIsDark(!isDark)}
            style={{
              padding: '0.5rem 1rem',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '0.9rem',
              whiteSpace: 'nowrap',
              // Fix: Prevent button from shrinking too much
              flexShrink: 0
            }}
          >
            Toggle {isDark ? 'Light' : 'Dark'} Mode
          </button>
        </div>
      </header>

      <main style={{
        maxWidth: '800px',
        margin: '0 auto',
        padding: '5rem 1rem 2rem'
      }}>
        <div style={{
          backgroundColor: isDark ? '#2a2a2a' : '#f8f9fa',
          padding: '2rem',
          borderRadius: '8px',
          marginBottom: '2rem'
        }}>
          <h2 style={{ marginBottom: '1rem' }}>Form Example</h2>
          
          {/* Fix UI-002: Proper contrast for placeholder in dark mode */}
          <input
            type="text"
            placeholder="Enter your name..."
            style={{
              width: '100%',
              padding: '0.75rem',
              fontSize: '1rem',
              border: `1px solid ${isDark ? '#444' : '#ced4da'}`,
              borderRadius: '4px',
              backgroundColor: isDark ? '#1a1a1a' : '#ffffff',
              color: isDark ? '#ffffff' : '#000000',
              marginBottom: '1rem'
            }}
          />
          
          <input
            type="email"
            placeholder="Enter your email..."
            style={{
              width: '100%',
              padding: '0.75rem',
              fontSize: '1rem',
              border: `1px solid ${isDark ? '#444' : '#ced4da'}`,
              borderRadius: '4px',
              backgroundColor: isDark ? '#1a1a1a' : '#ffffff',
              color: isDark ? '#ffffff' : '#000000'
            }}
          />
        </div>

        <div style={{
          backgroundColor: isDark ? '#2a2a2a' : '#f8f9fa',
          padding: '2rem',
          borderRadius: '8px',
          marginBottom: '2rem'
        }}>
          <h2 style={{ marginBottom: '1rem' }}>Modal Example</h2>
          <button
            data-testid="open-modal"
            onClick={() => setShowModal(true)}
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '1rem'
            }}
          >
            Open Modal
          </button>
        </div>

        <Link href="/" style={{
          display: 'inline-block',
          padding: '0.75rem 1.5rem',
          backgroundColor: '#6c757d',
          color: 'white',
          textDecoration: 'none',
          borderRadius: '4px'
        }}>
          ← Back to Home
        </Link>
      </main>

      {/* Fix UI-003: Properly center modal vertically */}
      {showModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          justifyContent: 'center',
          // Fix: Use 'center' for proper vertical alignment
          alignItems: 'center',
          padding: '2rem',
          zIndex: 1000
        }}>
          <div
            data-testid="modal"
            style={{
              backgroundColor: isDark ? '#2a2a2a' : '#ffffff',
              padding: '2rem',
              borderRadius: '8px',
              maxWidth: '500px',
              width: '90%',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
            }}
          >
            <h2 style={{ marginBottom: '1rem' }}>Modal Title</h2>
            <p style={{ marginBottom: '1.5rem' }}>
              This modal is properly centered both horizontally and vertically.
            </p>
            <button
              onClick={() => setShowModal(false)}
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: '#dc3545',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
      
      {/* Fix: Proper placeholder color with good contrast in dark mode */}
      <style jsx>{`
        input::placeholder {
          color: ${isDark ? '#a0a0a0' : '#6c757d'};
          opacity: 1;
        }
      `}</style>
    </div>
  );
}
