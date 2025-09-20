import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function NotificationPage() {
  const [activeTab, setActiveTab] = useState('all');
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'new-release',
      title: 'New Movie Alert!',
      message: 'The Dark Knight is now available in 4K Ultra HD',
      time: '2 hours ago',
      read: false,
      priority: 'high',
      action: 'Watch Now'
    },
    {
      id: 2,
      type: 'recommendation',
      title: 'Recommended for You',
      message: 'Based on your viewing history, you might enjoy Inception',
      time: '5 hours ago',
      read: false,
      priority: 'medium',
      action: 'View Details'
    },
    {
      id: 3,
      type: 'subscription',
      title: 'Subscription Update',
      message: 'Your Premium subscription will renew in 3 days',
      time: '1 day ago',
      read: true,
      priority: 'high',
      action: 'Manage Subscription'
    },
    {
      id: 4,
      type: 'achievement',
      title: 'Achievement Unlocked!',
      message: 'You\'ve watched 50 movies this month - Movie Marathon Master!',
      time: '2 days ago',
      read: true,
      priority: 'low',
      action: 'View Achievement'
    },
    {
      id: 5,
      type: 'social',
      title: 'Friend Activity',
      message: 'Sarah just added Parasite to her watchlist',
      time: '3 days ago',
      read: true,
      priority: 'low',
      action: 'View Profile'
    },
    {
      id: 6,
      type: 'system',
      title: 'App Update Available',
      message: 'New features and improvements are ready to download',
      time: '1 week ago',
      read: true,
      priority: 'medium',
      action: 'Update Now'
    }
  ]);

  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    newReleases: true,
    recommendations: true,
    socialUpdates: false,
    marketingEmails: false
  });

  const handleMarkAsRead = (id) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notif => ({ ...notif, read: true }))
    );
  };

  const handleDeleteNotification = (id) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  const handleSettingChange = (setting) => {
    setSettings(prev => ({
      ...prev,
      [setting]: !prev[setting]
    }));
  };

  const handleNotificationAction = (notification) => {
    // Load SweetAlert if not already loaded
    const loadSweetAlert = () => {
      return new Promise((resolve) => {
        if (typeof window.Swal !== 'undefined') {
          resolve();
          return;
        }
        
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/sweetalert2@11';
        script.onload = () => resolve();
        script.onerror = () => resolve(); // Fallback to regular alert
        document.head.appendChild(script);
      });
    };

    const showSweetAlert = (title, text, icon = 'info') => {
      if (typeof window.Swal !== 'undefined') {
        window.Swal.fire({
          title: title,
          text: text,
          icon: icon,
          confirmButtonText: 'OK',
          confirmButtonColor: '#0d6efd',
          customClass: {
            popup: 'swal2-popup-custom'
          }
        });
      } else {
        alert(`${title}: ${text}`);
      }
    };

    loadSweetAlert().then(() => {
      switch (notification.type) {
        case 'new-release':
          showSweetAlert(
            'New Release!',
            notification.message,
            'success'
          );
          break;
        case 'recommendation':
          showSweetAlert(
            'Recommendation',
            notification.message,
            'info'
          );
          break;
        case 'subscription':
          showSweetAlert(
            'Subscription Update',
            'Opening subscription management...',
            'warning'
          );
          break;
        case 'achievement':
          showSweetAlert(
            'Achievement Unlocked!',
            notification.message,
            'success'
          );
          break;
        case 'social':
          showSweetAlert(
            'Social Update',
            notification.message,
            'info'
          );
          break;
        case 'system':
          showSweetAlert(
            'System Update',
            'Checking for updates...',
            'info'
          );
          break;
        default:
          showSweetAlert(
            'Action',
            notification.action,
            'info'
          );
      }
    });
    
    // Mark as read when action is taken
    if (!notification.read) {
      handleMarkAsRead(notification.id);
    }
  };

  const handleExportNotifications = () => {
    // Create PDF content
    const generatePDF = () => {
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF();
      
      // Set up the document
      doc.setFontSize(20);
      doc.text('Notifications Report', 20, 20);
      
      doc.setFontSize(12);
      doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 20, 30);
      doc.text(`Total Notifications: ${notifications.length}`, 20, 40);
      doc.text(`Unread: ${unreadCount}`, 20, 50);
      
      let yPosition = 70;
      const pageHeight = doc.internal.pageSize.height;
      const margin = 20;
      
      // Add each notification
      notifications.forEach((notification, index) => {
        // Check if we need a new page
        if (yPosition > pageHeight - 60) {
          doc.addPage();
          yPosition = 20;
        }
        
        // Notification header
        doc.setFontSize(14);
        doc.setFont(undefined, 'bold');
        doc.text(`${index + 1}. ${notification.title}`, margin, yPosition);
        
        // Notification details
        doc.setFontSize(10);
        doc.setFont(undefined, 'normal');
        yPosition += 8;
        
        doc.text(`Type: ${notification.type}`, margin, yPosition);
        yPosition += 6;
        
        doc.text(`Time: ${notification.time}`, margin, yPosition);
        yPosition += 6;
        
        doc.text(`Status: ${notification.read ? 'Read' : 'Unread'}`, margin, yPosition);
        yPosition += 6;
        
        doc.text(`Priority: ${notification.priority}`, margin, yPosition);
        yPosition += 6;
        
        // Message (wrap text if too long)
        const message = notification.message;
        const splitMessage = doc.splitTextToSize(`Message: ${message}`, 170);
        doc.text(splitMessage, margin, yPosition);
        yPosition += splitMessage.length * 4 + 10;
        
        // Add separator line
        doc.line(margin, yPosition, 190, yPosition);
        yPosition += 10;
      });
      
      // Save the PDF
      doc.save(`notifications-${new Date().toISOString().split('T')[0]}.pdf`);
    };
    
    // Check if jsPDF is available, if not load it
    if (typeof window.jspdf === 'undefined') {
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
      script.onload = () => {
        generatePDF();
        if (typeof window.Swal !== 'undefined') {
          window.Swal.fire({
            title: 'Success!',
            text: 'Notifications exported as PDF successfully!',
            icon: 'success',
            confirmButtonText: 'OK',
            confirmButtonColor: '#198754'
          });
        } else {
          alert('Notifications exported as PDF successfully!');
        }
      };
      script.onerror = () => {
        // Fallback to simple text export if jsPDF fails to load
        const textContent = notifications.map((notif, index) => 
          `${index + 1}. ${notif.title}\n` +
          `   Type: ${notif.type}\n` +
          `   Time: ${notif.time}\n` +
          `   Status: ${notif.read ? 'Read' : 'Unread'}\n` +
          `   Priority: ${notif.priority}\n` +
          `   Message: ${notif.message}\n` +
          `   Action: ${notif.action}\n`
        ).join('\n');
        
        const blob = new Blob([`Notifications Report\nGenerated: ${new Date().toLocaleDateString()}\n\n${textContent}`], 
          { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `notifications-${new Date().toISOString().split('T')[0]}.txt`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        if (typeof window.Swal !== 'undefined') {
          window.Swal.fire({
            title: 'Fallback Export',
            text: 'Notifications exported as text file (PDF library unavailable)',
            icon: 'warning',
            confirmButtonText: 'OK',
            confirmButtonColor: '#fd7e14'
          });
        } else {
          alert('Notifications exported as text file (PDF library unavailable)');
        }
      };
      document.head.appendChild(script);
    } else {
      generatePDF();
      if (typeof window.Swal !== 'undefined') {
        window.Swal.fire({
          title: 'Success!',
          text: 'Notifications exported as PDF successfully!',
          icon: 'success',
          confirmButtonText: 'OK',
          confirmButtonColor: '#198754'
        });
      } else {
        alert('Notifications exported as PDF successfully!');
      }
    }
  };

  const handleResetSettings = () => {
    const showConfirmation = () => {
      if (typeof window.Swal !== 'undefined') {
        window.Swal.fire({
          title: 'Reset Settings',
          text: 'Are you sure you want to reset all notification settings to default?',
          icon: 'warning',
          showCancelButton: true,
          confirmButtonText: 'Yes, reset!',
          cancelButtonText: 'Cancel',
          confirmButtonColor: '#dc3545',
          cancelButtonColor: '#6c757d'
        }).then((result) => {
          if (result.isConfirmed) {
            setSettings({
              emailNotifications: true,
              pushNotifications: true,
              newReleases: true,
              recommendations: true,
              socialUpdates: false,
              marketingEmails: false
            });
            window.Swal.fire({
              title: 'Success!',
              text: 'Settings have been reset to default values.',
              icon: 'success',
              confirmButtonText: 'OK',
              confirmButtonColor: '#198754'
            });
          }
        });
      } else {
        if (window.confirm('Are you sure you want to reset all notification settings to default?')) {
          setSettings({
            emailNotifications: true,
            pushNotifications: true,
            newReleases: true,
            recommendations: true,
            socialUpdates: false,
            marketingEmails: false
          });
          alert('Settings have been reset to default values.');
        }
      }
    };

    // Load SweetAlert if not already loaded
    if (typeof window.Swal === 'undefined') {
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/sweetalert2@11';
      script.onload = showConfirmation;
      script.onerror = showConfirmation; // Fallback to regular confirm
      document.head.appendChild(script);
    } else {
      showConfirmation();
    }
  };

  const getNotificationIcon = (type) => {
    const icons = {
      'new-release': 'bi-film',
      'recommendation': 'bi-lightbulb',
      'subscription': 'bi-credit-card',
      'achievement': 'bi-trophy',
      'social': 'bi-people',
      'system': 'bi-gear'
    };
    return icons[type] || 'bi-bell';
  };

  const getPriorityColor = (priority) => {
    const colors = {
      'high': 'text-danger',
      'medium': 'text-warning',
      'low': 'text-info'
    };
    return colors[priority] || 'text-muted';
  };

  const filteredNotifications = notifications.filter(notif => {
    if (activeTab === 'all') return true;
    if (activeTab === 'unread') return !notif.read;
    return notif.type === activeTab;
  });

  const unreadCount = notifications.filter(notif => !notif.read).length;

  return (
    <div className="notification-page-container">
      {/* Enhanced Hero Section */}
      <div className="notification-hero-section">
        <div className="notification-hero-background">
          <div className="notification-hero-pattern"></div>
          <div className="notification-hero-particles">
            <div className="notification-particle notification-particle-1"></div>
            <div className="notification-particle notification-particle-2"></div>
            <div className="notification-particle notification-particle-3"></div>
            <div className="notification-particle notification-particle-4"></div>
            <div className="notification-particle notification-particle-5"></div>
          </div>
        </div>
        
        <div className="container">
          <div className="notification-hero-content">
            <div className="notification-hero-header">
              <div className="notification-hero-icon-container">
                <div className="notification-hero-icon-wrapper">
                  <div className="notification-hero-icon-circle">
                    <i className="bi bi-bell-fill notification-hero-icon"></i>
                  </div>
                  <div className="notification-hero-icon-glow"></div>
                  {unreadCount > 0 && (
                    <div className="notification-hero-badge">
                      <span>{unreadCount}</span>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="notification-hero-text">
                <h1 className="notification-hero-title">Notifications</h1>
                <p className="notification-hero-subtitle">Stay updated with your entertainment world</p>
                
                <div className="notification-hero-stats">
                  <div className="notification-stat">
                    <div className="notification-stat-number">{unreadCount}</div>
                    <div className="notification-stat-label">Unread</div>
                  </div>
                  <div className="notification-stat">
                    <div className="notification-stat-number">{notifications.length}</div>
                    <div className="notification-stat-label">Total</div>
                  </div>
                  <div className="notification-stat">
                    <div className="notification-stat-number">{notifications.length - unreadCount}</div>
                    <div className="notification-stat-label">Read</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="notification-hero-actions">
              {unreadCount > 0 && (
                <button 
                  className="notification-action-btn notification-action-btn-primary"
                  onClick={handleMarkAllAsRead}
                >
                  <i className="bi bi-check-all me-2"></i>
                  Mark All Read
                </button>
              )}
              <Link to="/" className="notification-action-btn notification-action-btn-secondary">
                <i className="bi bi-house me-2"></i>
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-5">

      <div className="row g-4">
        {/* Enhanced Notifications List */}
        <div className="col-12 col-lg-8">
          {/* Enhanced Tabs */}
          <div className="notification-tabs-section">
            <div className="notification-tabs-container">
              {[
                { id: 'all', label: 'All', count: notifications.length, icon: 'bi-list-ul' },
                { id: 'unread', label: 'Unread', count: unreadCount, icon: 'bi-bell' },
                { id: 'new-release', label: 'Releases', count: notifications.filter(n => n.type === 'new-release').length, icon: 'bi-film' },
                { id: 'recommendation', label: 'Recommendations', count: notifications.filter(n => n.type === 'recommendation').length, icon: 'bi-lightbulb' }
              ].map((tab, index) => (
                <button
                  key={tab.id}
                  className={`notification-tab ${activeTab === tab.id ? 'notification-tab-active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="notification-tab-content">
                    <i className={`bi ${tab.icon} notification-tab-icon`}></i>
                    <span className="notification-tab-label">{tab.label}</span>
                    {tab.count > 0 && (
                      <span className="notification-tab-badge">{tab.count}</span>
                    )}
                  </div>
                  <div className="notification-tab-hover-effect"></div>
                </button>
              ))}
            </div>
          </div>

          {/* Enhanced Notifications */}
          <div className="notification-list-section">
            {filteredNotifications.length === 0 ? (
              <div className="notification-empty-state">
                <div className="notification-empty-icon-container">
                  <div className="notification-empty-icon-wrapper">
                    <i className="bi bi-inbox notification-empty-icon"></i>
                  </div>
                  <div className="notification-empty-icon-glow"></div>
                </div>
                <h3 className="notification-empty-title">No notifications</h3>
                <p className="notification-empty-description">You're all caught up!</p>
                <div className="notification-empty-decoration">
                  <div className="notification-empty-line notification-empty-line-1"></div>
                  <div className="notification-empty-line notification-empty-line-2"></div>
                  <div className="notification-empty-dot notification-empty-dot-1"></div>
                  <div className="notification-empty-dot notification-empty-dot-2"></div>
                </div>
              </div>
            ) : (
              <div className="notification-list">
                {filteredNotifications.map((notification, index) => (
                  <div
                    key={notification.id}
                    className={`notification-item ${!notification.read ? 'notification-item-unread' : ''}`}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="notification-item-inner">
                      <div className="notification-item-header">
                        <div className="notification-item-icon-container">
                          <div className={`notification-item-icon-wrapper notification-item-icon-${notification.priority}`}>
                            <i className={`bi ${getNotificationIcon(notification.type)} notification-item-icon`}></i>
                          </div>
                          <div className="notification-item-icon-glow"></div>
                        </div>
                        
                        <div className="notification-item-content">
                          <div className="notification-item-title-row">
                            <h4 className="notification-item-title">{notification.title}</h4>
                            <div className="notification-item-meta">
                              {!notification.read && (
                                <span className="notification-item-badge">New</span>
                              )}
                              <span className="notification-item-time">{notification.time}</span>
                            </div>
                          </div>
                          <p className="notification-item-message">{notification.message}</p>
                        </div>
                      </div>
                      
                      <div className="notification-item-actions">
                        <button 
                          className="notification-item-action-btn notification-item-action-btn-primary"
                          onClick={() => handleNotificationAction(notification)}
                        >
                          {notification.action}
                        </button>
                        {!notification.read && (
                          <button
                            className="notification-item-action-btn notification-item-action-btn-secondary"
                            onClick={() => handleMarkAsRead(notification.id)}
                          >
                            Mark as Read
                          </button>
                        )}
                        <button
                          className="notification-item-action-btn notification-item-action-btn-danger"
                          onClick={() => handleDeleteNotification(notification.id)}
                        >
                          <i className="bi bi-trash"></i>
                        </button>
                      </div>
                      
                      <div className="notification-item-hover-effect"></div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Enhanced Settings Panel */}
        <div className="col-12 col-lg-4">
          <div className="notification-settings-section">
            <div className="notification-settings-card">
              <div className="notification-settings-header">
                <div className="notification-settings-icon">
                  <i className="bi bi-gear"></i>
                </div>
                <h3 className="notification-settings-title">Notification Settings</h3>
              </div>
              
              <div className="notification-settings-content">
                {Object.entries(settings).map(([key, value], index) => (
                  <div 
                    key={key} 
                    className="notification-setting-item"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="notification-setting-info">
                      <h5 className="notification-setting-label">
                        {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                      </h5>
                      <p className="notification-setting-description">
                        {key === 'emailNotifications' && 'Receive notifications via email'}
                        {key === 'pushNotifications' && 'Get push notifications on your device'}
                        {key === 'newReleases' && 'Alert me about new movies and shows'}
                        {key === 'recommendations' && 'Personalized content recommendations'}
                        {key === 'socialUpdates' && 'Updates from friends and social features'}
                        {key === 'marketingEmails' && 'Promotional offers and updates'}
                      </p>
                    </div>
                    <div className="notification-setting-toggle">
                      <label className="notification-toggle-switch">
                        <input
                          type="checkbox"
                          checked={value}
                          onChange={() => handleSettingChange(key)}
                        />
                        <span className="notification-toggle-slider"></span>
                      </label>
                    </div>
                  </div>
                ))}
              </div>

              <div className="notification-settings-actions">
                <button 
                  className="notification-settings-action-btn notification-settings-action-btn-primary"
                  onClick={handleExportNotifications}
                >
                  <i className="bi bi-file-earmark-pdf me-2"></i>
                  Export as PDF
                </button>
                <button 
                  className="notification-settings-action-btn notification-settings-action-btn-secondary"
                  onClick={handleResetSettings}
                >
                  <i className="bi bi-arrow-clockwise me-2"></i>
                  Reset to Default
                </button>
              </div>
            </div>

            {/* Enhanced Quick Stats */}
            <div className="notification-stats-card">
              <div className="notification-stats-header">
                <h4 className="notification-stats-title">Quick Stats</h4>
              </div>
              <div className="notification-stats-content">
                <div className="notification-stats-grid">
                  <div className="notification-stat-item">
                    <div className="notification-stat-icon notification-stat-icon-unread">
                      <i className="bi bi-bell"></i>
                    </div>
                    <div className="notification-stat-info">
                      <div className="notification-stat-number">{unreadCount}</div>
                      <div className="notification-stat-label">Unread</div>
                    </div>
                  </div>
                  <div className="notification-stat-item">
                    <div className="notification-stat-icon notification-stat-icon-read">
                      <i className="bi bi-check-circle"></i>
                    </div>
                    <div className="notification-stat-info">
                      <div className="notification-stat-number">{notifications.length - unreadCount}</div>
                      <div className="notification-stat-label">Read</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
