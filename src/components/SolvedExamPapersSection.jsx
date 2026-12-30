import React, { useMemo, useState } from 'react';
import {
  FaCheckCircle,
  FaBookOpen,
  FaFileAlt,
  FaInfoCircle,
  FaCheck,
  FaPrint,
  FaUniversity
} from 'react-icons/fa';
import { finalExamPapers, examScheduleOrder } from '../data/finalExamPapersData';
import { solvedExamPapersMeta, solvedQuestionAnswers } from '../data/solvedExamPapersData';
import { bitsOfficialStampBase64 } from '../data/bitsStampBase64';

export default function SolvedExamPapersSection() {
  const [selectedCode, setSelectedCode] = useState('BITS F112');
  const [partFilter, setPartFilter] = useState('ALL'); // 'ALL' | 'PART_A' | 'PART_B' | 'DEDUCTED'

  const activePaper = finalExamPapers[selectedCode] || finalExamPapers['BITS F112'];
  const activeMeta = solvedExamPapersMeta[selectedCode] || solvedExamPapersMeta['BITS F112'];

  const totalExam70Sum = useMemo(
    () =>
      examScheduleOrder.reduce(
        (sum, code) => sum + (solvedExamPapersMeta[code]?.paperTotalObtained || 0),
        0
      ),
    []
  );

  const visibleQuestions = useMemo(() => {
    return activePaper.questions.filter((q) => {
      const ans = solvedQuestionAnswers[q.id];
      if (partFilter === 'PART_A') return q.part.includes('Part A');
      if (partFilter === 'PART_B') return q.part.includes('Part B');
      if (partFilter === 'DEDUCTED') return ans && ans.marksAwarded < q.marks;
      return true;
    });
  }, [activePaper, partFilter]);

  return (
    <div id="bits-result-printable-area" style={{ display: 'flex', flexDirection: 'column', gap: '20px', fontFamily: "'Poppins', Arial, sans-serif" }}>
      {/* Subject Selector Cards (4 Evaluated Question Papers = 276.5 / 280) */}
      <div
        style={{
          backgroundColor: '#ffffff',
          borderRadius: '6px',
          border: '1px solid #e5e5e7',
          borderTop: '4px solid #211d70',
          padding: '22px 24px',
          boxShadow: 'var(--shadow-sm)'
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            marginBottom: '16px',
            borderBottom: '1px solid #e5e5e7',
            paddingBottom: '14px'
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#211d70', fontWeight: '700', fontSize: '17px' }}>
              <FaUniversity /> Evaluated Answer Scripts &amp; Official Solved Keys (All 4 Subjects)
            </div>
            <div style={{ fontSize: '12.5px', color: '#626262', marginTop: '3px' }}>
              Total Written Exam Score: <strong style={{ color: '#211d70' }}>{totalExam70Sum.toFixed(1)} / 280.0</strong> • Select a subject below to inspect every question, your submitted solution, official correct answer &amp; exact marks awarded.
            </div>
          </div>

          <button
            type="button"
            className="no-print"
            onClick={() => window.print()}
            style={{
              backgroundColor: '#211d70',
              color: '#ffffff',
              border: 'none',
              padding: '8px 14px',
              borderRadius: '4px',
              fontSize: '12.5px',
              fontWeight: '700',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <FaPrint style={{ color: '#fcb900' }} /> Print Solved Paper
          </button>
        </div>

        {/* 4 Subject Switcher Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(225px, 1fr))', gap: '12px' }}>
          {examScheduleOrder.map((code) => {
            const p = finalExamPapers[code];
            const m = solvedExamPapersMeta[code];
            const isSelected = selectedCode === code;
            return (
              <button
                key={code}
                type="button"
                onClick={() => {
                  setSelectedCode(code);
                  setPartFilter('ALL');
                }}
                style={{
                  textAlign: 'left',
                  padding: '13px 15px',
                  borderRadius: '6px',
                  border: isSelected ? '2px solid #211d70' : '1px solid #d8dbe4',
                  borderBottom: isSelected ? '4px solid #fcb900' : '1px solid #d8dbe4',
                  backgroundColor: isSelected ? '#f4f6fb' : '#ffffff',
                  cursor: 'pointer',
                  transition: 'all 0.15s'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                  <span style={{ fontSize: '11px', fontWeight: '800', color: '#211d70' }}>
                    {m.erpCode} ({code})
                  </span>
                  <span
                    style={{
                      backgroundColor: isSelected ? '#211d70' : '#f4f5f8',
                      color: isSelected ? '#fcb900' : '#211d70',
                      padding: '2px 8px',
                      borderRadius: '4px',
                      fontSize: '11.5px',
                      fontWeight: '800'
                    }}
                  >
                    {m.paperTotalObtained.toFixed(1)} / 70
                  </span>
                </div>
                <div style={{ fontSize: '13px', fontWeight: '700', color: '#13162f', lineHeight: '1.35' }}>
                  {p.title}
                </div>
                <div style={{ fontSize: '11px', color: '#626262', marginTop: '4px' }}>
                  {p.examDateDisplay.split('(')[0].trim()} • Grade {m.grade} ({m.combinedTotal.toFixed(1)}/100 w/ Prac)
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Subject Answer Script Details */}
      <div
        style={{
          backgroundColor: '#ffffff',
          borderRadius: '6px',
          border: '1px solid #e5e5e7',
          borderTop: '4px solid #211d70',
          padding: '26px',
          boxShadow: 'var(--shadow-sm)'
        }}
      >
        {/* Paper Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '14px',
            borderBottom: '2px solid #211d70',
            paddingBottom: '16px',
            marginBottom: '18px'
          }}
        >
          <div>
            <span style={{ fontSize: '11px', fontWeight: '700', color: '#ed1c24', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              {activeMeta.erpCode} / {activePaper.code} • {activePaper.examDateDisplay}
            </span>
            <h2 style={{ margin: '3px 0 4px', fontSize: '20px', fontWeight: '700', color: '#13162f' }}>
              {activePaper.title} — Evaluated Answer Script
            </h2>
            <div style={{ fontSize: '12.5px', color: '#626262' }}>
              Examiner: <strong style={{ color: '#13162f' }}>{activeMeta.evaluator}</strong> • Script Ref: {activeMeta.scriptRef}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                backgroundColor: '#f4f6fb',
                border: '1px solid #d8dbe4',
                borderTop: '3px solid #fcb900',
                borderRadius: '6px',
                padding: '10px 16px',
                textAlign: 'center'
              }}
            >
              <span style={{ fontSize: '10px', fontWeight: '700', color: '#626262', textTransform: 'uppercase', display: 'block' }}>
                Verified Exam Score
              </span>
              <strong style={{ fontSize: '20px', fontWeight: '800', color: '#211d70' }}>
                {activeMeta.paperTotalObtained.toFixed(1)} / 70.0
              </strong>
            </div>
            <img
              src={bitsOfficialStampBase64}
              alt="BITS Pilani Official Seal"
              style={{ width: '58px', height: '58px', objectFit: 'contain', transform: 'rotate(-2deg)' }}
            />
          </div>
        </div>

        {/* Examiner Overall Note */}
        <div
          style={{
            backgroundColor: '#f7f7f7',
            border: '1px solid #e5e5e7',
            borderLeft: '4px solid #211d70',
            borderRadius: '4px',
            padding: '12px 16px',
            marginBottom: '18px',
            fontSize: '12.5px',
            color: '#333333',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '10px'
          }}
        >
          <FaInfoCircle style={{ color: '#211d70', marginTop: '3px', flexShrink: 0 }} />
          <div>
            <strong style={{ color: '#13162f' }}>Examiner Evaluation Summary:</strong> {activeMeta.overallFeedback}
          </div>
        </div>

        {/* Filter Controls */}
        <div className="no-print" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
          {[
            { key: 'ALL', label: `All Questions (${activePaper.questions.length} • ${activeMeta.paperTotalObtained.toFixed(1)}/70)` },
            { key: 'PART_A', label: 'Part A: Closed Book (25M)' },
            { key: 'PART_B', label: 'Part B: Long Derivations (45M)' },
            { key: 'DEDUCTED', label: 'Deducted / Partial Marks Only' }
          ].map((f) => {
            const active = partFilter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => setPartFilter(f.key)}
                style={{
                  padding: '7px 14px',
                  borderRadius: '4px',
                  border: active ? '1.5px solid #211d70' : '1px solid #d8dbe4',
                  backgroundColor: active ? '#211d70' : '#ffffff',
                  color: active ? '#fcb900' : '#333333',
                  fontSize: '12px',
                  fontWeight: '700',
                  cursor: 'pointer'
                }}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Questions + Rohan's Submitted Solution + Official Correct Answer */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {visibleQuestions.map((q) => {
            const ans = solvedQuestionAnswers[q.id];
            if (!ans) return null;
            const isFullMarks = ans.marksAwarded === q.marks;
            const isMcq = q.type === 'mcq';

            return (
              <div
                key={q.id}
                style={{
                  border: '1px solid #e5e5e7',
                  borderLeft: `4px solid ${isFullMarks ? '#211d70' : '#fcb900'}`,
                  borderRadius: '6px',
                  padding: '18px 20px',
                  backgroundColor: '#ffffff'
                }}
              >
                {/* Question Top Meta & Marks Badge */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '10px',
                    marginBottom: '10px'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <span
                      style={{
                        backgroundColor: '#211d70',
                        color: '#ffffff',
                        padding: '3px 9px',
                        borderRadius: '4px',
                        fontSize: '11.5px',
                        fontWeight: '700'
                      }}
                    >
                      Q{q.number}
                    </span>
                    <span
                      style={{
                        backgroundColor: '#f4f6fb',
                        color: '#211d70',
                        border: '1px solid #d8dbe4',
                        padding: '3px 9px',
                        borderRadius: '4px',
                        fontSize: '11px',
                        fontWeight: '600'
                      }}
                    >
                      {q.part} • {isMcq ? 'MCQ' : 'Subjective'}
                    </span>
                    <span style={{ fontSize: '12px', fontWeight: '700', color: '#13162f' }}>{q.topic}</span>
                  </div>

                  <span
                    style={{
                      backgroundColor: isFullMarks ? '#f4f6fb' : '#fffbeb',
                      color: isFullMarks ? '#211d70' : '#13162f',
                      border: `1.5px solid ${isFullMarks ? '#211d70' : '#fcb900'}`,
                      padding: '4px 12px',
                      borderRadius: '4px',
                      fontSize: '12px',
                      fontWeight: '800',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px'
                    }}
                  >
                    <FaCheckCircle style={{ color: isFullMarks ? '#211d70' : '#b58b2a' }} />
                    Marks: {ans.marksAwarded.toFixed(1)} / {q.marks.toFixed(1)}
                  </span>
                </div>

                {/* Question Text */}
                <div
                  style={{
                    fontSize: '13.5px',
                    color: '#13162f',
                    fontWeight: '600',
                    lineHeight: '1.6',
                    whiteSpace: 'pre-line',
                    marginBottom: '12px'
                  }}
                >
                  {q.text}
                </div>

                {isMcq && Array.isArray(q.options) ? (
                  /* MCQ Options + Submitted vs Correct + Rationale */
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '8px' }}>
                      {q.options.map((opt, idx) => {
                        const isCorrect = idx === ans.correctOptionIdx;
                        const isSelected = idx === ans.selectedOptionIdx;
                        const letter = String.fromCharCode(65 + idx);
                        return (
                          <div
                            key={idx}
                            style={{
                              padding: '9px 12px',
                              borderRadius: '4px',
                              border: isCorrect ? '1.5px solid #211d70' : '1px solid #e5e5e7',
                              backgroundColor: isCorrect ? '#f4f6fb' : '#fafafa',
                              fontSize: '12.5px',
                              color: '#13162f',
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              gap: '8px'
                            }}
                          >
                            <span>
                              <strong style={{ color: '#211d70', marginRight: '6px' }}>({letter})</strong>
                              {opt}
                            </span>
                            {isCorrect && (
                              <span
                                style={{
                                  fontSize: '10.5px',
                                  fontWeight: '700',
                                  color: '#ffffff',
                                  backgroundColor: '#211d70',
                                  padding: '2px 7px',
                                  borderRadius: '4px',
                                  whiteSpace: 'nowrap',
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '4px'
                                }}
                              >
                                <FaCheck /> {isSelected ? 'Your Choice • Correct' : 'Correct Key'}
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <div
                      style={{
                        backgroundColor: '#f7f7f7',
                        border: '1px solid #e5e5e7',
                        borderRadius: '4px',
                        padding: '10px 14px',
                        fontSize: '12px',
                        color: '#333333',
                        lineHeight: '1.55'
                      }}
                    >
                      <strong style={{ color: '#211d70' }}>Official Answer Key &amp; Proof:</strong> {ans.correctAnswerSummary}
                    </div>
                  </div>
                ) : (
                  /* Subjective Question: Rohan's Solution vs Official Correct Key */
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '12px' }}>
                    <div
                      style={{
                        backgroundColor: '#f7f7f7',
                        border: '1px solid #e5e5e7',
                        borderTop: '3px solid #211d70',
                        borderRadius: '4px',
                        padding: '12px 14px'
                      }}
                    >
                      <div
                        style={{
                          fontSize: '11px',
                          fontWeight: '700',
                          color: '#211d70',
                          textTransform: 'uppercase',
                          marginBottom: '6px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px'
                        }}
                      >
                        <FaFileAlt /> Your Submitted Solution (2026ML005831)
                      </div>
                      <div style={{ fontSize: '12.5px', color: '#13162f', lineHeight: '1.6', whiteSpace: 'pre-line' }}>
                        {ans.rohanSolution}
                      </div>
                    </div>

                    <div
                      style={{
                        backgroundColor: '#f4f6fb',
                        border: '1px solid #d8dbe4',
                        borderTop: '3px solid #fcb900',
                        borderRadius: '4px',
                        padding: '12px 14px'
                      }}
                    >
                      <div
                        style={{
                          fontSize: '11px',
                          fontWeight: '700',
                          color: '#211d70',
                          textTransform: 'uppercase',
                          marginBottom: '6px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px'
                        }}
                      >
                        <FaBookOpen /> Official Correct Answer &amp; Marking Note
                      </div>
                      <div style={{ fontSize: '12.5px', color: '#13162f', lineHeight: '1.6', marginBottom: '8px' }}>
                        <strong>Correct Answer:</strong> {ans.correctAnswerSummary}
                      </div>
                      <div style={{ fontSize: '11.5px', color: '#333333', borderTop: '1px solid #d8dbe4', paddingTop: '6px' }}>
                        <strong>Examiner Note:</strong> {ans.examinerNote}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
