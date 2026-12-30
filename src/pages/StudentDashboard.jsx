import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FaUser,
  FaBookOpen,
  FaClock,
  FaInfoCircle,
  FaTrophy,
  FaChartLine,
  FaCheckCircle,
  FaGraduationCap,
  FaUserTie,
  FaLayerGroup,
  FaReceipt,
  FaDownload,
  FaUniversity,
  FaIdCard,
  FaEnvelope
} from 'react-icons/fa';
import MstResultsSection from '../components/MstResultsSection';
import SecondSemesterSection from '../components/SecondSemesterSection';
import OfficialGradeCardModal from '../components/OfficialGradeCardModal';
import ExamFeeReceiptModal from '../components/ExamFeeReceiptModal';
import {
  semester2Meta,
  semester2CoreCourses,
  semester2ElectivesCatalog,
  semester2Mentors,
  programRoadmap,
  rohanSem1FinalScorecard,
  loadSelectedElectiveCodes,
  buildSemester2Schedule
} from '../data/semester2CurriculumData';
import {
  fetchSyncedElectives,
  pushSyncedElectives,
  getLocalSyncTimestamp,
  saveLocalElectiveState
} from '../utils/sem2Sync';
import {
  isSem1ResultPublished,
  getRemainingToResultMs,
  formatCountdownHms
} from '../utils/resultReleaseGate';

export default function StudentDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('sem2'); // Default to Second Semester Course Selection & Mentors
  const [sem2View, setSem2View] = useState('courses');
  const [resultsSubTab, setResultsSubTab] = useState('grade_statement');
  const [isGradeSheetOpen, setIsGradeSheetOpen] = useState(false);
  const [gradeModalType, setGradeModalType] = useState('sem1_final');
  const [isFeeReceiptOpen, setIsFeeReceiptOpen] = useState(false);
  const [selectedElectiveCodes, setSelectedElectiveCodes] = useState(() => loadSelectedElectiveCodes());
  const [syncStatus, setSyncStatus] = useState('synced'); // 'syncing' | 'synced' | 'offline'
  const [serverOffsetMs, setServerOffsetMs] = useState(0);
  const [nowMs, setNowMs] = useState(() => Date.now());

  const studentRoll = localStorage.getItem('studentRoll') || '2026ML005831';
  const effectiveNowMs = nowMs + serverOffsetMs;
  const resultPublished = isSem1ResultPublished(effectiveNowMs);
  const remainingToResultMs = getRemainingToResultMs(effectiveNowMs);

  // Live 1-second IST timer so result unlocks automatically at 11:00:00 AM IST
  useEffect(() => {
    const id = setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => clearInterval(id);
  }, []);

  // 1. Session Auth Validation + Cross-Device Cloud Sync (Laptop <-> Mobile)
  useEffect(() => {
    const isLoggedIn = localStorage.getItem('studentLoggedIn');
    if (!isLoggedIn) {
      navigate('/studentlogin');
      return undefined;
    }
    if (localStorage.getItem('studentName') === 'Rohan Chaudhry') {
      localStorage.setItem('studentName', 'Rohan Kumar Chaudhry');
    }

    let cancelled = false;

    const pullRemoteElectives = async () => {
      try {
        const remote = await fetchSyncedElectives(studentRoll);
        if (cancelled || !remote) return;
        if (typeof remote.serverNowMs === 'number' && Number.isFinite(remote.serverNowMs)) {
          setServerOffsetMs(remote.serverNowMs - Date.now());
        }
        const localTs = getLocalSyncTimestamp();
        if (Array.isArray(remote.electives) && remote.updatedAt > localTs) {
          saveLocalElectiveState(remote.electives, remote.updatedAt);
          setSelectedElectiveCodes(remote.electives);
        }
        setSyncStatus('synced');
      } catch {
        if (!cancelled) setSyncStatus('offline');
      }
    };

    pullRemoteElectives();

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        pullRemoteElectives();
      }
    };

    window.addEventListener('focus', pullRemoteElectives);
    document.addEventListener('visibilitychange', handleVisibility);
    const intervalId = setInterval(pullRemoteElectives, 10000);

    return () => {
      cancelled = true;
      window.removeEventListener('focus', pullRemoteElectives);
      document.removeEventListener('visibilitychange', handleVisibility);
      clearInterval(intervalId);
    };
  }, [navigate, studentRoll]);

  const handleChangeElectives = (nextCodes) => {
    setSelectedElectiveCodes(nextCodes);
    setSyncStatus('syncing');
    pushSyncedElectives(studentRoll, nextCodes)
      .then(() => setSyncStatus('synced'))
      .catch(() => setSyncStatus('offline'));
  };

  const selectedElectives = semester2ElectivesCatalog.filter((e) =>
    selectedElectiveCodes.includes(e.code)
  );
  const registeredSem2Courses = [...semester2CoreCourses, ...selectedElectives];
  const registeredSem2Units = registeredSem2Courses.reduce((sum, c) => sum + c.units, 0);
  const sem2Schedule = buildSemester2Schedule(selectedElectiveCodes);

  const studentName = localStorage.getItem('studentName') || 'Rohan Kumar Chaudhry';
  const studentEmail = localStorage.getItem('studentEmail') || 'rohan.chaudhry@wilp.bits-pilani.ac.in';
  const corporatePartner = localStorage.getItem('corporatePartner') || 'L&T (Larsen & Toubro) Executive Program';

  return (
    <div style={{ backgroundColor: '#f4f5f8', padding: '36px 0', minHeight: '80svh', fontFamily: 'var(--font-sans)' }}>
      <div className="container">
        {/* Top Welcome Banner */}
        <div
          className="dash_welcome_card"
          style={{
            backgroundColor: '#ffffff',
            borderRadius: '6px',
            boxShadow: 'var(--shadow-sm)',
            padding: '22px 28px',
            marginBottom: '22px',
            borderTop: '4px solid #211d70',
            borderLeft: '5px solid #fcb900',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '14px' }}>
            <div>
              <span style={{ fontSize: '12px', fontWeight: '700', color: '#211d70', textTransform: 'uppercase', letterSpacing: '0.6px' }}>
                {resultPublished
                  ? 'Second Semester 2026–27 • First Semester SGPA 10.00 (AC)'
                  : 'Second Semester 2026–27 • Sem 1 Result Releases Today at 11:00 AM IST'}
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', margin: '4px 0 6px' }}>
                <h1 className="dash_welcome_title" style={{ fontSize: '25px', color: '#13162f', fontWeight: '700', margin: 0 }}>
                  {studentName}
                </h1>
                <span style={{ backgroundColor: '#211d70', color: '#fcb900', padding: '4px 10px', borderRadius: '4px', fontSize: '12px', fontWeight: '700', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <FaIdCard /> ID No.: {studentRoll}
                </span>
              </div>
              <p style={{ fontSize: '14px', color: '#626262', margin: 0 }}>
                {semester2Meta.programName} ({semester2Meta.programCode}) • <strong style={{ color: '#13162f' }}>{semester2Meta.campusHub}</strong>
              </p>
            </div>
            <div style={{ backgroundColor: '#f4f6fb', border: '1px solid #d8dbe4', borderLeft: '4px solid #fcb900', color: '#211d70', padding: '10px 16px', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', fontWeight: '600' }}>
              <FaInfoCircle style={{ color: '#211d70', flexShrink: 0 }} /> Partner Scheme: {corporatePartner}
            </div>
          </div>

          {/* Student Identity & Academic Quick Details Strip */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(185px, 1fr))',
              gap: '12px',
              backgroundColor: '#f7f7f7',
              border: '1px solid #e5e5e7',
              borderRadius: '6px',
              padding: '12px 16px',
              fontSize: '12.5px'
            }}
          >
            <div>
              <span style={{ display: 'block', fontSize: '10.5px', color: '#626262', fontWeight: '700', textTransform: 'uppercase' }}>
                BITS Student ID / Roll No.
              </span>
              <strong style={{ color: '#211d70', fontSize: '13.5px' }}>{studentRoll}</strong>
            </div>
            <div>
              <span style={{ display: 'block', fontSize: '10.5px', color: '#626262', fontWeight: '700', textTransform: 'uppercase' }}>
                WILP Email ID
              </span>
              <strong style={{ color: '#13162f', fontSize: '12.5px', display: 'inline-flex', alignItems: 'center', gap: '5px', wordBreak: 'break-all' }}>
                <FaEnvelope style={{ color: '#211d70', flexShrink: 0 }} /> {studentEmail}
              </strong>
            </div>
            <div>
              <span style={{ display: 'block', fontSize: '10.5px', color: '#626262', fontWeight: '700', textTransform: 'uppercase' }}>
                Department &amp; Batch
              </span>
              <strong style={{ color: '#13162f' }}>CSIS • WILP (Batch 2026–28)</strong>
            </div>
            <div>
              <span style={{ display: 'block', fontSize: '10.5px', color: '#626262', fontWeight: '700', textTransform: 'uppercase' }}>
                Advisor &amp; Active Load
              </span>
              <strong style={{ color: '#13162f' }}>
                {semester2Meta.programCoordinator.name} • {registeredSem2Courses.length} Courses ({registeredSem2Units} Units)
              </strong>
            </div>
          </div>
        </div>

        {/* Sem 1 Official Final Result & Sem 2 Course Registration Banner */}
        <div
          className="dash_announcement_alert"
          style={{
            backgroundColor: '#ffffff',
            border: '1px solid #e5e5e7',
            borderLeft: '5px solid #211d70',
            color: '#13162f',
            padding: '20px 26px',
            borderRadius: '6px',
            boxShadow: 'var(--shadow-sm)',
            marginBottom: '24px',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '15px'
          }}
        >
          <FaGraduationCap style={{ fontSize: '26px', marginTop: '2px', color: '#211d70', flexShrink: 0 }} />
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '6px' }}>
              <h4 style={{ fontSize: '16.5px', fontWeight: '700', color: '#211d70', margin: 0 }}>
                {resultPublished
                  ? 'First Semester Grade Sheet Published (396.0 / 400 • SGPA 10.00) & Second Semester Commences 02 Jan 2027'
                  : 'First Semester Result Releases Today at 11:00 AM IST (30 Dec 2026) & Second Semester Commences 02 Jan 2027'}
              </h4>
              <span style={{ backgroundColor: '#fcb900', color: '#13162f', fontSize: '11px', fontWeight: '700', padding: '3px 10px', borderRadius: '4px', textTransform: 'uppercase' }}>
                {resultPublished
                  ? 'Fee Last Date: 01 Jan 2027 • Sem 2 Starts: 02 Jan 2027'
                  : `Result Unlocks at 11:00 AM IST (${formatCountdownHms(remainingToResultMs)}) • Fee Last Date: 01 Jan`}
              </span>
            </div>
            <p style={{ fontSize: '13.5px', lineHeight: '1.55', color: '#333333', margin: '0 0 14px' }}>
              {resultPublished ? (
                <>
                  {rohanSem1FinalScorecard.studentName} ({rohanSem1FinalScorecard.rollNumber}) cleared all 4 First Semester courses (17 Credit Units) with{' '}
                  <strong>396.0 / 400.0 (99.00% • SGPA 10.00 • CGPA 10.00)</strong> and earned <strong>Grade A++ (99.5 / 100)</strong> in the Semester Practical Project (BITS F113-PR). Customize your Second Semester demanding electives below ahead of <strong>02 January 2027</strong>.
                </>
              ) : (
                <>
                  {studentName} ({studentRoll}) — Your First Semester End-Semester Grade Statement, Semester Practical Project Grade, and Whole Class Merit Ranking will publish automatically at{' '}
                  <strong>11:00:00 AM IST on 30 December 2026</strong>. Meanwhile, review and customize your Second Semester demanding electives below ahead of <strong>02 January 2027</strong>.
                </>
              )}
            </p>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {resultPublished && (
                <>
                  <button
                    onClick={() => {
                      setGradeModalType('sem1_final');
                      setIsGradeSheetOpen(true);
                    }}
                    style={{
                      backgroundColor: '#ed1c24',
                      color: '#ffffff',
                      border: 'none',
                      padding: '8px 16px',
                      borderRadius: '4px',
                      fontWeight: '700',
                      fontSize: '12.5px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}
                  >
                    <FaDownload /> Download Sem 1 Grade Sheet (PDF)
                  </button>
                  <button
                    onClick={() => {
                      setResultsSubTab('practical_project');
                      setActiveTab('results');
                    }}
                    style={{
                      backgroundColor: '#13162f',
                      color: '#fcb900',
                      border: 'none',
                      padding: '8px 16px',
                      borderRadius: '4px',
                      fontWeight: '700',
                      fontSize: '12.5px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}
                  >
                    <FaGraduationCap /> Practical Project Grade (99.5 • A++) →
                  </button>
                </>
              )}
              <button
                onClick={() => {
                  setResultsSubTab('grade_statement');
                  setActiveTab('results');
                }}
                style={{
                  backgroundColor: '#211d70',
                  color: '#ffffff',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '4px',
                  fontWeight: '700',
                  fontSize: '12.5px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <FaGraduationCap style={{ color: '#fcb900' }} />{' '}
                {resultPublished
                  ? 'Sem 1 Grade Statement & Class Ranking →'
                  : 'Result Declaration Countdown (11:00 AM IST) →'}
              </button>
              <button
                onClick={() => {
                  setSem2View('electives');
                  setActiveTab('sem2');
                }}
                style={{
                  backgroundColor: '#fcb900',
                  color: '#13162f',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '4px',
                  fontWeight: '700',
                  fontSize: '12.5px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <FaUserTie /> Select / Change Sem 2 Subjects &amp; Mentors →
              </button>
              <button
                onClick={() => setIsFeeReceiptOpen(true)}
                style={{
                  backgroundColor: '#ffffff',
                  color: '#13162f',
                  border: '1px solid #d8dbe4',
                  padding: '8px 14px',
                  borderRadius: '4px',
                  fontWeight: '600',
                  fontSize: '12.5px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <FaReceipt style={{ color: '#ed1c24' }} /> Fee Challan / Receipt (PDF)
              </button>
            </div>
          </div>
        </div>

        {/* Primary Dashboard Navigation Tabs */}
        <div
          className="dash_tabs_container"
          style={{
            display: 'flex',
            gap: '10px',
            marginBottom: '24px',
            borderBottom: '2px solid #e5e5e7',
            paddingBottom: '12px',
            overflowX: 'auto',
            WebkitOverflowScrolling: 'touch'
          }}
        >
          {[
            {
              id: 'sem2',
              icon: <FaBookOpen />,
              label: 'Second Semester Subjects, Electives & Mentors',
              badge: `${registeredSem2Courses.length} Courses • ${registeredSem2Units} Units`
            },
            {
              id: 'results',
              icon: <FaTrophy />,
              label: 'First Semester Result, Practical Grade & Ranking',
              badge: resultPublished ? '396/400 • Practical A++' : 'Releases 11:00 AM IST'
            },
            {
              id: 'overview',
              icon: <FaChartLine />,
              label: 'Sem 2 Timetable & Profile',
              badge: 'Starts 02 Jan 2027'
            }
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '9px',
                  padding: '11px 18px',
                  borderRadius: '4px',
                  border: isActive ? '2px solid #211d70' : '1px solid #d8dbe4',
                  borderBottom: isActive ? '3px solid #fcb900' : '1px solid #d8dbe4',
                  backgroundColor: isActive ? '#211d70' : '#ffffff',
                  color: isActive ? '#ffffff' : '#333333',
                  fontWeight: '700',
                  fontSize: '13.5px',
                  cursor: 'pointer',
                  boxShadow: isActive ? '0 3px 8px rgba(33, 29, 112, 0.18)' : 'none',
                  transition: 'all 0.2s',
                  whiteSpace: 'nowrap'
                }}
              >
                <span style={{ color: isActive ? '#fcb900' : '#211d70', display: 'inline-flex' }}>{tab.icon}</span>
                {tab.label}
                {tab.badge && (
                  <span
                    style={{
                      backgroundColor: isActive ? '#fcb900' : '#f4f5f8',
                      color: isActive ? '#13162f' : '#211d70',
                      padding: '2px 8px',
                      borderRadius: '4px',
                      fontSize: '11px',
                      fontWeight: '700'
                    }}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Tab Content Display */}
        {activeTab === 'sem2' ? (
          <SecondSemesterSection
            initialView={sem2View}
            selectedElectiveCodes={selectedElectiveCodes}
            onChangeElectives={handleChangeElectives}
            syncStatus={syncStatus}
            resultPublished={resultPublished}
          />
        ) : activeTab === 'results' ? (
          <MstResultsSection initialSubTab={resultsSubTab} nowMs={effectiveNowMs} />
        ) : (
          /* Overview Tab: Dynamic Second Semester Timetable, Mentors & Profile */
          <div style={{ display: 'grid', gridTemplateColumns: '3fr 1.3fr', gap: '28px' }} className="dashboard_grid">
            {/* Left Column */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {/* Registered Sem 2 Courses Summary */}
              <div style={{ backgroundColor: '#ffffff', borderRadius: '6px', boxShadow: 'var(--shadow-sm)', padding: '26px', borderTop: '4px solid #211d70' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', borderBottom: '2px solid #e5e5e7', paddingBottom: '12px', flexWrap: 'wrap', gap: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <FaLayerGroup style={{ color: '#211d70', fontSize: '20px' }} />
                    <h3 style={{ fontSize: '19px', color: '#13162f', fontWeight: '700', margin: 0 }}>
                      Selected Second Semester Courses ({registeredSem2Units} Units)
                    </h3>
                  </div>
                  <button
                    onClick={() => {
                      setSem2View('electives');
                      setActiveTab('sem2');
                    }}
                    style={{
                      backgroundColor: '#211d70',
                      color: '#ffffff',
                      border: 'none',
                      padding: '8px 14px',
                      borderRadius: '4px',
                      fontSize: '12px',
                      fontWeight: '700',
                      cursor: 'pointer'
                    }}
                  >
                    Change / Add Electives ({semester2ElectivesCatalog.length} Pool) →
                  </button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px' }}>
                  {registeredSem2Courses.map((c) => (
                    <div key={c.code} style={{ border: '1px solid #e5e5e7', borderLeft: `4px solid ${c.isCore ? '#211d70' : '#fcb900'}`, borderRadius: '6px', padding: '14px 16px', backgroundColor: '#f7f7f7' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                        <span style={{ fontSize: '11.5px', fontWeight: '700', color: '#211d70' }}>{c.code}</span>
                        <span style={{ fontSize: '11px', fontWeight: '700', color: '#13162f' }}>{c.units} Units • {c.isCore ? 'Core' : 'Elective'}</span>
                      </div>
                      <strong style={{ fontSize: '14.5px', color: '#13162f', display: 'block', marginBottom: '4px' }}>{c.title}</strong>
                      <div style={{ fontSize: '12px', color: '#333333' }}>Mentor: <strong>{c.mentor}</strong></div>
                      <div style={{ fontSize: '11.5px', color: '#626262', marginTop: '2px' }}>{c.day} • {c.timeSlot}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sem 2 Weekly Timetable */}
              <div style={{ backgroundColor: '#ffffff', borderRadius: '6px', boxShadow: 'var(--shadow-sm)', padding: '26px', border: '1px solid #e5e5e7' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px', borderBottom: '2px solid #e5e5e7', paddingBottom: '12px' }}>
                  <FaClock style={{ color: '#211d70', fontSize: '20px' }} />
                  <h3 style={{ fontSize: '19px', color: '#13162f', fontWeight: '700', margin: 0 }}>
                    Second Semester Weekly Timetable (Commences 02 Jan 2027)
                  </h3>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {sem2Schedule.map((item, idx) => (
                    <div
                      key={`${item.code}-${idx}`}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '14px 18px',
                        backgroundColor: '#f7f7f7',
                        border: '1px solid #e5e5e7',
                        borderLeft: '4px solid #211d70',
                        borderRadius: '6px',
                        flexWrap: 'wrap',
                        gap: '12px'
                      }}
                    >
                      <div>
                        <span style={{ fontSize: '11.5px', fontWeight: '700', color: '#211d70', textTransform: 'uppercase' }}>
                          {item.day} • {item.slot}
                        </span>
                        <strong style={{ fontSize: '14.5px', color: '#13162f', display: 'block', marginTop: '2px' }}>
                          [{item.code}] {item.subject}
                        </strong>
                        <span style={{ fontSize: '12.5px', color: '#626262' }}>
                          Mentor: <strong style={{ color: '#111111' }}>{item.mentor}</strong> | {item.mode}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 4-Semester Program Progress */}
              <div style={{ backgroundColor: '#ffffff', borderRadius: '6px', boxShadow: 'var(--shadow-sm)', padding: '26px', border: '1px solid #e5e5e7' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px', borderBottom: '2px solid #e5e5e7', paddingBottom: '12px' }}>
                  <FaUniversity style={{ color: '#211d70', fontSize: '20px' }} />
                  <h3 style={{ fontSize: '19px', color: '#13162f', fontWeight: '700', margin: 0 }}>
                    M.Tech. AI &amp; ML 4-Semester Progression &amp; CSIS Faculty Mentors ({semester2Mentors.length})
                  </h3>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
                  {programRoadmap.map((r, i) => (
                    <div key={r.semester} style={{ border: i === 1 ? '2px solid #211d70' : '1px solid #e5e5e7', borderRadius: '6px', padding: '14px', backgroundColor: i === 1 ? '#f4f6fb' : '#ffffff' }}>
                      <strong style={{ fontSize: '13px', color: '#211d70', display: 'block' }}>{r.semester}</strong>
                      <div style={{ fontSize: '11px', fontWeight: '600', color: '#626262', margin: '4px 0 8px' }}>
                        {i === 0 && resultPublished && r.publishedStatus ? r.publishedStatus : r.status}
                      </div>
                      <div style={{ fontSize: '12px', fontWeight: '700', color: '#13162f' }}>{i === 1 ? registeredSem2Units : r.units} Credit Units</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Profile Widgets */}
            <div>
              <div className="dash_profile_sticky" style={{ backgroundColor: '#ffffff', borderRadius: '6px', boxShadow: 'var(--shadow-sm)', padding: '24px', border: '1px solid #e5e5e7', borderTop: '4px solid #211d70' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px', borderBottom: '1px solid #e5e5e7', paddingBottom: '12px' }}>
                  <FaUser style={{ color: '#211d70' }} />
                  <h4 style={{ fontSize: '16px', color: '#13162f', fontWeight: '700', margin: 0 }}>My Profile Details</h4>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '13.5px', color: '#333333' }}>
                  <div>
                    <span style={{ color: '#626262', display: 'block', fontSize: '11px', fontWeight: '600', textTransform: 'uppercase' }}>Student Name</span>
                    <strong>{studentName}</strong>
                  </div>

                  <div>
                    <span style={{ color: '#626262', display: 'block', fontSize: '11px', fontWeight: '600', textTransform: 'uppercase' }}>Email Address</span>
                    <strong>{studentEmail}</strong>
                  </div>

                  <div>
                    <span style={{ color: '#626262', display: 'block', fontSize: '11px', fontWeight: '600', textTransform: 'uppercase' }}>ID No.</span>
                    <strong style={{ color: '#211d70' }}>{studentRoll}</strong>
                  </div>

                  <div>
                    <span style={{ color: '#626262', display: 'block', fontSize: '11px', fontWeight: '600', textTransform: 'uppercase' }}>Current Academic Session</span>
                    <strong>Second Semester 2026–27 (Starts 02 Jan 2027)</strong>
                  </div>

                  <div>
                    <span style={{ color: '#626262', display: 'block', fontSize: '11px', fontWeight: '600', textTransform: 'uppercase' }}>Program Advisor</span>
                    <strong>{semester2Meta.programCoordinator.name}</strong>
                  </div>

                  <div>
                    <span style={{ color: '#626262', display: 'block', fontSize: '11px', fontWeight: '600', textTransform: 'uppercase' }}>Selected Sem 2 Load</span>
                    <strong>{registeredSem2Courses.length} Courses • {registeredSem2Units} Units</strong>
                  </div>

                  <div style={{ backgroundColor: '#f4f6fb', border: '1px solid #d8dbe4', borderLeft: '4px solid #fcb900', borderRadius: '4px', padding: '14px' }}>
                    <span style={{ color: '#211d70', display: 'block', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase' }}>
                      {resultPublished ? 'Sem 1 Transcript Summary' : 'Sem 1 Result Status'}
                    </span>
                    {resultPublished ? (
                      <>
                        <strong style={{ color: '#13162f', fontSize: '14.5px', display: 'block', marginTop: '2px' }}>
                          SGPA 10.00 • CGPA 10.00
                        </strong>
                        <span style={{ color: '#211d70', display: 'block', fontSize: '12px', marginTop: '4px', fontWeight: '700' }}>
                          396.0 / 400.0 (Grade A) • Practical: 99.5 / 100 (A++)
                        </span>
                        <span style={{ color: '#626262', display: 'block', fontSize: '11px', marginTop: '2px' }}>
                          Declared 30 Dec 2026 • 17.0 Units Cleared
                        </span>
                      </>
                    ) : (
                      <>
                        <strong style={{ color: '#13162f', fontSize: '14.5px', display: 'block', marginTop: '2px' }}>
                          Releases Today at 11:00 AM IST
                        </strong>
                        <span style={{ color: '#211d70', display: 'block', fontSize: '12px', marginTop: '4px', fontWeight: '700' }}>
                          Countdown: {formatCountdownHms(remainingToResultMs)}
                        </span>
                        <span style={{ color: '#626262', display: 'block', fontSize: '11px', marginTop: '2px' }}>
                          Sealed by Controller of Examinations
                        </span>
                      </>
                    )}
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '6px' }}>
                    {resultPublished ? (
                      <>
                        <button
                          onClick={() => {
                            setGradeModalType('sem1_final');
                            setIsGradeSheetOpen(true);
                          }}
                          style={{
                            width: '100%',
                            padding: '10px',
                            backgroundColor: '#ed1c24',
                            color: '#ffffff',
                            border: 'none',
                            borderRadius: '4px',
                            fontWeight: '700',
                            fontSize: '12.5px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '8px'
                          }}
                        >
                          <FaDownload /> Download Sem 1 Grade Sheet (PDF)
                        </button>
                        <button
                          onClick={() => {
                            setGradeModalType('practical_project');
                            setIsGradeSheetOpen(true);
                          }}
                          style={{
                            width: '100%',
                            padding: '10px',
                            backgroundColor: '#13162f',
                            color: '#fcb900',
                            border: 'none',
                            borderRadius: '4px',
                            fontWeight: '700',
                            fontSize: '12.5px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '8px'
                          }}
                        >
                          <FaDownload /> Download Practical Project Grade (PDF)
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => setActiveTab('results')}
                        style={{
                          width: '100%',
                          padding: '10px',
                          backgroundColor: '#211d70',
                          color: '#ffffff',
                          border: 'none',
                          borderRadius: '4px',
                          fontWeight: '700',
                          fontSize: '12.5px',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '8px'
                        }}
                      >
                        <FaClock style={{ color: '#fcb900' }} /> Result Countdown (11:00 AM IST)
                      </button>
                    )}

                    <button
                      onClick={() => {
                        setSem2View('electives');
                        setActiveTab('sem2');
                      }}
                      style={{
                        width: '100%',
                        padding: '10px',
                        backgroundColor: '#211d70',
                        color: '#ffffff',
                        border: 'none',
                        borderRadius: '4px',
                        fontWeight: '700',
                        fontSize: '12.5px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px'
                      }}
                    >
                      <FaUserTie style={{ color: '#fcb900' }} /> Select / Change Sem 2 Electives
                    </button>

                    <button
                      onClick={() => setIsFeeReceiptOpen(true)}
                      style={{
                        width: '100%',
                        padding: '10px',
                        backgroundColor: '#ffffff',
                        color: '#211d70',
                        border: '1px solid #211d70',
                        borderRadius: '4px',
                        fontWeight: '700',
                        fontSize: '12.5px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px'
                      }}
                    >
                      <FaCheckCircle style={{ color: '#211d70' }} /> Fee Receipt (PDF)
                    </button>
                  </div>
                </div>

                <div style={{ marginTop: '22px', borderTop: '1px solid #e5e5e7', paddingTop: '18px' }}>
                  <button
                    style={{ width: '100%', padding: '11px', backgroundColor: 'transparent', color: '#ed1c24', border: '1px solid #ed1c24', borderRadius: '4px', fontWeight: '600', fontSize: '13px', cursor: 'pointer', transition: 'all 0.2s' }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = '#ed1c24';
                      e.target.style.color = '#ffffff';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = 'transparent';
                      e.target.style.color = '#ed1c24';
                    }}
                    onClick={() => {
                      localStorage.removeItem('studentLoggedIn');
                      localStorage.removeItem('studentEmail');
                      localStorage.removeItem('studentName');
                      localStorage.removeItem('studentRoll');
                      localStorage.removeItem('corporatePartner');
                      window.dispatchEvent(new Event('storage'));
                      navigate('/studentlogin');
                    }}
                  >
                    Log Out Session
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Official BITS Pilani Grade Sheet PDF Modal */}
      <OfficialGradeCardModal
        isOpen={isGradeSheetOpen && resultPublished}
        onClose={() => setIsGradeSheetOpen(false)}
        nowMs={effectiveNowMs}
        initialResultType={gradeModalType}
      />

      {/* Official BITS Pilani Fee Receipt Modal */}
      <ExamFeeReceiptModal
        isOpen={isFeeReceiptOpen}
        onClose={() => setIsFeeReceiptOpen(false)}
      />
    </div>
  );
}
