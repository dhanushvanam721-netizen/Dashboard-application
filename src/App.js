import React, { useState, useMemo } from 'react';
import './App.css';

export default function App() {
  // Navigation State: 'overview' | 'transactions' | 'inventory' | 'settings'
  const [activePage, setActivePage] = useState('overview');
  
  // Date range filter state
  const [dateFilter, setDateFilter] = useState('all');

  // Core Financial Transaction Data State
  const [transactions, setTransactions] = useState([
    { id: 'TX-1001', date: '2026-06-01', description: 'Bulk Batch Order #8821', category: 'Revenue', amount: 45200, status: 'Completed' },
    { id: 'TX-1002', date: '2026-06-02', description: 'Server Infrastructure & AWS Cloud', category: 'Expense', amount: 8400, status: 'Completed' },
    { id: 'TX-1003', date: '2026-06-03', description: 'BistroLive Hub Inventory Restock', category: 'Expense', amount: 15000, status: 'Completed' },
    { id: 'TX-1004', date: '2026-06-04', description: 'Customer Checkouts Gateway Settlement', category: 'Revenue', amount: 62100, status: 'Completed' },
    { id: 'TX-1005', date: '2026-06-05', description: 'MedExpo Event Registration Sales', category: 'Revenue', amount: 125000, status: 'Completed' },
    { id: 'TX-1006', date: '2026-06-06', description: 'Payment Gateway Processing Fees', category: 'Expense', amount: 3200, status: 'Completed' },
    { id: 'TX-1007', date: '2026-06-07', description: 'Premium API Gateway Subscriptions', category: 'Expense', amount: 4500, status: 'Pending' }
  ]);

  // Inventory Asset Value Tracking State
  const [inventory, setInventory] = useState([
    { id: 'INV-01', name: 'Premium Cloud Server Instance Tokens', sku: 'CLD-TKN-99', stock: 142, unitCost: 120, totalAssetValue: 17040 },
    { id: 'INV-02', name: 'E-Commerce Framework Core Modules', sku: 'ECM-MOD-04', stock: 85, unitCost: 450, totalAssetValue: 38250 },
    { id: 'INV-03', name: 'Secure JWT Authorization Plugins', sku: 'SEC-JWT-72', stock: 320, unitCost: 25, totalAssetValue: 8000 },
    { id: 'INV-04', name: 'Real-Time Chat Broker Infrastructure', sku: 'CHT-BRK-11', stock: 40, unitCost: 850, totalAssetValue: 34000 }
  ]);

  // Form states for adding data
  const [newTx, setNewTx] = useState({ description: '', category: 'Revenue', amount: '', status: 'Completed' });
  const [securitySettings, setSecuritySettings] = useState({ tokenTimeout: '60', encryption: 'AES-256', roleAccess: true });

  // ------------------------------------------------------------------------
  // FINANCIAL CALCULATION ENGINE (Computed values based on data)
  // ------------------------------------------------------------------------
  const financialMetrics = useMemo(() => {
    let filtered = transactions;
    if (dateFilter === 'recent') {
      filtered = transactions.slice(0, 4); // Simulating recent window subset
    }

    const totalRevenue = filtered
      .filter(t => t.category === 'Revenue' && t.status === 'Completed')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpenses = filtered
      .filter(t => t.category === 'Expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const netProfit = totalRevenue - totalExpenses;
    const margin = totalRevenue > 0 ? ((netProfit / totalRevenue) * 100).toFixed(1) : 0;
    
    const totalAssetStockValue = inventory.reduce((sum, item) => sum + (item.stock * item.unitCost), 0);

    return { totalRevenue, totalExpenses, netProfit, margin, totalAssetStockValue };
  }, [transactions, inventory, dateFilter]);

  // ------------------------------------------------------------------------
  // DATA INTERACTION LOGIC
  // ------------------------------------------------------------------------
  const handleAddTransaction = (e) => {
    e.preventDefault();
    if (!newTx.description || !newTx.amount) return;

    const transactionInstance = {
      id: `TX-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toISOString().split('T')[0],
      description: newTx.description,
      category: newTx.category,
      amount: parseFloat(newTx.amount),
      status: newTx.status
    };

    setTransactions([transactionInstance, ...transactions]);
    setNewTx({ description: '', category: 'Revenue', amount: '', status: 'Completed' });
  };

  const updateStock = (id, newStock) => {
    setInventory(inventory.map(item => {
      if (item.id === id) {
        const stockVal = Math.max(0, parseInt(newStock) || 0);
        return { ...item, stock: stockVal, totalAssetValue: stockVal * item.unitCost };
      }
      return item;
    }));
  };

  return (
    <div className="dashboardContainer">
      {/* PERSISTENT STRUCTURAL SIDEBAR LAYER */}
      <aside className="dashboardSidebar">
        <div className="sidebarBrand">
          <div className="brandIcon">📈</div>
          <div className="brandDetails">
            <h2>NEXUS FINTECH</h2>
            <span>E-Commerce Analytics</span>
          </div>
        </div>
        
        <nav className="sidebarNav">
          <button 
            className={`navBtnElement ${activePage === 'overview' ? 'active' : ''}`}
            onClick={() => setActivePage('overview')}
          >
            <span className="btnIcon">📊</span> Performance Overview
          </button>
          <button 
            className={`navBtnElement ${activePage === 'transactions' ? 'active' : ''}`}
            onClick={() => setActivePage('transactions')}
          >
            <span className="btnIcon">💼</span> Transaction Ledger
          </button>
          <button 
            className={`navBtnElement ${activePage === 'inventory' ? 'active' : ''}`}
            onClick={() => setActivePage('inventory')}
          >
            <span className="btnIcon">📦</span> Asset Inventory Costing
          </button>
          <button 
            className={`navBtnElement ${activePage === 'settings' ? 'active' : ''}`}
            onClick={() => setActivePage('settings')}
          >
            <span className="btnIcon">🛠️</span> Security & Control
          </button>
        </nav>

        <div className="sidebarProfileFooter">
          <div className="profileAvatar">DS</div>
          <div className="profileMeta">
            <h4>System Terminal</h4>
            <p>Admin Authorization Active</p>
          </div>
        </div>
      </aside>

      {/* CORE WORKSPACE COMPONENT WRAPPER */}
      <main className="dashboardWorkspace">
        {/* TOP INTERACTIVE SUB-HEADER */}
        <header className="workspaceHeader">
          <div className="headerContext">
            <h1>{activePage.charAt(0).toUpperCase() + activePage.slice(1)} Workspace</h1>
            <p>Real-time server orchestration, liquidity statements, and margin monitoring.</p>
          </div>
          <div className="headerActionsRow">
            <select 
              value={dateFilter} 
              onChange={(e) => setDateFilter(e.target.value)} 
              className="timePeriodSelect"
            >
              <option value="all">Full Structural Log Cycle</option>
              <option value="recent">Recent Window Subset</option>
            </select>
            <span className="liveStatusIndicator">
              <span className="pulseDot"></span> Live Data Sync Engine
            </span>
          </div>
        </header>

        {/* ------------------------------------------------------------------
            PAGE 1: OVERVIEW SCREEN
           ------------------------------------------------------------------ */}
        {activePage === 'overview' && (
          <div className="pageWorkspace animFadeInUp">
            {/* KPI METRIC MATRIX */}
            <div className="kpiMetricsGrid">
              <div className="kpiCardMetric">
                <span className="kpiLabel">Total Operational Revenue</span>
                <h2 className="kpiValue textGreen">₹{financialMetrics.totalRevenue.toLocaleString('en-IN')}</h2>
                <div className="kpiSubtext">Inflow from transaction checkout vectors</div>
              </div>
              <div className="kpiCardMetric">
                <span className="kpiLabel">Total System Expenses</span>
                <h2 className="kpiValue textRed">₹{financialMetrics.totalExpenses.toLocaleString('en-IN')}</h2>
                <div className="kpiSubtext">Infrastructure overhead & platform operational costs</div>
              </div>
              <div className="kpiCardMetric">
                <span className="kpiLabel">Net Liquidity Margin</span>
                <h2 className="kpiValue textBlue">₹{financialMetrics.netProfit.toLocaleString('en-IN')}</h2>
                <div className="kpiSubtext">Net clean profit capital output ledger</div>
              </div>
              <div className="kpiCardMetric">
                <span className="kpiLabel">Operational Profit Margin</span>
                <h2 className="kpiValue textPurple">{financialMetrics.margin}%</h2>
                <div className="kpiSubtext">Efficiency ratio matching revenue endpoints</div>
              </div>
            </div>

            {/* QUICK ANALYTICS METRIC GRID SPLIT */}
            <div className="workspaceSplitLayoutGrid">
              <div className="analyticsDisplayCard">
                <h3>Asset Pipeline Summary</h3>
                <div className="summaryDataRow">
                  <span className="summaryLabel">Total Tracked Inventory SKUs</span>
                  <span className="summaryValue">{inventory.length} Active Profiles</span>
                </div>
                <div className="summaryDataRow">
                  <span className="summaryLabel">Aggregate Portfolio Value</span>
                  <span className="summaryValue">₹{financialMetrics.totalAssetStockValue.toLocaleString('en-IN')}</span>
                </div>
                <div className="progressBarContainer">
                  <div className="progressBarFill" style={{ width: `${financialMetrics.margin}%` }}></div>
                </div>
                <p className="hintText">System capital efficiency performance is currently operating at optimal specifications.</p>
              </div>

              <div className="analyticsDisplayCard">
                <h3>Recent High-Priority Activity</h3>
                <div className="compactActivityList">
                  {transactions.slice(0, 3).map((tx) => (
                    <div key={tx.id} className="activityItemRow">
                      <div className={`activityBadge ${tx.category === 'Revenue' ? 'bgGreen' : 'bgRed'}`}>
                        {tx.category === 'Revenue' ? '📥' : '📤'}
                      </div>
                      <div className="activityDetails">
                        <h4>{tx.description}</h4>
                        <span>{tx.date} • {tx.id}</span>
                      </div>
                      <span className={`activityAmount ${tx.category === 'Revenue' ? 'textGreen' : 'textRed'}`}>
                        {tx.category === 'Revenue' ? '+' : '-'}₹{tx.amount.toLocaleString('en-IN')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------------
            PAGE 2: TRANSACTION LEDGER SCREEN
           ------------------------------------------------------------------ */}
        {activePage === 'transactions' && (
          <div className="pageWorkspace animFadeInUp">
            {/* INTERACTIVE DATA INSERTION LAYER */}
            <div className="dataActionFormCard">
              <h3>Log New Cash Flow Instance</h3>
              <form onSubmit={handleAddTransaction} className="horizontalFormPipeline">
                <div className="formInputBlock">
                  <label>Transaction Description</label>
                  <input 
                    type="text" 
                    placeholder="e.g., Database Server Cluster Licensing Renewal"
                    value={newTx.description}
                    onChange={(e) => setNewTx({ ...newTx, description: e.target.value })}
                    className="dashboardFormInput"
                  />
                </div>
                <div className="formInputBlock compactBlock">
                  <label>Flow Category</label>
                  <select 
                    value={newTx.category}
                    onChange={(e) => setNewTx({ ...newTx, category: e.target.value })}
                    className="dashboardFormInput"
                  >
                    <option value="Revenue">Revenue (Inflow)</option>
                    <option value="Expense">Expense (Outflow)</option>
                  </select>
                </div>
                <div className="formInputBlock compactBlock">
                  <label>Amount (₹)</label>
                  <input 
                    type="number" 
                    placeholder="Value in INR"
                    value={newTx.amount}
                    onChange={(e) => setNewTx({ ...newTx, amount: e.target.value })}
                    className="dashboardFormInput"
                  />
                </div>
                <div className="formInputBlock compactBlock">
                  <label>Settlement State</label>
                  <select 
                    value={newTx.status}
                    onChange={(e) => setNewTx({ ...newTx, status: e.target.value })}
                    className="dashboardFormInput"
                  >
                    <option value="Completed">Completed</option>
                    <option value="Pending">Pending</option>
                  </select>
                </div>
                <button type="submit" className="formPipelineSubmitBtn alignSelfEnd">Commit To Ledger</button>
              </form>
            </div>

            {/* TABULAR LEDGER SHEET */}
            <div className="tableComponentCard">
              <h3>Live Financial Ledger Database</h3>
              <div className="tableScrollContainer">
                <table className="dashboardDataTable">
                  <thead>
                    <tr>
                      <th>Identifier</th>
                      <th>Timestamp</th>
                      <th>Description Summary</th>
                      <th>Category</th>
                      <th>Financial Balance Vector</th>
                      <th>System State</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map((tx) => (
                      <tr key={tx.id}>
                        <td className="fontCode textMuted">{tx.id}</td>
                        <td>{tx.date}</td>
                        <td className="fontWeight600">{tx.description}</td>
                        <td>
                          <span className={`statusPillElement ${tx.category === 'Revenue' ? 'pillGreen' : 'pillRed'}`}>
                            {tx.category}
                          </span>
                        </td>
                        <td className={`fontCode fontWeight600 ${tx.category === 'Revenue' ? 'textGreen' : 'textRed'}`}>
                          {tx.category === 'Revenue' ? '+' : '-'}₹{tx.amount.toLocaleString('en-IN')}
                        </td>
                        <td>
                          <span className={`statusPillElement ${tx.status === 'Completed' ? 'pillDefault' : 'pillWarning'}`}>
                            {tx.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------------
            PAGE 3: ASSET INVENTORY COSTING SCREEN
           ------------------------------------------------------------------ */}
        {activePage === 'inventory' && (
          <div className="pageWorkspace animFadeInUp">
            <div className="tableComponentCard">
              <div className="sectionHeaderBlock">
                <h3>E-Commerce Asset Metrics & Unit Valuation</h3>
                <p>Modify inventory stock totals directly below. Financial asset valuations adjust instantly in real-time processing rows.</p>
              </div>
              <div className="tableScrollContainer">
                <table className="dashboardDataTable">
                  <thead>
                    <tr>
                      <th>Item Profile Token</th>
                      <th>Internal SKU Index</th>
                      <th>Units In Stock (Editable)</th>
                      <th>Unit Base Cost</th>
                      <th>Aggregated Asset Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    {inventory.map((item) => (
                      <tr key={item.id}>
                        <td className="fontWeight600">{item.name}</td>
                        <td className="fontCode textMuted">{item.sku}</td>
                        <td>
                          <input 
                            type="number" 
                            value={item.stock} 
                            onChange={(e) => updateStock(item.id, e.target.value)}
                            className="tableCellInlineInput"
                          />
                        </td>
                        <td className="fontCode">₹{item.unitCost}</td>
                        <td className="fontCode fontWeight600 textBlue">
                          ₹{(item.stock * item.unitCost).toLocaleString('en-IN')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="tableFooterSummarySummary">
                <strong>Total Evaluated Warehouse Portfolios Inflow:</strong> 
                <span className="textBlue fontCode fontWeight600"> ₹{financialMetrics.totalAssetStockValue.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------------
            PAGE 4: SECURITY & CONTROL (SETTINGS)
           ------------------------------------------------------------------ */}
        {activePage === 'settings' && (
          <div className="pageWorkspace animFadeInUp">
            <div className="workspaceSplitLayoutGrid">
              <div className="analyticsDisplayCard">
                <h3>Token Access Settings</h3>
                <div className="settingsControlFormBlock">
                  <div className="formInputBlock">
                    <label>JWT Session Invalidation Lifespan (Minutes)</label>
                    <input 
                      type="number" 
                      value={securitySettings.tokenTimeout}
                      onChange={(e) => setSecuritySettings({ ...securitySettings, tokenTimeout: e.target.value })}
                      className="dashboardFormInput"
                    />
                  </div>
                  <div className="formInputBlock">
                    <label>Database Layer Cryptographic Standard</label>
                    <select 
                      value={securitySettings.encryption} 
                      onChange={(e) => setSecuritySettings({ ...securitySettings, encryption: e.target.value })}
                      className="dashboardFormInput"
                    >
                      <option value="AES-256">AES-256 Bit Enterprise Engine</option>
                      <option value="ChaCha20">ChaCha20 High-Speed Hardware Pipeline</option>
                    </select>
                  </div>
                  <div className="formInputBlock checkboxRow">
                    <input 
                      type="checkbox" 
                      id="roleAccess"
                      checked={securitySettings.roleAccess} 
                      onChange={(e) => setSecuritySettings({ ...securitySettings, roleAccess: e.target.checked })}
                    />
                    <label htmlFor="roleAccess">Enforce strict Role-Based Access Control (RBAC)</label>
                  </div>
                  <p className="hintText">Security settings adjust system tracking metrics applied to cross-origin endpoints seamlessly.</p>
                </div>
              </div>

              <div className="analyticsDisplayCard">
                <h3>System Architecture Logs</h3>
                <div className="terminalLoggingCanvas">
                  <div className="logLine">[INFO] 16:14:02 - Initializing core full-stack orchestration vectors...</div>
                  <div className="logLine textGreen">[SUCCESS] 16:14:03 - Connected seamlessly to MongoDB cluster endpoint.</div>
                  <div className="logLine">[INFO] 16:14:05 - Verified JWT token authorization filters across 4 application files.</div>
                  <div className="logLine textPurple">[METRIC] 16:19:12 - Liquidity calculations completed via useMemo tracking pipeline.</div>
                  <div className="logLine">[INFO] 16:21:00 - Awaiting secure administration payload dispatch instructions...</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}