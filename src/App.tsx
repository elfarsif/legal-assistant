import React, { useEffect, useState } from 'react'
import type { LegalAssessmentPayload } from './types'
import './App.css'

type TabId = 'overview' | 'risk-analysis' | 'description' | 'factors' | 'mitigation' | 'recommendations' | 'next-steps'

interface Tab {
  id: TabId
  label: string
  icon: React.ReactNode
}

function App() {
  const [payload, setPayload] = useState<LegalAssessmentPayload | null>(null)
  const [activeTab, setActiveTab] = useState<TabId>('overview')

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'ui_component_render' && event.data?.source === 'agentos') {
        setPayload(event.data.payload as LegalAssessmentPayload)
        
        window.parent.postMessage({
          type: 'ui_component_ready',
          message: 'Legal assessment memo rendered successfully'
        }, event.origin || '*')
      }
    }

    window.addEventListener('message', handleMessage)
    return () => window.removeEventListener('message', handleMessage)
  }, [])

  if (!payload) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Waiting for assessment data...</p>
      </div>
    )
  }

  const { riskAnalysis } = payload
  const riskScore = riskAnalysis.riskScore

  const getRiskColorClass = (rating: string) => {
    switch (rating) {
      case 'GREEN': return 'risk-green'
      case 'YELLOW': return 'risk-yellow'
      case 'ORANGE': return 'risk-orange'
      case 'RED': return 'risk-red'
      default: return 'risk-yellow'
    }
  }

  const getScoreColorClass = (score: number) => {
    if (score <= 2) return 'score-green'
    if (score <= 3) return 'score-yellow'
    if (score <= 4) return 'score-orange'
    return 'score-red'
  }

  const getRiskLabel = (rating: string) => {
    switch (rating) {
      case 'GREEN': return 'Low Risk'
      case 'YELLOW': return 'Medium Risk'
      case 'ORANGE': return 'High Risk'
      case 'RED': return 'Critical Risk'
      default: return 'Unknown'
    }
  }

  const formatDate = (dateStr: string) => {
    try {
      return new Date(dateStr).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    } catch {
      return dateStr
    }
  }

  const getEffectivenessClass = (value: string) => {
    switch (value) {
      case 'High': return 'badge-high'
      case 'Medium': return 'badge-medium'
      case 'Low': return 'badge-low'
      default: return ''
    }
  }

  const getStatusClass = (status: string) => {
    switch (status) {
      case 'Active': return 'status-active'
      case 'Expired': return 'status-expired'
      case 'Superseded': return 'status-superseded'
      case 'Unclear': return 'status-unclear'
      case 'Open': return 'status-open'
      case 'Mitigated': return 'status-mitigated'
      case 'Accepted': return 'status-accepted'
      case 'Closed': return 'status-closed'
      default: return ''
    }
  }

  const tabs: Tab[] = [
    {
      id: 'overview',
      label: 'Overview',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      )
    },
    {
      id: 'risk-analysis',
      label: 'Risk Analysis',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      )
    },
    {
      id: 'description',
      label: 'Description',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      )
    },
    {
      id: 'factors',
      label: 'Risk Factors',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
        </svg>
      )
    },
    {
      id: 'mitigation',
      label: 'Mitigation',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      )
    },
    {
      id: 'recommendations',
      label: 'Recommendations',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    },
    {
      id: 'next-steps',
      label: 'Next Steps',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 5l7 7-7 7" />
        </svg>
      )
    }
  ]

  // Filter tabs based on available data
  const visibleTabs = tabs.filter(tab => {
    switch (tab.id) {
      case 'factors':
        return (payload.contributingFactors && payload.contributingFactors.length > 0) ||
               (payload.mitigatingFactors && payload.mitigatingFactors.length > 0)
      case 'mitigation':
        return payload.mitigationOptions && payload.mitigationOptions.length > 0
      case 'next-steps':
        return (payload.nextSteps && payload.nextSteps.length > 0) ||
               (payload.monitoringPlan && payload.monitoringPlan.length > 0)
      default:
        return true
    }
  })

  return (
    <div className="memo-container">
      {/* Fixed Header */}
      <header className="memo-header">
        <div className="header-content">
          <div className="header-title">
            <div className="header-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div>
              <h1>Legal Risk Assessment</h1>
              <p className="subtitle">Confidential Memorandum</p>
            </div>
          </div>
          <div className={`risk-badge-large ${getRiskColorClass(riskAnalysis.riskLevel)}`}>
            <span className="risk-score">{riskScore}</span>
            <span className="risk-label">{getRiskLabel(riskAnalysis.riskLevel)}</span>
          </div>
        </div>
      </header>

      {/* Tab Navigation */}
      <nav className="tab-navigation">
        <div className="tab-list">
          {visibleTabs.map(tab => (
            <button
              key={tab.id}
              className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="tab-icon">{tab.icon}</span>
              <span className="tab-label">{tab.label}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* Tab Content */}
      <main className="tab-content">
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="tab-panel">
            {/* Meta Information */}
            <section className="meta-section">
              <div className="meta-grid">
                <div className="meta-item">
                  <label>Assessment Date</label>
                  <span>{formatDate(payload.assessmentDate)}</span>
                </div>
                <div className="meta-item">
                  <label>Assessor</label>
                  <span>{payload.assessor}</span>
                </div>
                <div className="meta-item">
                  <label>Privileged</label>
                  <span className={`privilege-badge ${payload.privileged === 'Yes' ? 'privileged' : ''}`}>
                    {payload.privileged || 'No'}
                  </span>
                </div>
              </div>
              <div className="matter-box">
                <label>Matter</label>
                <p>{payload.matter}</p>
              </div>
            </section>

            {/* Risk Register Summary */}
            {payload.riskRegister && (
              <section className="risk-register-banner">
                <h3 className="banner-title">Risk Register</h3>
                <div className="register-items">
                  {payload.riskRegister.riskCategory && (
                    <div className="register-item">
                      <span className="register-label">Category</span>
                      <span className="register-value category-badge">{payload.riskRegister.riskCategory}</span>
                    </div>
                  )}
                  {payload.riskRegister.owner && (
                    <div className="register-item">
                      <span className="register-label">Owner</span>
                      <span className="register-value">{payload.riskRegister.owner}</span>
                    </div>
                  )}
                  {payload.riskRegister.status && (
                    <div className="register-item">
                      <span className="register-label">Status</span>
                      <span className={`register-value status-badge ${getStatusClass(payload.riskRegister.status)}`}>
                        {payload.riskRegister.status}
                      </span>
                    </div>
                  )}
                  {payload.riskRegister.nextReviewDate && (
                    <div className="register-item">
                      <span className="register-label">Next Review</span>
                      <span className="register-value">{formatDate(payload.riskRegister.nextReviewDate)}</span>
                    </div>
                  )}
                </div>
                {payload.riskRegister.notes && (
                  <div className="register-notes">
                    <label>Notes</label>
                    <p>{payload.riskRegister.notes}</p>
                  </div>
                )}
              </section>
            )}

            {/* Background and Context */}
            {payload.backgroundAndContext && (
              <section className="section">
                <h2 className="section-title">
                  <span className="section-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </span>
                  Background and Context
                </h2>
                <div className="context-card">
                  <div className="context-grid">
                    {payload.backgroundAndContext.documentType && (
                      <div className="context-item">
                        <label>Document Type</label>
                        <span>{payload.backgroundAndContext.documentType}</span>
                      </div>
                    )}
                    {payload.backgroundAndContext.executionDate && (
                      <div className="context-item">
                        <label>Execution Date</label>
                        <span>{formatDate(payload.backgroundAndContext.executionDate)}</span>
                      </div>
                    )}
                    {payload.backgroundAndContext.currentStatus && (
                      <div className="context-item">
                        <label>Current Status</label>
                        <span className={`status-badge ${getStatusClass(payload.backgroundAndContext.currentStatus)}`}>
                          {payload.backgroundAndContext.currentStatus}
                        </span>
                      </div>
                    )}
                    {payload.backgroundAndContext.governingLaw && (
                      <div className="context-item">
                        <label>Governing Law</label>
                        <span>{payload.backgroundAndContext.governingLaw}</span>
                      </div>
                    )}
                  </div>
                  
                  {payload.backgroundAndContext.parties && payload.backgroundAndContext.parties.length > 0 && (
                    <div className="context-section">
                      <label>Parties</label>
                      <div className="parties-list">
                        {payload.backgroundAndContext.parties.map((party, i) => (
                          <span key={i} className="party-tag">{party}</span>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {payload.backgroundAndContext.transactionPurpose && (
                    <div className="context-section">
                      <label>Transaction Purpose</label>
                      <p>{payload.backgroundAndContext.transactionPurpose}</p>
                    </div>
                  )}
                  
                  {payload.backgroundAndContext.additionalContext && (
                    <div className="context-section">
                      <label>Additional Context</label>
                      <p>{payload.backgroundAndContext.additionalContext}</p>
                    </div>
                  )}
                </div>
              </section>
            )}
          </div>
        )}

        {/* Risk Analysis Tab */}
        {activeTab === 'risk-analysis' && (
          <div className="tab-panel">
            {/* Risk Score Formula with Cards */}
            <div className="risk-formula-row">
              <div className={`risk-card score-card ${getScoreColorClass(riskAnalysis.severity.score)}`}>
                <div className="risk-card-top">
                  <span className="risk-card-label">Severity</span>
                  <div className="score-badge">{riskAnalysis.severity.score}</div>
                </div>
                <p className="risk-level-name">{riskAnalysis.severity.label}</p>
                <p className="risk-rationale">{riskAnalysis.severity.rationale}</p>
              </div>
              
              <div className="formula-operator">×</div>
              
              <div className={`risk-card score-card ${getScoreColorClass(riskAnalysis.likelihood.score)}`}>
                <div className="risk-card-top">
                  <span className="risk-card-label">Likelihood</span>
                  <div className="score-badge">{riskAnalysis.likelihood.score}</div>
                </div>
                <p className="risk-level-name">{riskAnalysis.likelihood.label}</p>
                <p className="risk-rationale">{riskAnalysis.likelihood.rationale}</p>
              </div>
              
              <div className="formula-operator">=</div>
              
              <div className={`result-badge ${getRiskColorClass(riskAnalysis.riskLevel)}`}>
                <span className="result-score">{riskScore}</span>
                <span className="result-label">{getRiskLabel(riskAnalysis.riskLevel)}</span>
              </div>
            </div>

            {/* Visual Risk Matrix */}
            <div className="risk-matrix-container">
              <h4>Risk Matrix Position</h4>
              <div className="risk-matrix">
                <div className="matrix-y-label">Severity</div>
                <div className="matrix-main">
                  <div className="matrix-grid">
                    {[5, 4, 3, 2, 1].map(severity => (
                      <div key={severity} className="matrix-row">
                        <span className="matrix-label">{severity}</span>
                        {[1, 2, 3, 4, 5].map(likelihood => {
                          const score = severity * likelihood
                          let cellClass = 'matrix-cell '
                          if (score <= 4) cellClass += 'cell-green'
                          else if (score <= 9) cellClass += 'cell-yellow'
                          else if (score <= 15) cellClass += 'cell-orange'
                          else cellClass += 'cell-red'
                          
                          const isCurrentPosition = 
                            severity === riskAnalysis.severity.score && 
                            likelihood === riskAnalysis.likelihood.score
                          
                          return (
                            <div 
                              key={likelihood} 
                              className={`${cellClass} ${isCurrentPosition ? 'current-position' : ''}`}
                            >
                              {isCurrentPosition && <span className="position-marker">{score}</span>}
                            </div>
                          )
                        })}
                      </div>
                    ))}
                    <div className="matrix-row matrix-x-labels">
                      <span className="matrix-label"></span>
                      {[1, 2, 3, 4, 5].map(n => (
                        <span key={n} className="matrix-x-label">{n}</span>
                      ))}
                    </div>
                  </div>
                  <div className="matrix-x-title">Likelihood</div>
                </div>
              </div>
              
              {/* Legend */}
              <div className="matrix-legend">
                <div className="legend-item">
                  <span className="legend-color cell-green"></span>
                  <span>Low (1-4)</span>
                </div>
                <div className="legend-item">
                  <span className="legend-color cell-yellow"></span>
                  <span>Medium (5-9)</span>
                </div>
                <div className="legend-item">
                  <span className="legend-color cell-orange"></span>
                  <span>High (10-15)</span>
                </div>
                <div className="legend-item">
                  <span className="legend-color cell-red"></span>
                  <span>Critical (16-25)</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Description Tab */}
        {activeTab === 'description' && (
          <div className="tab-panel">
            <div className="content-box description-box">
              <p className="summary-text">{payload.riskDescription.summary}</p>
              {payload.riskDescription.identifiedRisks && payload.riskDescription.identifiedRisks.length > 0 && (
                <div className="identified-risks">
                  <h4>Identified Risks</h4>
                  <ul className="risks-list">
                    {payload.riskDescription.identifiedRisks.map((risk, i) => (
                      <li key={i}>
                        <span className="risk-bullet">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                          </svg>
                        </span>
                        {risk}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Factors Tab */}
        {activeTab === 'factors' && (
          <div className="tab-panel">
            <div className="factors-grid">
              {payload.contributingFactors && payload.contributingFactors.length > 0 && (
                <div className="factor-card contributing">
                  <h3>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Contributing Factors
                  </h3>
                  <div className="factor-content">
                    {payload.contributingFactors.map((factor, i) => (
                      <div key={i} className="factor-item">
                        <span className="factor-number">{i + 1}</span>
                        <p>{factor}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {payload.mitigatingFactors && payload.mitigatingFactors.length > 0 && (
                <div className="factor-card mitigating">
                  <h3>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Mitigating Factors
                  </h3>
                  <div className="factor-content">
                    {payload.mitigatingFactors.map((factor, i) => (
                      <div key={i} className="factor-item">
                        <span className="factor-number">{i + 1}</span>
                        <p>{factor}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Mitigation Tab */}
        {activeTab === 'mitigation' && payload.mitigationOptions && (
          <div className="tab-panel">
            <div className="mitigation-table-container">
              <table className="mitigation-table">
                <thead>
                  <tr>
                    <th>Option</th>
                    <th>Effectiveness</th>
                    <th>Cost/Effort</th>
                    <th>Recommended</th>
                  </tr>
                </thead>
                <tbody>
                  {payload.mitigationOptions.map((option, i) => (
                    <tr key={i} className={option.recommended === 'Yes' ? 'recommended-row' : ''}>
                      <td className="option-cell">{option.option}</td>
                      <td>
                        <span className={`badge ${getEffectivenessClass(option.effectiveness)}`}>
                          {option.effectiveness}
                        </span>
                      </td>
                      <td>
                        <span className={`badge ${getEffectivenessClass(option.costEffort)}`}>
                          {option.costEffort}
                        </span>
                      </td>
                      <td>
                        <span className={`badge ${option.recommended === 'Yes' ? 'badge-recommended' : 'badge-not-recommended'}`}>
                          {option.recommended}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Recommendations Tab */}
        {activeTab === 'recommendations' && (
          <div className="tab-panel">
            <section className="section">
              <h2 className="section-title">
                <span className="section-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </span>
                Recommended Approach
              </h2>
              <div className="content-box highlight-box">
                {payload.recommendedApproach.map((step, i) => (
                  <div key={i} className="approach-step">
                    <span className="step-number">{i + 1}</span>
                    <p>{step.replace(/^\d+\.\s*/, '')}</p>
                  </div>
                ))}
              </div>
            </section>

            {payload.residualRisk && (
              <section className="section">
                <h2 className="section-title">
                  <span className="section-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </span>
                  Residual Risk
                </h2>
                <div className="content-box">
                  <p>{payload.residualRisk}</p>
                </div>
              </section>
            )}
          </div>
        )}

        {/* Next Steps Tab */}
        {activeTab === 'next-steps' && (
          <div className="tab-panel">
            {payload.monitoringPlan && payload.monitoringPlan.length > 0 && (
              <section className="section">
                <h2 className="section-title">
                  <span className="section-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </span>
                  Monitoring Plan
                </h2>
                <div className="content-box">
                  {payload.monitoringPlan.map((item, i) => (
                    <div key={i} className="monitoring-item">
                      <span className="monitoring-number">{i + 1}</span>
                      <p>{item}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {payload.nextSteps && payload.nextSteps.length > 0 && (
              <section className="section">
                <h2 className="section-title">
                  <span className="section-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                  Action Items
                </h2>
                <div className="next-steps-list">
                  {payload.nextSteps.map((step, i) => (
                    <div key={i} className="next-step-item">
                      <div className="step-checkbox">
                        <span>{i + 1}</span>
                      </div>
                      <p>{step}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="memo-footer">
        <p>This assessment was generated on {formatDate(payload.assessmentDate)} and should be reviewed by qualified legal professionals.</p>
        <p className="disclaimer">This document is for informational purposes only and does not constitute legal advice.</p>
      </footer>
    </div>
  )
}

export default App
