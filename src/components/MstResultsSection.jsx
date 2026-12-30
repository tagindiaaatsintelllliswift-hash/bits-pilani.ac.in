import React, { useState, useMemo, useEffect } from 'react';
import {
  FaCheckCircle,
  FaPrint,
  FaGraduationCap,
  FaUniversity,
  FaFileAlt,
  FaCheck,
  FaDownload,
  FaAward,
  FaTrophy,
  FaSearch,
  FaFilter,
  FaUsers,
  FaLock,
  FaClock,
  FaProjectDiagram,
  FaBookOpen
} from 'react-icons/fa';
import {
  rohanSem1FinalScorecard,
  rohanSem1PracticalProjectGrade,
  cohortSem1FinalRankings,
  sem1FinalCohortStats,
  bitsOfficialGradeScale,
  bitsOfficialStatusSymbols
} from '../data/semester2CurriculumData';
import OfficialGradeCardModal from './OfficialGradeCardModal';
import SolvedExamPapersSection from './SolvedExamPapersSection';
import { bitsOfficialStampBase64 } from '../data/bitsStampBase64';
import {
  isSem1ResultPublished,
  getRemainingToResultMs,
  formatIstClock,
  formatCountdownHms
} from '../utils/resultReleaseGate';

export default function MstResultsSection({ initialSubTab = 'grade_statement', nowMs: externalNowMs }) {
  const [activeSubTab, setActiveSubTab] = useState(
    initialSubTab === 'class_ranking'
      ? 'class_ranking'
      : initialSubTab === 'practical_project'
      ? 'practical_project'
      : initialSubTab === 'solved_papers'
      ? 'solved_papers'
      : 'grade_statement'
  ); // 'grade_statement' | 'practical_project' | 'solved_papers' | 'class_ranking'
  const [isGradeCardModalOpen, setIsGradeCardModalOpen] = useState(false);
  const [modalInitialType, setModalInitialType] = useState('sem1_final');

  useEffect(() => {
    if (
      initialSubTab === 'class_ranking' ||
      initialSubTab === 'practical_project' ||
      initialSubTab === 'solved_papers' ||
      initialSubTab === 'grade_statement'
    ) {
      setActiveSubTab(initialSubTab);
    }
  }, [initialSubTab]);
  const [copiedLink, setCopiedLink] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterGrade, setFilterGrade] = useState('ALL');
  const [sortBy, setSortBy] = useState('rank'); // 'rank' | 'total' | 'name'
  const [sortOrder, setSortOrder] = useState('asc'); // 'asc' | 'desc'
  const [localNowMs, setLocalNowMs] = useState(() => Date.now());

  useEffect(() => {
    if (typeof externalNowMs === 'number') return undefined;
    const id = setInterval(() => setLocalNowMs(Date.now()), 1000);
    return () => clearInterval(id);
  }, [externalNowMs]);

  const effectiveNowMs = typeof externalNowMs === 'number' ? externalNowMs : localNowMs;
  const resultPublished = isSem1ResultPublished(effectiveNowMs);
  const remainingMs = getRemainingToResultMs(effectiveNowMs);

  const scorecard = rohanSem1FinalScorecard;
  const practical = rohanSem1PracticalProjectGrade;

  const filteredRankings = useMemo(() => {
    return cohortSem1FinalRankings
      .filter((student) => {
        if (filterGrade !== 'ALL') {
          if (filterGrade === 'A' && student.grade !== 'A') return false;
          if (filterGrade === 'A-' && student.grade !== 'A-') return false;
          if (filterGrade === 'B' && !student.grade.startsWith('B')) return false;
          if (filterGrade === 'C' && !student.grade.startsWith('C')) return false;
        }
        if (searchQuery.trim() !== '') {
          const q = searchQuery.toLowerCase();
          if (
            !student.name.toLowerCase().includes(q) &&
            !student.roll.toLowerCase().includes(q)
          ) {
            return false;
          }
        }
        return true;
      })
      .sort((a, b) => {
        let comparison = 0;
        if (sortBy === 'rank') {
          comparison = a.rank - b.rank;
        } else if (sortBy === 'total') {
          comparison = b.total - a.total;
        } else if (sortBy === 'name') {
          comparison = a.name.localeCompare(b.name);
        }
        return sortOrder === 'asc' ? comparison : -comparison;
      });
  }, [searchQuery, filterGrade, sortBy, sortOrder]);

  const handlePrint = () => {
    window.print();
  };

  const handleCopyVerification = () => {
    navigator.clipboard.writeText(
      `BITS Pilani WILP End Semester Grade Statement — ${scorecard.studentName} (${scorecard.rollNumber}) • First Semester 2026–27 • Total: ${scorecard.totalMarksObtained.toFixed(1)}/${scorecard.totalMaxMarks} (99.00%) • SGPA: ${scorecard.sgpa} • Status: AC (Allowed to Continue) • Ref: ${scorecard.transcriptRefNo}`
    );
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  if (!resultPublished) {
    const studentName = localStorage.getItem('studentName') || scorecard.studentName;
    const studentRoll = localStorage.getItem('studentRoll') || scorecard.rollNumber;

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', fontFamily: "'Poppins', Arial, sans-serif" }}>
        <div
          style={{
            background: 'linear-gradient(135deg, #13162f 0%, #211d70 72%, #2b268f 100%)',
            borderBottom: '4px solid #fcb900',
            borderRadius: '6px',
            padding: '28px 30px',
            color: '#ffffff',
            boxShadow: 'var(--shadow-sm)'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <span
                style={{
                  backgroundColor: '#fcb900',
                  color: '#13162f',
                  padding: '4px 12px',
                  borderRadius: '4px',
                  fontSize: '11px',
                  fontWeight: '700',
                  textTransform: 'uppercase',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  marginBottom: '10px'
                }}
              >
                <FaLock /> Controller of Examinations Result Embargo
              </span>
              <h1 style={{ fontSize: '23px', fontWeight: '700', margin: '4px 0 6px', color: '#ffffff' }}>
                First Semester Official Result &amp; Whole Class Ranking
              </h1>
              <p style={{ fontSize: '13.5px', color: '#d8dbe4', margin: 0, maxWidth: '760px', lineHeight: '1.55' }}>
                Birla Institute of Technology &amp; Science, Pilani • Work Integrated Learning Programmes (WILP)
                <br />
                Scheduled Publication: <strong style={{ color: '#fcb900' }}>30 December 2026 at 11:00:00 AM IST</strong>
              </p>
            </div>

            <div
              style={{
                backgroundColor: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(252,185,0,0.55)',
                borderRadius: '6px',
                padding: '14px 20px',
                textAlign: 'center',
                minWidth: '240px'
              }}
            >
              <div style={{ fontSize: '10.5px', color: '#fcb900', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Result Unlocks In (IST)
              </div>
              <div style={{ fontSize: '24px', fontWeight: '800', color: '#ffffff', marginTop: '4px', fontVariantNumeric: 'tabular-nums' }}>
                {formatCountdownHms(remainingMs)}
              </div>
              <div style={{ fontSize: '11px', color: '#d8dbe4', marginTop: '4px', fontVariantNumeric: 'tabular-nums' }}>
                <FaClock style={{ marginRight: '5px', verticalAlign: '-1px' }} />
                {formatIstClock(effectiveNowMs)}
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            backgroundColor: '#ffffff',
            border: '1px solid #e5e5e7',
            borderTop: '4px solid #211d70',
            borderRadius: '6px',
            padding: '28px',
            boxShadow: 'var(--shadow-sm)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px', flexWrap: 'wrap' }}>
            <FaUniversity style={{ color: '#211d70', fontSize: '22px' }} />
            <h2 style={{ margin: 0, fontSize: '18px', fontWeight: '700', color: '#13162f' }}>
              Result Declaration Sealed Until 11:00 AM IST Today
            </h2>
          </div>
          <p style={{ fontSize: '13.5px', color: '#333333', lineHeight: '1.65', margin: '0 0 18px' }}>
            Dear <strong>{studentName}</strong> (ID No.: <strong style={{ color: '#211d70' }}>{studentRoll}</strong>), as notified under Circular{' '}
            <strong>BITS/COE/RESULTS/2026-27/311</strong>, First Semester 2026–27 End Semester Grade Statements, Semester Practical Project Grades, Official PDF Grade Cards, and the 45-Student Whole Class Merit Ranking are sealed by the Division of Evaluation &amp; Examinations and will appear here automatically at{' '}
            <strong style={{ color: '#211d70' }}>11:00:00 AM IST (30 December 2026)</strong>.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
              gap: '12px',
              backgroundColor: '#f7f7f7',
              border: '1px solid #e5e5e7',
              borderRadius: '6px',
              padding: '16px',
              fontSize: '12.5px'
            }}
          >
            <div>
              <span style={{ display: 'block', fontSize: '10.5px', color: '#626262', fontWeight: '700', textTransform: 'uppercase' }}>Candidate</span>
              <strong style={{ color: '#13162f' }}>{studentName} ({studentRoll})</strong>
            </div>
            <div>
              <span style={{ display: 'block', fontSize: '10.5px', color: '#626262', fontWeight: '700', textTransform: 'uppercase' }}>Programme</span>
              <strong style={{ color: '#13162f' }}>M.Tech. AI &amp; ML (AIMLCZG)</strong>
            </div>
            <div>
              <span style={{ display: 'block', fontSize: '10.5px', color: '#626262', fontWeight: '700', textTransform: 'uppercase' }}>Scheduled Unlock</span>
              <strong style={{ color: '#211d70' }}>30 Dec 2026 • 11:00:00 AM IST</strong>
            </div>
            <div>
              <span style={{ display: 'block', fontSize: '10.5px', color: '#626262', fontWeight: '700', textTransform: 'uppercase' }}>Status</span>
              <strong style={{ color: '#ed1c24' }}>Sealed • Auto-Publishes at 11 AM IST</strong>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '22px', fontFamily: "'Poppins', Arial, sans-serif" }}>
      {/* 1. Official End Semester Declaration Banner */}
      <div
        style={{
          background: 'linear-gradient(135deg, #13162f 0%, #211d70 72%, #2b268f 100%)',
          borderBottom: '4px solid #fcb900',
          borderRadius: '6px',
          padding: '26px 30px',
          color: '#ffffff',
          boxShadow: 'var(--shadow-sm)'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
                <span
                  style={{
                    backgroundColor: '#fcb900',
                    color: '#13162f',
                    padding: '3px 10px',
                    borderRadius: '4px',
                    fontSize: '11px',
                    fontWeight: '700',
                    textTransform: 'uppercase',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px'
                  }}
                >
                  {activeSubTab === 'practical_project' ? (
                    <>
                      <FaProjectDiagram /> Semester Practical Project Grade
                    </>
                  ) : activeSubTab === 'solved_papers' ? (
                    <>
                      <FaBookOpen /> Evaluated Answer Scripts
                    </>
                  ) : activeSubTab === 'class_ranking' ? (
                    <>
                      <FaTrophy /> Whole Class Merit List
                    </>
                  ) : (
                    <>
                      <FaAward /> End Semester Grade Statement
                    </>
                  )}
                </span>
                <span
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.12)',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    color: '#ffffff',
                    padding: '3px 10px',
                    borderRadius: '4px',
                    fontSize: '11px',
                    fontWeight: '700'
                  }}
                >
                  {activeSubTab === 'practical_project'
                    ? `${practical.courseCode} • 4 Categories Evaluated`
                    : activeSubTab === 'solved_papers'
                    ? '4 Exam Papers • 60 Solved Questions'
                    : `${scorecard.accumulatedUnits} Units Cleared • Status: AC`}
                </span>
            </div>

            <h1 style={{ fontSize: '23px', fontWeight: '700', margin: '4px 0 6px', color: '#ffffff' }}>
              {activeSubTab === 'grade_statement'
                ? 'First Semester Official Grade Statement (2026–27)'
                : activeSubTab === 'practical_project'
                ? 'Semester Practical Project Grade (BITS F113-PR)'
                : activeSubTab === 'solved_papers'
                ? 'Solved Question Papers, Submitted Solutions & Answer Key'
                : `Whole Class Result & Merit List (${sem1FinalCohortStats.totalStudents} Students)`}
            </h1>
            <p style={{ fontSize: '13.5px', color: '#d8dbe4', margin: 0, maxWidth: '760px', lineHeight: '1.55' }}>
              Birla Institute of Technology &amp; Science, Pilani • Work Integrated Learning Programmes (WILP)
              <br />
              <strong style={{ color: '#ffffff' }}>{scorecard.program}</strong> • Declared: {scorecard.declarationDate} ({scorecard.declarationTime})
            </p>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button
              onClick={() => {
                setModalInitialType(activeSubTab === 'practical_project' ? 'practical_project' : 'sem1_final');
                setIsGradeCardModalOpen(true);
              }}
              style={{
                backgroundColor: '#ed1c24',
                color: '#ffffff',
                border: 'none',
                padding: '10px 18px',
                borderRadius: '4px',
                fontWeight: '700',
                fontSize: '13px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <FaDownload />{' '}
              {activeSubTab === 'practical_project'
                ? 'Practical Project Grade (PDF)'
                : 'Official Grade Sheet (PDF)'}
            </button>
            <button
              onClick={handlePrint}
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.14)',
                color: '#ffffff',
                border: '1px solid rgba(255, 255, 255, 0.32)',
                padding: '10px 14px',
                borderRadius: '4px',
                fontWeight: '700',
                fontSize: '12.5px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              <FaPrint /> Print
            </button>
            <button
              onClick={handleCopyVerification}
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.14)',
                color: '#ffffff',
                border: '1px solid rgba(255, 255, 255, 0.32)',
                padding: '10px 15px',
                borderRadius: '4px',
                fontWeight: '600',
                fontSize: '12.5px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '7px'
              }}
            >
              {copiedLink ? <FaCheck style={{ color: '#fcb900' }} /> : <FaFileAlt />}
              {copiedLink ? 'Statement Ref Copied!' : 'Copy Statement Ref'}
            </button>
          </div>
        </div>

        {/* Highlights Strip */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(185px, 1fr))',
            gap: '14px',
            marginTop: '22px',
            borderTop: '1px solid rgba(255, 255, 255, 0.15)',
            paddingTop: '18px'
          }}
        >
          <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.08)', padding: '12px 15px', borderRadius: '6px' }}>
            <span style={{ fontSize: '10.5px', color: '#d8dbe4', textTransform: 'uppercase', fontWeight: '600' }}>Student &amp; ID No.</span>
            <div style={{ fontSize: '14.5px', fontWeight: '700', color: '#ffffff', marginTop: '2px' }}>{scorecard.studentName}</div>
            <span style={{ fontSize: '11px', color: '#fcb900', fontWeight: '600' }}>{scorecard.rollNumber}</span>
          </div>

          <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.08)', border: '1px solid rgba(252, 185, 0, 0.45)', padding: '12px 15px', borderRadius: '6px' }}>
            <span style={{ fontSize: '10.5px', color: '#fcb900', textTransform: 'uppercase', fontWeight: '700' }}>
              {activeSubTab === 'practical_project' ? 'Practical Component' : 'Exam + Practical Split'}
            </span>
            <div style={{ fontSize: '16.5px', fontWeight: '700', color: '#ffffff', marginTop: '2px' }}>
              {activeSubTab === 'practical_project'
                ? '4 / 4 Categories Evaluated'
                : `${scorecard.totalExam70Obtained.toFixed(1)}/280 + ${scorecard.totalPractical30Obtained.toFixed(1)}/120`}
            </div>
            <span style={{ fontSize: '11px', color: '#d8dbe4' }}>
              {activeSubTab === 'practical_project'
                ? `${practical.courseCode} • Capstone & Viva`
                : '70M Comprehensive + 30M Practical'}
            </span>
          </div>

          <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.08)', padding: '12px 15px', borderRadius: '6px' }}>
            <span style={{ fontSize: '10.5px', color: '#d8dbe4', textTransform: 'uppercase', fontWeight: '600' }}>
              {activeSubTab === 'practical_project' ? 'Practical Project Score' : 'Semester Aggregate'}
            </span>
            <div style={{ fontSize: '19px', fontWeight: '800', color: '#fcb900', marginTop: '2px' }}>
              {activeSubTab === 'practical_project' ? (
                <>
                  {practical.totalMarksObtained.toFixed(1)}{' '}
                  <span style={{ fontSize: '12.5px', color: '#d8dbe4' }}>/ {practical.totalMaxMarks}</span>
                </>
              ) : (
                <>
                  {scorecard.totalMarksObtained.toFixed(1)}{' '}
                  <span style={{ fontSize: '12.5px', color: '#d8dbe4' }}>/ {scorecard.totalMaxMarks}</span>
                </>
              )}
            </div>
            <span style={{ fontSize: '11px', color: '#d8dbe4' }}>
              Percentage: {activeSubTab === 'practical_project' ? practical.overallPercentage.toFixed(1) : scorecard.overallPercentage.toFixed(2)}%
            </span>
          </div>

          <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.08)', padding: '12px 15px', borderRadius: '6px' }}>
            <span style={{ fontSize: '10.5px', color: '#d8dbe4', textTransform: 'uppercase', fontWeight: '600' }}>
              {activeSubTab === 'class_ranking'
                ? 'Cohort Rank'
                : activeSubTab === 'practical_project'
                ? 'Practical Grade Awarded'
                : 'SGPA / CGPA & Report'}
            </span>
            <div style={{ fontSize: '19px', fontWeight: '800', color: '#ffffff', marginTop: '2px' }}>
              {activeSubTab === 'class_ranking' ? (
                <>Rank #1 <span style={{ fontSize: '12.5px', color: '#d8dbe4' }}>of {sem1FinalCohortStats.totalStudents}</span></>
              ) : activeSubTab === 'practical_project' ? (
                <>Grade {practical.grade}</>
              ) : (
                <>{scorecard.sgpa} <span style={{ fontSize: '12.5px', color: '#d8dbe4' }}>/ 10.00</span></>
              )}
            </div>
            <span style={{ fontSize: '11px', color: '#d8dbe4' }}>
              {activeSubTab === 'class_ranking'
                ? 'Highest in Batch (99.00% • SGPA 10.00)'
                : activeSubTab === 'practical_project'
                ? `${practical.qualitativeStanding} • Status: AC`
                : 'Report: AC — Allowed to Continue'}
            </span>
          </div>
        </div>
      </div>

      {/* 2. Sub-Tab Switcher: Grade Statement vs Whole Class Result & Ranking */}
      <div
        style={{
          display: 'flex',
          gap: '10px',
          borderBottom: '2px solid #e5e5e7',
          paddingBottom: '10px',
          overflowX: 'auto',
          WebkitOverflowScrolling: 'touch'
        }}
      >
        {[
          {
            key: 'grade_statement',
            icon: <FaGraduationCap />,
            label: 'End Semester Grade Statement',
            badge: '396.0 / 400 • SGPA 10.00'
          },
          {
            key: 'practical_project',
            icon: <FaProjectDiagram />,
            label: 'Practical Project Grade',
            badge: '99.5 / 100 • Grade A++'
          },
          {
            key: 'solved_papers',
            icon: <FaBookOpen />,
            label: 'Solved Papers & Answer Scripts',
            badge: '276.5 / 280 • All 4 Papers'
          },
          {
            key: 'class_ranking',
            icon: <FaTrophy />,
            label: 'Whole Class Result & Ranking (45 Students)',
            badge: 'Rank #1 • Batch Merit List'
          }
        ].map((tab) => {
          const isActive = activeSubTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveSubTab(tab.key)}
              style={{
                padding: '10px 18px',
                borderRadius: '4px',
                border: isActive ? '2px solid #211d70' : '1px solid #d8dbe4',
                borderBottom: isActive ? '3px solid #fcb900' : '1px solid #d8dbe4',
                backgroundColor: isActive ? '#211d70' : '#ffffff',
                color: isActive ? '#ffffff' : '#333333',
                fontWeight: '700',
                fontSize: '13px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                whiteSpace: 'nowrap'
              }}
            >
              <span style={{ color: isActive ? '#fcb900' : '#211d70', display: 'inline-flex' }}>{tab.icon}</span>
              {tab.label}
              <span
                style={{
                  backgroundColor: isActive ? '#fcb900' : '#f4f6fb',
                  color: isActive ? '#13162f' : '#211d70',
                  padding: '2px 8px',
                  borderRadius: '4px',
                  fontSize: '11px',
                  fontWeight: '700'
                }}
              >
                {tab.badge}
              </span>
            </button>
          );
        })}
      </div>

      {/* 3A. END SEMESTER GRADE STATEMENT VIEW */}
      {activeSubTab === 'grade_statement' ? (
        <div
          id="bits-result-printable-area"
          style={{
            backgroundColor: '#ffffff',
            borderRadius: '6px',
            boxShadow: 'var(--shadow-sm)',
            border: '1px solid #e5e5e7',
            borderTop: '4px solid #211d70',
            padding: '28px'
          }}
        >
          {/* University Document Header */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '2px solid #211d70',
              paddingBottom: '18px',
              marginBottom: '22px',
              flexWrap: 'wrap',
              gap: '15px'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#211d70', fontWeight: '700', fontSize: '17.5px' }}>
                <FaUniversity /> BIRLA INSTITUTE OF TECHNOLOGY &amp; SCIENCE, PILANI
              </div>
              <div style={{ fontSize: '13px', color: '#333333', fontWeight: '600', marginTop: '2px' }}>
                Work Integrated Learning Programmes (WILP) • Division of Evaluation &amp; Examinations
              </div>
              <div style={{ fontSize: '12px', color: '#626262', marginTop: '2px' }}>
                End Semester Grade Statement • {scorecard.semester} • Declared {scorecard.declarationDate}
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                backgroundColor: '#f7f7f7',
                padding: '8px 16px',
                borderRadius: '4px',
                border: '1px solid #e5e5e7'
              }}
            >
              <img
                src={bitsOfficialStampBase64}
                alt="BITS Pilani Official Seal"
                style={{
                  width: '60px',
                  height: '60px',
                  objectFit: 'contain',
                  transform: 'rotate(-2deg)'
                }}
              />
              <div style={{ textAlign: 'left' }}>
                <span style={{ fontSize: '10px', color: '#626262', fontWeight: '600', textTransform: 'uppercase', display: 'block' }}>
                  Controller Verification
                </span>
                <div style={{ fontSize: '12.5px', fontWeight: '700', color: '#211d70', display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <FaCheckCircle style={{ color: '#211d70' }} /> Digitally Issued
                </div>
                <span style={{ fontSize: '10px', color: '#626262' }}>Ref: {scorecard.transcriptRefNo}</span>
              </div>
            </div>
          </div>

          {/* Student Particulars Strip */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
              gap: '14px',
              backgroundColor: '#f7f7f7',
              padding: '15px 18px',
              borderRadius: '4px',
              border: '1px solid #e5e5e7',
              marginBottom: '22px',
              fontSize: '13px'
            }}
          >
            <div>
              <span style={{ color: '#626262', display: 'block', fontSize: '10.5px', fontWeight: '600', textTransform: 'uppercase' }}>Student Name</span>
              <strong style={{ color: '#13162f', fontSize: '14px' }}>{scorecard.studentName}</strong>
            </div>
            <div>
              <span style={{ color: '#626262', display: 'block', fontSize: '10.5px', fontWeight: '600', textTransform: 'uppercase' }}>ID No.</span>
              <strong style={{ color: '#211d70' }}>{scorecard.rollNumber}</strong>
            </div>
            <div>
              <span style={{ color: '#626262', display: 'block', fontSize: '10.5px', fontWeight: '600', textTransform: 'uppercase' }}>Programme</span>
              <strong style={{ color: '#13162f' }}>{scorecard.program}</strong>
            </div>
            <div>
              <span style={{ color: '#626262', display: 'block', fontSize: '10.5px', fontWeight: '600', textTransform: 'uppercase' }}>Report / Status</span>
              <strong style={{ color: '#211d70' }}>{scorecard.academicStanding}</strong>
            </div>
          </div>

          {/* Course-wise Grade & Marks Breakdown */}
          <div style={{ marginBottom: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '12px' }}>
              <h3 style={{ fontSize: '16.5px', color: '#211d70', fontWeight: '700', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <FaGraduationCap /> First Semester Course Performance — Exam (/70) + Practical (/30)
              </h3>
              <span style={{ backgroundColor: '#f4f6fb', color: '#211d70', border: '1px solid #d8dbe4', padding: '4px 12px', borderRadius: '4px', fontSize: '11.5px', fontWeight: '700' }}>
                Accumulated Units: {scorecard.accumulatedUnits}
              </span>
            </div>

            <div style={{ overflowX: 'auto', border: '1px solid #e5e5e7', borderRadius: '4px', marginBottom: '18px' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '12.5px', minWidth: '720px' }}>
                <thead>
                  <tr style={{ backgroundColor: '#211d70', color: '#ffffff' }}>
                    <th style={{ padding: '11px 12px' }}>Course No.</th>
                    <th style={{ padding: '11px 12px' }}>Course Title</th>
                    <th style={{ padding: '11px 8px', textAlign: 'center' }}>Units</th>
                    <th style={{ padding: '11px 8px', textAlign: 'center' }}>Exam (/70)</th>
                    <th style={{ padding: '11px 8px', textAlign: 'center' }}>Practical (/30)</th>
                    <th style={{ padding: '11px 8px', textAlign: 'center' }}>Total (/100)</th>
                    <th style={{ padding: '11px 8px', textAlign: 'center' }}>Grade</th>
                    <th style={{ padding: '11px 8px', textAlign: 'center' }}>GP</th>
                    <th style={{ padding: '11px 8px', textAlign: 'center' }}>U × GP</th>
                  </tr>
                </thead>
                <tbody>
                  {scorecard.subjectScores.map((s, idx) => (
                    <tr key={s.code} style={{ backgroundColor: idx % 2 === 0 ? '#ffffff' : '#f7f7f7', borderBottom: '1px solid #e5e5e7' }}>
                      <td style={{ padding: '11px 12px', fontWeight: '700', color: '#211d70', whiteSpace: 'nowrap' }}>{s.code}</td>
                      <td style={{ padding: '11px 12px' }}>
                        <strong style={{ color: '#13162f' }}>{s.name}</strong>
                      </td>
                      <td style={{ padding: '11px 8px', textAlign: 'center', fontWeight: '600', color: '#333333' }}>{s.units}</td>
                      <td style={{ padding: '11px 8px', textAlign: 'center', fontWeight: '600', color: '#13162f' }}>{s.exam70.toFixed(1)}</td>
                      <td style={{ padding: '11px 8px', textAlign: 'center', fontWeight: '600', color: '#13162f' }}>{s.practical30.toFixed(1)}</td>
                      <td style={{ padding: '11px 8px', textAlign: 'center', fontWeight: '800', color: '#211d70', fontSize: '13.5px' }}>{s.obtained.toFixed(1)}</td>
                      <td style={{ padding: '11px 8px', textAlign: 'center', fontWeight: '700', color: '#13162f' }}>{s.grade}</td>
                      <td style={{ padding: '11px 8px', textAlign: 'center', fontWeight: '700', color: '#111111' }}>{s.gradePoint}</td>
                      <td style={{ padding: '11px 8px', textAlign: 'center', fontWeight: '700', color: '#211d70' }}>{s.weightedPoints}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr style={{ backgroundColor: '#f4f6fb', borderTop: '2px solid #211d70', fontWeight: '700' }}>
                    <td colSpan={2} style={{ padding: '12px', color: '#211d70' }}>
                      CUMULATIVE SEMESTER SUMMARY
                    </td>
                    <td style={{ padding: '12px 8px', textAlign: 'center', color: '#211d70' }}>{scorecard.accumulatedUnits}</td>
                    <td style={{ padding: '12px 8px', textAlign: 'center', color: '#13162f' }}>
                      {scorecard.totalExam70Obtained.toFixed(1)} / 280
                    </td>
                    <td style={{ padding: '12px 8px', textAlign: 'center', color: '#13162f' }}>
                      {scorecard.totalPractical30Obtained.toFixed(1)} / 120
                    </td>
                    <td style={{ padding: '12px 8px', textAlign: 'center', color: '#211d70', fontSize: '14px', fontWeight: '800' }}>
                      {scorecard.totalMarksObtained.toFixed(1)} / {scorecard.totalMaxMarks}
                    </td>
                    <td style={{ padding: '12px 8px', textAlign: 'center', color: '#13162f' }}>A</td>
                    <td style={{ padding: '12px 8px', textAlign: 'center', color: '#211d70' }}>10</td>
                    <td style={{ padding: '12px 8px', textAlign: 'center', color: '#211d70' }}>{scorecard.totalGradePointsWeighted}</td>
                  </tr>
                </tfoot>
              </table>
            </div>

            {/* Authentic BITS Pilani Summary Tiles */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))', gap: '12px', marginBottom: '16px', textAlign: 'center' }}>
              <div style={{ backgroundColor: '#f7f7f7', border: '1px solid #e5e5e7', borderTop: '3px solid #211d70', borderRadius: '4px', padding: '12px 14px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ fontSize: '10.5px', fontWeight: '700', color: '#626262', textTransform: 'uppercase' }}>Total Marks</div>
                <div style={{ fontSize: '19px', fontWeight: '800', color: '#211d70', marginTop: '3px' }}>396.0 / 400</div>
                <div style={{ fontSize: '11.5px', color: '#333333', marginTop: '2px' }}>Aggregate: {scorecard.overallPercentage.toFixed(2)}%</div>
              </div>

              <div style={{ backgroundColor: '#f7f7f7', border: '1px solid #e5e5e7', borderTop: '3px solid #211d70', borderRadius: '4px', padding: '12px 14px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ fontSize: '10.5px', fontWeight: '700', color: '#626262', textTransform: 'uppercase' }}>Accumulated Units</div>
                <div style={{ fontSize: '19px', fontWeight: '800', color: '#13162f', marginTop: '3px' }}>{scorecard.accumulatedUnits} Units</div>
                <div style={{ fontSize: '11.5px', color: '#333333', marginTop: '2px' }}>Units Used in CGPA: {scorecard.unitsForCgpa}</div>
              </div>

              <div style={{ backgroundColor: '#f7f7f7', border: '1px solid #e5e5e7', borderTop: '3px solid #fcb900', borderRadius: '4px', padding: '12px 14px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ fontSize: '10.5px', fontWeight: '700', color: '#626262', textTransform: 'uppercase' }}>SGPA &amp; CGPA</div>
                <div style={{ fontSize: '19px', fontWeight: '800', color: '#13162f', marginTop: '3px' }}>10.00 / 10.00</div>
                <div style={{ fontSize: '11.5px', color: '#333333', marginTop: '2px' }}>Grade: A (Excellent)</div>
              </div>

              <div style={{ backgroundColor: '#f7f7f7', border: '1px solid #e5e5e7', borderTop: '3px solid #211d70', borderRadius: '4px', padding: '12px 14px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ fontSize: '10.5px', fontWeight: '700', color: '#626262', textTransform: 'uppercase' }}>Report / Status</div>
                <div style={{ fontSize: '19px', fontWeight: '800', color: '#211d70', marginTop: '3px' }}>AC</div>
                <div style={{ fontSize: '11.5px', color: '#333333', marginTop: '2px' }}>Allowed to Continue</div>
              </div>
            </div>

            {/* Authentic Grade Scale & Official Status Symbols Legend */}
            <div style={{ backgroundColor: '#f7f7f7', border: '1px solid #e5e5e7', borderRadius: '4px', padding: '12px 14px', fontSize: '11.5px', color: '#333333', lineHeight: '1.6' }}>
              <div>
                <strong>BITS Pilani 10-Point Grade Scale:</strong>{' '}
                {bitsOfficialGradeScale.map((g) => `${g.grade} (${g.points} — ${g.qualitative})`).join('  •  ')}
              </div>
              <div style={{ marginTop: '4px' }}>
                <strong>Official Grade Statement Symbols:</strong>{' '}
                {bitsOfficialStatusSymbols.map((s) => `${s.code}: ${s.meaning}`).join('  •  ')}
              </div>
            </div>
          </div>

          {/* Official Certification Footer */}
          <div
            style={{
              marginTop: '24px',
              borderTop: '2px solid #e5e5e7',
              paddingTop: '18px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '15px',
              fontSize: '12.5px',
              color: '#333333'
            }}
          >
            <div>
              <strong style={{ color: '#13162f' }}>Declared by:</strong> Dr. M. S. Radhakrishnan, Controller of Examinations
              <div style={{ fontSize: '11.5px', color: '#626262' }}>BITS Pilani, Hyderabad Campus • Division of Evaluation &amp; Examinations</div>
              <div style={{ fontSize: '11px', color: '#211d70', fontWeight: '700', marginTop: '3px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                <FaCheckCircle /> CGPA: 10.00 / 10.00 • AC (Allowed to Continue)
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <img
                src={bitsOfficialStampBase64}
                alt="BITS Pilani Official Seal"
                style={{
                  width: '74px',
                  height: '74px',
                  objectFit: 'contain',
                  transform: 'rotate(-3deg)'
                }}
              />
              <div style={{ textAlign: 'center', minWidth: '160px' }}>
                <div style={{ fontFamily: "'Brush Script MT', cursive, sans-serif", fontSize: '21px', color: '#211d70', lineHeight: '1' }}>
                  M. S. Radhakrishnan
                </div>
                <div style={{ borderTop: '1px solid #333333', marginTop: '4px', paddingTop: '4px', fontWeight: '700', color: '#13162f', fontSize: '12px' }}>
                  Dr. M. S. Radhakrishnan
                </div>
                <div style={{ fontSize: '10px', color: '#626262' }}>
                  Controller of Examinations
                </div>
                <div style={{ fontSize: '9px', color: '#626262' }}>
                  BITS Pilani (WILP Division)
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : activeSubTab === 'practical_project' ? (
        /* 3B. SEMESTER PRACTICAL PROJECT GRADE SCORECARD (SEPARATE FROM 400M GRADE SHEET • 99.5/100 • GRADE A++) */
        <div
          id="bits-result-printable-area"
          style={{
            backgroundColor: '#ffffff',
            borderRadius: '6px',
            boxShadow: 'var(--shadow-sm)',
            border: '1px solid #e5e5e7',
            borderTop: '4px solid #211d70',
            padding: '28px'
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '2px solid #211d70',
              paddingBottom: '18px',
              marginBottom: '22px',
              flexWrap: 'wrap',
              gap: '15px'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#211d70', fontWeight: '700', fontSize: '17.5px' }}>
                <FaUniversity /> BIRLA INSTITUTE OF TECHNOLOGY &amp; SCIENCE, PILANI
              </div>
              <div style={{ fontSize: '13px', color: '#333333', fontWeight: '600', marginTop: '2px' }}>
                Semester Practical Project Grade Statement • {practical.courseCode}
              </div>
              <div style={{ fontSize: '12px', color: '#626262', marginTop: '2px' }}>
                Submitted: {practical.submissionDate} • Declared: {practical.declarationDate} ({practical.declarationTime})
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  backgroundColor: '#f7f7f7',
                  padding: '6px 14px',
                  borderRadius: '4px',
                  border: '1px solid #e5e5e7'
                }}
              >
                <img
                  src={bitsOfficialStampBase64}
                  alt="BITS Pilani Official Seal"
                  style={{
                    width: '52px',
                    height: '52px',
                    objectFit: 'contain',
                    transform: 'rotate(-2deg)'
                  }}
                />
                <div style={{ textAlign: 'left' }}>
                  <span style={{ fontSize: '9.5px', color: '#626262', fontWeight: '600', textTransform: 'uppercase', display: 'block' }}>
                    Controller Verification
                  </span>
                  <div style={{ fontSize: '12px', fontWeight: '700', color: '#211d70', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <FaCheckCircle style={{ color: '#211d70' }} /> Digitally Issued
                  </div>
                  <span style={{ fontSize: '9.5px', color: '#626262' }}>Ref: {practical.statementRefNo}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  setModalInitialType('practical_project');
                  setIsGradeCardModalOpen(true);
                }}
                style={{
                  backgroundColor: '#ed1c24',
                  color: '#ffffff',
                  border: 'none',
                  padding: '10px 18px',
                  borderRadius: '4px',
                  fontWeight: '700',
                  fontSize: '13px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <FaDownload /> Download Practical Project Grade (PDF)
              </button>
            </div>
          </div>

          {/* Submitted Capstone Project Header Strip */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
              gap: '14px',
              backgroundColor: '#f7f7f7',
              padding: '16px 18px',
              borderRadius: '4px',
              border: '1px solid #e5e5e7',
              marginBottom: '22px',
              fontSize: '13px'
            }}
          >
            <div style={{ gridColumn: '1 / -1', borderBottom: '1px solid #e5e5e7', paddingBottom: '10px' }}>
              <span style={{ color: '#626262', display: 'block', fontSize: '10.5px', fontWeight: '600', textTransform: 'uppercase' }}>
                Submitted Capstone Project Title ({practical.courseCode})
              </span>
              <strong style={{ color: '#211d70', fontSize: '14.5px' }}>{practical.projectTitle}</strong>
            </div>
            <div>
              <span style={{ color: '#626262', display: 'block', fontSize: '10.5px', fontWeight: '600', textTransform: 'uppercase' }}>Student &amp; ID No.</span>
              <strong style={{ color: '#13162f' }}>{practical.studentName} ({practical.rollNumber})</strong>
            </div>
            <div>
              <span style={{ color: '#626262', display: 'block', fontSize: '10.5px', fontWeight: '600', textTransform: 'uppercase' }}>Evaluation Board</span>
              <strong style={{ color: '#13162f' }}>{practical.evaluators}</strong>
            </div>
            <div>
              <span style={{ color: '#626262', display: 'block', fontSize: '10.5px', fontWeight: '600', textTransform: 'uppercase' }}>Verified Repository</span>
              <strong style={{ color: '#211d70' }}>{practical.repositoryLink}</strong>
            </div>
            <div>
              <span style={{ color: '#626262', display: 'block', fontSize: '10.5px', fontWeight: '600', textTransform: 'uppercase' }}>Statement Ref No.</span>
              <strong style={{ color: '#13162f' }}>{practical.statementRefNo}</strong>
            </div>
          </div>

          {/* 4-Category Practical Evaluation Table */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '12px' }}>
            <h3 style={{ fontSize: '16.5px', color: '#211d70', fontWeight: '700', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FaProjectDiagram /> 4-Category Practical Capstone Assessment Breakdown (Out of 100)
            </h3>
            <span style={{ backgroundColor: '#211d70', color: '#fcb900', padding: '4px 12px', borderRadius: '4px', fontSize: '12px', fontWeight: '800' }}>
              Awarded Grade: {practical.grade} • 99.5 / 100
            </span>
          </div>

          <div style={{ overflowX: 'auto', border: '1px solid #e5e5e7', borderRadius: '4px', marginBottom: '18px' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '12.5px', minWidth: '720px' }}>
              <thead>
                <tr style={{ backgroundColor: '#211d70', color: '#ffffff' }}>
                  <th style={{ padding: '11px 12px' }}>Evaluation Category</th>
                  <th style={{ padding: '11px 10px', textAlign: 'center', width: '95px' }}>Max Marks</th>
                  <th style={{ padding: '11px 10px', textAlign: 'center', width: '105px' }}>Marks Awarded</th>
                  <th style={{ padding: '11px 10px', textAlign: 'center', width: '80px' }}>%</th>
                  <th style={{ padding: '11px 10px', textAlign: 'center', width: '80px' }}>Grade</th>
                  <th style={{ padding: '11px 12px' }}>Examiner Remarks</th>
                </tr>
              </thead>
              <tbody>
                {practical.categories.map((cat, idx) => (
                  <tr key={cat.id} style={{ backgroundColor: idx % 2 === 0 ? '#ffffff' : '#f7f7f7', borderBottom: '1px solid #e5e5e7' }}>
                    <td style={{ padding: '11px 12px' }}>
                      <strong style={{ color: '#13162f', display: 'block' }}>{cat.category}</strong>
                      <span style={{ fontSize: '11px', color: '#626262' }}>{cat.description}</span>
                    </td>
                    <td style={{ padding: '11px 10px', textAlign: 'center', fontWeight: '600', color: '#333333' }}>{cat.maxMarks.toFixed(1)}</td>
                    <td style={{ padding: '11px 10px', textAlign: 'center', fontWeight: '800', color: '#211d70', fontSize: '13.5px' }}>
                      {cat.obtainedMarks.toFixed(1)}
                    </td>
                    <td style={{ padding: '11px 10px', textAlign: 'center', fontWeight: '600', color: '#13162f' }}>
                      {((cat.obtainedMarks / cat.maxMarks) * 100).toFixed(1)}%
                    </td>
                    <td style={{ padding: '11px 10px', textAlign: 'center', fontWeight: '800', color: '#211d70' }}>{cat.grade}</td>
                    <td style={{ padding: '11px 12px', fontSize: '11.5px', color: '#333333' }}>{cat.remarks}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr style={{ backgroundColor: '#f4f6fb', borderTop: '2px solid #211d70', fontWeight: '700' }}>
                  <td style={{ padding: '12px', color: '#211d70' }}>
                    CUMULATIVE PRACTICAL PROJECT TOTAL (4 EVALUATION CATEGORIES)
                  </td>
                  <td style={{ padding: '12px 10px', textAlign: 'center', color: '#13162f' }}>{practical.totalMaxMarks.toFixed(1)}</td>
                  <td style={{ padding: '12px 10px', textAlign: 'center', color: '#211d70', fontSize: '14.5px', fontWeight: '800' }}>
                    {practical.totalMarksObtained.toFixed(1)}
                  </td>
                  <td style={{ padding: '12px 10px', textAlign: 'center', color: '#13162f' }}>{practical.overallPercentage.toFixed(1)}%</td>
                  <td style={{ padding: '12px 10px', textAlign: 'center', color: '#211d70', fontSize: '14px', fontWeight: '800' }}>
                    {practical.grade}
                  </td>
                  <td style={{ padding: '12px', color: '#211d70', fontSize: '12px' }}>{practical.qualitativeStanding}</td>
                </tr>
              </tfoot>
            </table>
          </div>

          {/* 4 Summary Tiles */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))', gap: '12px', marginBottom: '18px', textAlign: 'center' }}>
            <div style={{ backgroundColor: '#f7f7f7', border: '1px solid #e5e5e7', borderTop: '3px solid #211d70', borderRadius: '4px', padding: '12px 14px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div style={{ fontSize: '10.5px', fontWeight: '700', color: '#626262', textTransform: 'uppercase' }}>Total Practical Marks</div>
              <div style={{ fontSize: '19px', fontWeight: '800', color: '#211d70', marginTop: '3px' }}>99.5 / 100</div>
              <div style={{ fontSize: '11.5px', color: '#333333', marginTop: '2px' }}>Aggregate: 99.50%</div>
            </div>

            <div style={{ backgroundColor: '#f7f7f7', border: '1px solid #e5e5e7', borderTop: '3px solid #fcb900', borderRadius: '4px', padding: '12px 14px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div style={{ fontSize: '10.5px', fontWeight: '700', color: '#626262', textTransform: 'uppercase' }}>Practical Grade</div>
              <div style={{ fontSize: '19px', fontWeight: '800', color: '#211d70', marginTop: '3px' }}>{practical.grade}</div>
              <div style={{ fontSize: '11.5px', color: '#333333', marginTop: '2px' }}>{practical.qualitativeStanding}</div>
            </div>

            <div style={{ backgroundColor: '#f7f7f7', border: '1px solid #e5e5e7', borderTop: '3px solid #211d70', borderRadius: '4px', padding: '12px 14px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div style={{ fontSize: '10.5px', fontWeight: '700', color: '#626262', textTransform: 'uppercase' }}>Assessment Rubrics</div>
              <div style={{ fontSize: '19px', fontWeight: '800', color: '#13162f', marginTop: '3px' }}>4 Categories</div>
              <div style={{ fontSize: '11.5px', color: '#333333', marginTop: '2px' }}>All Criteria Cleared</div>
            </div>

            <div style={{ backgroundColor: '#f7f7f7', border: '1px solid #e5e5e7', borderTop: '3px solid #211d70', borderRadius: '4px', padding: '12px 14px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div style={{ fontSize: '10.5px', fontWeight: '700', color: '#626262', textTransform: 'uppercase' }}>Report / Status</div>
              <div style={{ fontSize: '19px', fontWeight: '800', color: '#211d70', marginTop: '3px' }}>AC</div>
              <div style={{ fontSize: '11.5px', color: '#333333', marginTop: '2px' }}>Allowed to Continue</div>
            </div>
          </div>

          {/* Certification Footer */}
          <div
            style={{
              marginTop: '22px',
              borderTop: '2px solid #e5e5e7',
              paddingTop: '18px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '15px',
              fontSize: '12.5px',
              color: '#333333'
            }}
          >
            <div>
              <strong style={{ color: '#13162f' }}>Declared by:</strong> Dr. M. S. Radhakrishnan, Controller of Examinations
              <div style={{ fontSize: '11.5px', color: '#626262' }}>BITS Pilani, Hyderabad Campus • Division of Evaluation &amp; Examinations</div>
              <div style={{ fontSize: '11px', color: '#211d70', fontWeight: '700', marginTop: '3px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                <FaCheckCircle /> Semester Practical Grade: {practical.grade} (99.5 / 100) • AC
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <img
                src={bitsOfficialStampBase64}
                alt="BITS Pilani Official Seal"
                style={{
                  width: '74px',
                  height: '74px',
                  objectFit: 'contain',
                  transform: 'rotate(-3deg)'
                }}
              />
              <div style={{ textAlign: 'center', minWidth: '160px' }}>
                <div style={{ fontFamily: "'Brush Script MT', cursive, sans-serif", fontSize: '21px', color: '#211d70', lineHeight: '1' }}>
                  M. S. Radhakrishnan
                </div>
                <div style={{ borderTop: '1px solid #333333', marginTop: '4px', paddingTop: '4px', fontWeight: '700', color: '#13162f', fontSize: '12px' }}>
                  Dr. M. S. Radhakrishnan
                </div>
                <div style={{ fontSize: '10px', color: '#626262' }}>
                  Controller of Examinations
                </div>
                <div style={{ fontSize: '9px', color: '#626262' }}>
                  BITS Pilani (WILP Division)
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : activeSubTab === 'solved_papers' ? (
        /* 3C. ALL 4 EVALUATED QUESTION PAPERS, SUBMITTED SOLUTIONS & OFFICIAL ANSWER KEYS */
        <SolvedExamPapersSection />
      ) : (
        /* 3D. WHOLE CLASS RESULT & COHORT RANKING VIEW (ALL 45 STUDENTS — SEM 1 END-SEMESTER ONLY) */
        <div
          style={{
            backgroundColor: '#ffffff',
            borderRadius: '6px',
            boxShadow: 'var(--shadow-sm)',
            border: '1px solid #e5e5e7',
            borderTop: '4px solid #211d70',
            padding: '26px'
          }}
        >
          {/* Cohort Summary Strip */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: '12px', marginBottom: '20px' }}>
            <div style={{ backgroundColor: '#f7f7f7', border: '1px solid #e5e5e7', borderTop: '3px solid #211d70', borderRadius: '4px', padding: '12px 14px' }}>
              <span style={{ fontSize: '10.5px', color: '#626262', fontWeight: '700', textTransform: 'uppercase' }}>Class Strength</span>
              <div style={{ fontSize: '19px', fontWeight: '800', color: '#13162f', marginTop: '2px' }}>{sem1FinalCohortStats.totalStudents} Students</div>
              <span style={{ fontSize: '11px', color: '#626262' }}>Pass Rate: {sem1FinalCohortStats.passRate}</span>
            </div>
            <div style={{ backgroundColor: '#f4f6fb', border: '1px solid #d8dbe4', borderTop: '3px solid #fcb900', borderRadius: '4px', padding: '12px 14px' }}>
              <span style={{ fontSize: '10.5px', color: '#211d70', fontWeight: '700', textTransform: 'uppercase' }}>Cohort Rank #1</span>
              <div style={{ fontSize: '19px', fontWeight: '800', color: '#211d70', marginTop: '2px' }}>{sem1FinalCohortStats.highestTotal.toFixed(1)} / 400</div>
              <span style={{ fontSize: '11px', color: '#333333', fontWeight: '600' }}>Rohan Kumar Chaudhry (10.00 SGPA)</span>
            </div>
            <div style={{ backgroundColor: '#f7f7f7', border: '1px solid #e5e5e7', borderTop: '3px solid #211d70', borderRadius: '4px', padding: '12px 14px' }}>
              <span style={{ fontSize: '10.5px', color: '#626262', fontWeight: '700', textTransform: 'uppercase' }}>Class Mean</span>
              <div style={{ fontSize: '19px', fontWeight: '800', color: '#13162f', marginTop: '2px' }}>{sem1FinalCohortStats.averagePercentage}%</div>
              <span style={{ fontSize: '11px', color: '#626262' }}>First Semester Batch Average</span>
            </div>
            <div style={{ backgroundColor: '#f7f7f7', border: '1px solid #e5e5e7', borderTop: '3px solid #211d70', borderRadius: '4px', padding: '12px 14px' }}>
              <span style={{ fontSize: '10.5px', color: '#626262', fontWeight: '700', textTransform: 'uppercase' }}>Grade Split</span>
              <div style={{ fontSize: '19px', fontWeight: '800', color: '#13162f', marginTop: '2px' }}>
                {sem1FinalCohortStats.aGradeCount} A • {sem1FinalCohortStats.aMinusCount} A-
              </div>
              <span style={{ fontSize: '11px', color: '#626262' }}>{sem1FinalCohortStats.bGradeCount} Students in B / B-</span>
            </div>
          </div>

          {/* Search & Filter Controls */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '12px',
              marginBottom: '18px',
              backgroundColor: '#f7f7f7',
              padding: '12px 16px',
              borderRadius: '6px',
              border: '1px solid #e5e5e7'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: '1 1 250px' }}>
              <FaSearch style={{ color: '#626262' }} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search student name or BITS ID (e.g., 2026ML005831)..."
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  border: '1px solid #d8dbe4',
                  borderRadius: '4px',
                  fontSize: '13px',
                  fontFamily: "'Poppins', Arial, sans-serif"
                }}
              />
            </div>

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12.5px', color: '#333333', fontWeight: '600' }}>
                <FaFilter style={{ color: '#211d70' }} /> Grade:
                <select
                  value={filterGrade}
                  onChange={(e) => setFilterGrade(e.target.value)}
                  style={{ padding: '7px 10px', borderRadius: '4px', border: '1px solid #d8dbe4', fontSize: '12.5px', backgroundColor: '#ffffff' }}
                >
                  <option value="ALL">All Grades ({sem1FinalCohortStats.totalStudents})</option>
                  <option value="A">Grade A</option>
                  <option value="A-">Grade A-</option>
                  <option value="B">Grade B / B-</option>
                </select>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12.5px', color: '#333333', fontWeight: '600' }}>
                Sort:
                <select
                  value={`${sortBy}_${sortOrder}`}
                  onChange={(e) => {
                    const [field, ord] = e.target.value.split('_');
                    setSortBy(field);
                    setSortOrder(ord);
                  }}
                  style={{ padding: '7px 10px', borderRadius: '4px', border: '1px solid #d8dbe4', fontSize: '12.5px', backgroundColor: '#ffffff' }}
                >
                  <option value="rank_asc">Rank (1 → 45)</option>
                  <option value="total_asc">Total Marks (High → Low)</option>
                  <option value="name_asc">Name (A → Z)</option>
                </select>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
            <h3 style={{ margin: 0, fontSize: '16.5px', color: '#211d70', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FaUsers /> First Semester Whole Class Result &amp; Rank List (Out of 400 Marks)
            </h3>
            <span style={{ fontSize: '12px', color: '#626262' }}>
              Showing <strong>{filteredRankings.length}</strong> of {sem1FinalCohortStats.totalStudents} students
            </span>
          </div>

          <div style={{ overflowX: 'auto', border: '1px solid #e5e5e7', borderRadius: '4px' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12.5px', textAlign: 'left', minWidth: '820px' }}>
              <thead>
                <tr style={{ backgroundColor: '#211d70', color: '#ffffff' }}>
                  <th style={{ padding: '11px 10px', textAlign: 'center', width: '64px' }}>Rank</th>
                  <th style={{ padding: '11px 12px' }}>Student Name &amp; ID No.</th>
                  <th style={{ padding: '11px 8px', textAlign: 'center' }}>ZC416 (/100)</th>
                  <th style={{ padding: '11px 8px', textAlign: 'center' }}>ZC418 (/100)</th>
                  <th style={{ padding: '11px 8px', textAlign: 'center' }}>ZG565 (/100)</th>
                  <th style={{ padding: '11px 8px', textAlign: 'center' }}>ZG557 (/100)</th>
                  <th style={{ padding: '11px 10px', textAlign: 'center' }}>Total (/400)</th>
                  <th style={{ padding: '11px 8px', textAlign: 'center' }}>%</th>
                  <th style={{ padding: '11px 8px', textAlign: 'center' }}>SGPA</th>
                  <th style={{ padding: '11px 10px', textAlign: 'center' }}>Grade / %ile</th>
                </tr>
              </thead>
              <tbody>
                {filteredRankings.map((student, idx) => {
                  const isMe = student.isCurrentUser || student.roll === '2026ML005831';
                  return (
                    <tr
                      key={student.roll}
                      style={{
                        backgroundColor: isMe ? '#fffbeb' : idx % 2 === 0 ? '#ffffff' : '#f7f7f7',
                        borderBottom: '1px solid #e5e5e7',
                        borderLeft: isMe ? '4px solid #fcb900' : 'none',
                        fontWeight: isMe ? '700' : '500'
                      }}
                    >
                      <td style={{ padding: '10px', textAlign: 'center', color: '#211d70', fontWeight: '800' }}>
                        {isMe ? (
                          <span style={{ backgroundColor: '#fcb900', color: '#13162f', padding: '2px 8px', borderRadius: '4px', fontSize: '11.5px', fontWeight: '800' }}>
                            #{student.rank}
                          </span>
                        ) : (
                          `#${student.rank}`
                        )}
                      </td>
                      <td style={{ padding: '10px 12px' }}>
                        <div style={{ color: '#13162f', fontWeight: isMe ? '800' : '600' }}>
                          {student.name} {isMe && <span style={{ color: '#211d70', fontSize: '11px', marginLeft: '4px' }}>(You)</span>}
                        </div>
                        <div style={{ fontSize: '11px', color: '#626262' }}>{student.roll}</div>
                      </td>
                      <td style={{ padding: '10px 8px', textAlign: 'center', color: '#333333' }}>{student.f112.toFixed(1)}</td>
                      <td style={{ padding: '10px 8px', textAlign: 'center', color: '#333333' }}>{student.f111.toFixed(1)}</td>
                      <td style={{ padding: '10px 8px', textAlign: 'center', color: '#333333' }}>{student.f113.toFixed(1)}</td>
                      <td style={{ padding: '10px 8px', textAlign: 'center', color: '#333333' }}>{student.f114.toFixed(1)}</td>
                      <td style={{ padding: '10px', textAlign: 'center', fontWeight: '800', color: '#211d70' }}>
                        {student.total.toFixed(1)}
                      </td>
                      <td style={{ padding: '10px 8px', textAlign: 'center', color: '#13162f' }}>{student.percentage.toFixed(2)}%</td>
                      <td style={{ padding: '10px 8px', textAlign: 'center', fontWeight: '700', color: '#211d70' }}>{student.sgpa.toFixed(2)}</td>
                      <td style={{ padding: '10px', textAlign: 'center' }}>
                        <span style={{ backgroundColor: '#f4f6fb', color: '#211d70', border: '1px solid #d8dbe4', padding: '2px 7px', borderRadius: '4px', fontWeight: '700', fontSize: '11.5px' }}>
                          {student.grade}
                        </span>
                        <span style={{ fontSize: '10.5px', color: '#626262', display: 'block', marginTop: '2px' }}>
                          {student.percentile.toFixed(1)}%ile
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Official Downloadable PDF Grade Statement Modal */}
      <OfficialGradeCardModal
        isOpen={isGradeCardModalOpen}
        onClose={() => setIsGradeCardModalOpen(false)}
        nowMs={effectiveNowMs}
        initialResultType={modalInitialType}
      />
    </div>
  );
}
