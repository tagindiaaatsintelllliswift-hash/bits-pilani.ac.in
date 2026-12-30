import React, { useEffect, useState } from 'react';
import {
  FaGraduationCap,
  FaUserTie,
  FaBook,
  FaClock,
  FaCalendarAlt,
  FaCheckCircle,
  FaEnvelope,
  FaLaptopCode,
  FaChevronDown,
  FaChevronUp,
  FaUniversity,
  FaExchangeAlt,
  FaPlus,
  FaCheck,
  FaSlidersH,
  FaSyncAlt
} from 'react-icons/fa';
import {
  semester2Meta,
  semester2CoreCourses,
  semester2ElectivesCatalog,
  semester2TrackPresets,
  semester2Mentors,
  buildSemester2Schedule,
  programRoadmap
} from '../data/semester2CurriculumData';

export default function SecondSemesterSection({
  initialView = 'courses',
  selectedElectiveCodes,
  onChangeElectives,
  syncStatus = 'synced',
  resultPublished = false
}) {
  const [viewMode, setViewMode] = useState(initialView); // 'courses' | 'electives' | 'mentors' | 'timetable'

  useEffect(() => {
    if (initialView) {
      setViewMode(initialView);
    }
  }, [initialView]);
  const [expandedCourse, setExpandedCourse] = useState('AIML ZG511');
  const [expandedElectiveSyllabus, setExpandedElectiveSyllabus] = useState(null);
  const [trackFilter, setTrackFilter] = useState('ALL');
  const [selectionMessage, setSelectionMessage] = useState('');

  const selectedElectives = semester2ElectivesCatalog.filter((e) =>
    selectedElectiveCodes.includes(e.code)
  );
  const activeEnrolledCourses = [...semester2CoreCourses, ...selectedElectives];
  const totalRegisteredUnits = activeEnrolledCourses.reduce((sum, c) => sum + c.units, 0);
  const dynamicTimetable = buildSemester2Schedule(selectedElectiveCodes);

  const showNotice = (msg) => {
    setSelectionMessage(msg);
    setTimeout(() => setSelectionMessage(''), 3000);
  };

  const handleToggleElective = (course) => {
    const isAlready = selectedElectiveCodes.includes(course.code);
    if (isAlready) {
      if (selectedElectiveCodes.length <= 1) {
        showNotice('Minimum 1 elective required alongside the 2 Compulsory Core courses.');
        return;
      }
      const next = selectedElectiveCodes.filter((c) => c !== course.code);
      onChangeElectives(next);
      showNotice(`Removed ${course.code} (${course.title}). Registered load updated.`);
    } else {
      if (selectedElectiveCodes.length >= 4) {
        showNotice('Maximum 4 electives allowed in Semester 2. Deselect one course to add another.');
        return;
      }
      const next = [...selectedElectiveCodes, course.code];
      onChangeElectives(next);
      showNotice(`Added ${course.code} (${course.title}) to your Semester 2 curriculum!`);
    }
  };

  const handleApplyPreset = (preset) => {
    onChangeElectives(preset.codes);
    showNotice(`Applied track preset: ${preset.label}`);
  };

  const filteredElectives = semester2ElectivesCatalog.filter((e) => {
    if (trackFilter === 'SELECTED') return selectedElectiveCodes.includes(e.code);
    if (trackFilter === 'DEMANDING') return e.demanding;
    if (trackFilter === 'GENAI_NLP') return e.track.includes('NLP') || e.track.includes('Generative') || e.track.includes('Agentic');
    if (trackFilter === 'SYSTEMS_DL') return e.track.includes('Deep Learning') || e.track.includes('Systems') || e.track.includes('MLOps') || e.track.includes('Data');
    return true;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '22px', fontFamily: 'var(--font-sans)' }}>
      {/* Clean BITS Institutional Banner */}
      <div
        style={{
          background: 'var(--bits-navy-gradient)',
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
                  textTransform: 'uppercase'
                }}
              >
                {semester2Meta.programCode} • {semester2Meta.academicSession}
              </span>
              <span
                style={{
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.25)',
                  color: '#ffffff',
                  padding: '3px 10px',
                  borderRadius: '4px',
                  fontSize: '11px',
                  fontWeight: '600'
                }}
              >
                Commences: {semester2Meta.commencementDate}
              </span>
              <span
                style={{
                  backgroundColor: 'rgba(252,185,0,0.16)',
                  border: '1px solid rgba(252,185,0,0.45)',
                  color: '#fcb900',
                  padding: '3px 10px',
                  borderRadius: '4px',
                  fontSize: '11px',
                  fontWeight: '700',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px'
                }}
              >
                <FaSyncAlt />
                {syncStatus === 'syncing'
                  ? 'Syncing across devices...'
                  : syncStatus === 'offline'
                  ? 'Saved locally'
                  : 'Cloud Synced (Desktop & Mobile)'}
              </span>
            </div>
            <h2 style={{ margin: '4px 0 6px', fontSize: '22px', fontWeight: '700', color: '#ffffff' }}>
              Second Semester Curriculum, Course Selection &amp; Faculty Mentors
            </h2>
            <p style={{ margin: 0, fontSize: '13.5px', color: '#d8dbe4', lineHeight: '1.55', maxWidth: '820px' }}>
              {semester2Meta.programName} ({semester2Meta.division}) — Includes 2 Compulsory Core courses plus interactive selection from {semester2ElectivesCatalog.length} high-demand BITS Pilani WILP electives (LLMs for Generative AI, Agentic AI, MLOps, NLP, Computer Vision, GNNs &amp; more).
            </p>
          </div>

          <div
            style={{
              backgroundColor: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(252,185,0,0.45)',
              borderRadius: '6px',
              padding: '12px 16px',
              minWidth: '250px'
            }}
          >
            <div style={{ fontSize: '10.5px', textTransform: 'uppercase', color: '#fcb900', fontWeight: '700' }}>
              Program Advisor &amp; Lead
            </div>
            <div style={{ fontSize: '14.5px', fontWeight: '700', color: '#ffffff', marginTop: '3px' }}>
              {semester2Meta.programCoordinator.name}
            </div>
            <div style={{ fontSize: '11.5px', color: '#d8dbe4', marginTop: '2px' }}>
              {semester2Meta.programCoordinator.designation}
            </div>
          </div>
        </div>

        {/* Summary Metrics Row */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
            gap: '12px',
            marginTop: '18px',
            borderTop: '1px solid rgba(255,255,255,0.14)',
            paddingTop: '16px'
          }}
        >
          <div style={{ backgroundColor: 'rgba(255,255,255,0.07)', padding: '10px 14px', borderRadius: '4px' }}>
            <span style={{ fontSize: '10.5px', color: '#d8dbe4', fontWeight: '600', textTransform: 'uppercase' }}>Selected Course Load</span>
            <div style={{ fontSize: '16px', fontWeight: '700', color: '#ffffff', marginTop: '2px' }}>
              {activeEnrolledCourses.length} Courses • {totalRegisteredUnits} Units
            </div>
            <span style={{ fontSize: '11px', color: '#fcb900' }}>2 Core + {selectedElectives.length} Selected Electives</span>
          </div>
          <div style={{ backgroundColor: 'rgba(255,255,255,0.07)', padding: '10px 14px', borderRadius: '4px' }}>
            <span style={{ fontSize: '10.5px', color: '#d8dbe4', fontWeight: '600', textTransform: 'uppercase' }}>Electives Catalogue</span>
            <div style={{ fontSize: '16px', fontWeight: '700', color: '#fcb900', marginTop: '2px' }}>{semester2ElectivesCatalog.length} WILP Electives</div>
            <span style={{ fontSize: '11px', color: '#d8dbe4' }}>Select or Change Anytime</span>
          </div>
          <div style={{ backgroundColor: 'rgba(255,255,255,0.07)', padding: '10px 14px', borderRadius: '4px' }}>
            <span style={{ fontSize: '10.5px', color: '#d8dbe4', fontWeight: '600', textTransform: 'uppercase' }}>Faculty Mentors</span>
            <div style={{ fontSize: '16px', fontWeight: '700', color: '#ffffff', marginTop: '2px' }}>{semester2Mentors.length} CSIS Faculty</div>
            <span style={{ fontSize: '11px', color: '#d8dbe4' }}>Pilani &amp; Hyderabad Campus</span>
          </div>
          <div style={{ backgroundColor: 'rgba(255,255,255,0.07)', padding: '10px 14px', borderRadius: '4px' }}>
            <span style={{ fontSize: '10.5px', color: '#d8dbe4', fontWeight: '600', textTransform: 'uppercase' }}>Semester Timeline</span>
            <div style={{ fontSize: '16px', fontWeight: '700', color: '#ffffff', marginTop: '2px' }}>Starts 02 Jan 2027</div>
            <span style={{ fontSize: '11px', color: '#fcb900' }}>Fee Last Date: 01 Jan 2027</span>
          </div>
        </div>
      </div>

      {/* Live Save Toast */}
      {selectionMessage && (
        <div
          style={{
            backgroundColor: '#ffffff',
            border: '1px solid #d8dbe4',
            borderLeft: '4px solid #211d70',
            color: '#13162f',
            padding: '10px 16px',
            borderRadius: '4px',
            fontSize: '13px',
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <FaCheckCircle style={{ color: '#211d70' }} /> {selectionMessage}
        </div>
      )}

      {/* Sub-navigation Tabs */}
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', borderBottom: '2px solid #e5e5e7', paddingBottom: '10px' }}>
        {[
          { key: 'courses', icon: <FaBook />, label: `My Selected Sem 2 Courses (${activeEnrolledCourses.length})` },
          { key: 'electives', icon: <FaSlidersH />, label: `Select / Change Electives (${semester2ElectivesCatalog.length} Pool)` },
          { key: 'mentors', icon: <FaUserTie />, label: `Faculty Mentors (${semester2Mentors.length})` },
          { key: 'timetable', icon: <FaClock />, label: 'Weekly Timetable & Roadmap' }
        ].map((t) => {
          const active = viewMode === t.key;
          return (
            <button
              key={t.key}
              type="button"
              onClick={() => setViewMode(t.key)}
              style={{
                padding: '10px 16px',
                borderRadius: '4px',
                border: active ? '2px solid #211d70' : '1px solid #d8dbe4',
                borderBottom: active ? '3px solid #fcb900' : '1px solid #d8dbe4',
                backgroundColor: active ? '#211d70' : '#ffffff',
                color: active ? '#ffffff' : '#333333',
                fontWeight: '600',
                fontSize: '13px',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <span style={{ color: active ? '#fcb900' : '#211d70', display: 'inline-flex' }}>{t.icon}</span>
              {t.label}
            </button>
          );
        })}
      </div>

      {/* VIEW 1: REGISTERED SEMESTER 2 COURSES (2 CORE + SELECTED ELECTIVES WITH CHANGE BUTTON) */}
      {viewMode === 'courses' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div
            style={{
              backgroundColor: '#ffffff',
              border: '1px solid #e5e5e7',
              borderLeft: '4px solid #fcb900',
              borderRadius: '6px',
              padding: '14px 20px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '12px'
            }}
          >
            <div style={{ fontSize: '13px', color: '#333333' }}>
              Currently enrolled in <strong>2 Compulsory Core</strong> + <strong>{selectedElectives.length} Specialization Electives</strong> ({totalRegisteredUnits} Credit Units). Want to switch or add demanding subjects like <strong>GenAI / LLMs</strong>, <strong>Agentic AI</strong>, or <strong>MLOps</strong>?
            </div>
            <button
              type="button"
              onClick={() => setViewMode('electives')}
              style={{
                backgroundColor: '#211d70',
                color: '#ffffff',
                border: 'none',
                padding: '8px 16px',
                borderRadius: '4px',
                fontSize: '12.5px',
                fontWeight: '600',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              <FaExchangeAlt /> Select / Change Electives →
            </button>
          </div>

          {activeEnrolledCourses.map((course) => {
            const isOpen = expandedCourse === course.code;
            const isCore = Boolean(course.isCore);
            return (
              <div
                key={course.code}
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e5e5e7',
                  borderLeft: `5px solid ${isCore ? '#211d70' : '#fcb900'}`,
                  borderRadius: '6px',
                  boxShadow: 'var(--shadow-sm)',
                  overflow: 'hidden'
                }}
              >
                <div
                  onClick={() => setExpandedCourse(isOpen ? null : course.code)}
                  style={{
                    padding: '20px 24px',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    flexWrap: 'wrap',
                    gap: '14px'
                  }}
                >
                  <div style={{ flex: '1 1 480px' }}>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '6px' }}>
                      <span
                        style={{
                          backgroundColor: isCore ? '#211d70' : '#13162f',
                          color: isCore ? '#ffffff' : '#fcb900',
                          padding: '3px 10px',
                          borderRadius: '4px',
                          fontSize: '11.5px',
                          fontWeight: '700'
                        }}
                      >
                        {course.code}
                      </span>
                      <span
                        style={{
                          backgroundColor: '#f4f5f8',
                          color: '#211d70',
                          border: '1px solid #e5e5e7',
                          padding: '3px 10px',
                          borderRadius: '4px',
                          fontSize: '11px',
                          fontWeight: '600'
                        }}
                      >
                        {course.isCore ? 'Compulsory Core' : `Selected Elective • ${course.track}`}
                      </span>
                      <span style={{ fontSize: '11.5px', color: '#211d70', fontWeight: '700' }}>
                        {course.units} Units ({course.creditModel})
                      </span>
                    </div>

                    <h3 style={{ margin: '4px 0 8px', fontSize: '17.5px', fontWeight: '700', color: '#13162f' }}>
                      {course.title}
                    </h3>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', fontSize: '12.5px', color: '#626262' }}>
                      <span>
                        <FaUserTie style={{ color: '#211d70', marginRight: '5px' }} />
                        Mentor: <strong style={{ color: '#111111' }}>{course.mentor}</strong>
                      </span>
                      <span>
                        <FaClock style={{ color: '#ed1c24', marginRight: '5px' }} />
                        <strong style={{ color: '#111111' }}>{course.day} • {course.timeSlot}</strong>
                      </span>
                      <span>
                        <FaLaptopCode style={{ color: '#211d70', marginRight: '5px' }} />
                        {course.toolsStack}
                      </span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                    {!isCore && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setViewMode('electives');
                        }}
                        style={{
                          backgroundColor: '#ffffff',
                          border: '1px solid #211d70',
                          color: '#211d70',
                          padding: '8px 12px',
                          borderRadius: '4px',
                          fontSize: '12px',
                          fontWeight: '600',
                          cursor: 'pointer'
                        }}
                      >
                        Change Elective
                      </button>
                    )}
                    <button
                      type="button"
                      style={{
                        backgroundColor: '#f4f5f8',
                        border: '1px solid #e5e5e7',
                        color: '#211d70',
                        padding: '8px 14px',
                        borderRadius: '4px',
                        fontSize: '12px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}
                    >
                      {isOpen ? 'Hide Syllabus' : 'View Syllabus'} {isOpen ? <FaChevronUp /> : <FaChevronDown />}
                    </button>
                  </div>
                </div>

                {isOpen && (
                  <div style={{ borderTop: '1px solid #e5e5e7', padding: '18px 24px', backgroundColor: '#f7f7f7' }}>
                    <div style={{ fontSize: '12px', color: '#626262', marginBottom: '10px' }}>
                      <strong>Prerequisites:</strong> {course.prerequisites} • <strong>Classroom:</strong> {course.room} ({course.campus})
                    </div>
                    <div style={{ fontSize: '12px', fontWeight: '700', color: '#211d70', marginBottom: '8px', textTransform: 'uppercase' }}>
                      BITS Pilani Official 5-Module Course Syllabus
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {course.modules.map((mod, idx) => (
                        <div
                          key={idx}
                          style={{
                            backgroundColor: '#ffffff',
                            border: '1px solid #e5e5e7',
                            borderRadius: '4px',
                            padding: '10px 14px',
                            fontSize: '13px',
                            color: '#333333',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px'
                          }}
                        >
                          <FaCheckCircle style={{ color: '#211d70', flexShrink: 0 }} />
                          <span>{mod}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* VIEW 2: INTERACTIVE COURSE & DEMANDING ELECTIVE PICKER */}
      {viewMode === 'electives' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          {/* Quick Presets & Filter Strip */}
          <div style={{ backgroundColor: '#ffffff', borderRadius: '6px', padding: '20px 24px', border: '1px solid #e5e5e7', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '14px' }}>
              <div>
                <h3 style={{ margin: '0 0 4px', fontSize: '18px', fontWeight: '700', color: '#211d70' }}>
                  Select &amp; Customize Second Semester Electives ({selectedElectives.length} Selected • {totalRegisteredUnits} Units)
                </h3>
                <p style={{ margin: 0, fontSize: '13px', color: '#626262' }}>
                  Click any course card button to add or swap subjects (between 1 and 4 electives alongside Core DNN &amp; DRL). Changes save automatically to your timetable.
                </p>
              </div>
            </div>

            {/* 1-Click Track Presets */}
            <div style={{ marginBottom: '14px' }}>
              <span style={{ fontSize: '11.5px', fontWeight: '700', color: '#211d70', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>
                Quick Specialization Track Presets:
              </span>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {semester2TrackPresets.map((preset) => {
                  const isMatch =
                    preset.codes.length === selectedElectiveCodes.length &&
                    preset.codes.every((c) => selectedElectiveCodes.includes(c));
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handleApplyPreset(preset)}
                      style={{
                        padding: '7px 14px',
                        borderRadius: '4px',
                        border: isMatch ? '2px solid #211d70' : '1px solid #e5e5e7',
                        backgroundColor: isMatch ? '#fcb900' : '#f4f5f8',
                        color: isMatch ? '#13162f' : '#211d70',
                        fontSize: '12px',
                        fontWeight: '700',
                        cursor: 'pointer'
                      }}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Filter Pills */}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', borderTop: '1px solid #e5e5e7', paddingTop: '12px' }}>
              {[
                { id: 'ALL', label: `All Electives (${semester2ElectivesCatalog.length})` },
                { id: 'DEMANDING', label: 'High-Demand Industry AI (5)' },
                { id: 'SELECTED', label: `Currently Selected (${selectedElectives.length})` },
                { id: 'GENAI_NLP', label: 'GenAI, Agentic & NLP' },
                { id: 'SYSTEMS_DL', label: 'MLOps, Vision & Systems' }
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setTrackFilter(f.id)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '4px',
                    border: trackFilter === f.id ? '1.5px solid #211d70' : '1px solid #e5e5e7',
                    backgroundColor: trackFilter === f.id ? '#211d70' : '#ffffff',
                    color: trackFilter === f.id ? '#ffffff' : '#333333',
                    fontSize: '12px',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Elective Cards Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '16px' }}>
            {filteredElectives.map((el) => {
              const isSelected = selectedElectiveCodes.includes(el.code);
              const showSyl = expandedElectiveSyllabus === el.code;
              return (
                <div
                  key={el.code}
                  style={{
                    border: isSelected ? '2px solid #211d70' : '1px solid #e5e5e7',
                    borderLeft: `5px solid ${isSelected ? '#fcb900' : el.demanding ? '#ed1c24' : '#626262'}`,
                    borderRadius: '6px',
                    padding: '18px 20px',
                    backgroundColor: '#ffffff',
                    boxShadow: 'var(--shadow-sm)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '10px'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px', flexWrap: 'wrap', marginBottom: '8px' }}>
                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' }}>
                        <span style={{ backgroundColor: '#211d70', color: '#ffffff', padding: '2px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: '700' }}>
                          {el.code} • {el.units} Units
                        </span>
                        {el.demanding && (
                          <span style={{ backgroundColor: '#ed1c24', color: '#ffffff', padding: '2px 7px', borderRadius: '4px', fontSize: '10px', fontWeight: '700', textTransform: 'uppercase' }}>
                            In-Demand
                          </span>
                        )}
                      </div>
                      <span style={{ fontSize: '11px', fontWeight: '700', color: isSelected ? '#211d70' : '#626262' }}>
                        {isSelected ? '✓ Registered' : el.creditModel}
                      </span>
                    </div>

                    <h4 style={{ margin: '4px 0', fontSize: '15.5px', fontWeight: '700', color: '#13162f' }}>
                      {el.title}
                    </h4>
                    <div style={{ fontSize: '11.5px', color: '#b58b2a', fontWeight: '600', marginBottom: '6px' }}>
                      {el.track} • {el.day} ({el.timeSlot})
                    </div>
                    <p style={{ fontSize: '12.5px', color: '#626262', margin: '0 0 8px', lineHeight: '1.5' }}>
                      {el.focus}
                    </p>
                    <div style={{ fontSize: '12px', color: '#211d70', fontWeight: '600' }}>
                      Faculty Mentor: <strong style={{ color: '#13162f' }}>{el.mentor}</strong>
                    </div>

                    {showSyl && (
                      <div style={{ marginTop: '10px', padding: '10px 12px', backgroundColor: '#f7f7f7', borderRadius: '4px', border: '1px solid #e5e5e7' }}>
                        <div style={{ fontSize: '10.5px', fontWeight: '700', color: '#211d70', textTransform: 'uppercase', marginBottom: '4px' }}>
                          5-Module Official Syllabus
                        </div>
                        <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '11.5px', color: '#333333', lineHeight: '1.5', listStyleType: 'disc' }}>
                          {el.modules.map((m) => (
                            <li key={m}>{m}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div style={{ display: 'flex', gap: '8px', paddingTop: '8px', borderTop: '1px solid #e5e5e7' }}>
                    <button
                      type="button"
                      onClick={() => handleToggleElective(el)}
                      style={{
                        flex: 1,
                        padding: '8px 12px',
                        borderRadius: '4px',
                        border: isSelected ? '1px solid #211d70' : 'none',
                        backgroundColor: isSelected ? '#f4f5f8' : '#211d70',
                        color: isSelected ? '#211d70' : '#ffffff',
                        fontSize: '12px',
                        fontWeight: '700',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px'
                      }}
                    >
                      {isSelected ? <><FaCheck /> Selected (Remove)</> : <><FaPlus /> Select Course</>}
                    </button>
                    <button
                      type="button"
                      onClick={() => setExpandedElectiveSyllabus(showSyl ? null : el.code)}
                      style={{
                        padding: '8px 12px',
                        borderRadius: '4px',
                        border: '1px solid #e5e5e7',
                        backgroundColor: '#ffffff',
                        color: '#333333',
                        fontSize: '12px',
                        fontWeight: '600',
                        cursor: 'pointer'
                      }}
                    >
                      {showSyl ? 'Hide' : 'Syllabus'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* VIEW 3: CSIS & WILP FACULTY MENTORS DIRECTORY */}
      {viewMode === 'mentors' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '18px' }}>
          {semester2Mentors.map((mentor) => (
            <div
              key={mentor.id}
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid #e5e5e7',
                borderTop: '4px solid #211d70',
                borderRadius: '6px',
                padding: '20px',
                boxShadow: 'var(--shadow-sm)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '10px'
              }}
            >
              <div>
                <div style={{ marginBottom: '6px' }}>
                  <span style={{ backgroundColor: '#f4f5f8', color: '#211d70', border: '1px solid #e5e5e7', padding: '3px 9px', borderRadius: '4px', fontSize: '11px', fontWeight: '700' }}>
                    {mentor.role}
                  </span>
                </div>
                <h4 style={{ margin: '4px 0 2px', fontSize: '17px', fontWeight: '700', color: '#13162f' }}>
                  {mentor.name}
                </h4>
                <div style={{ fontSize: '12px', color: '#626262', fontWeight: '500' }}>
                  {mentor.designation}
                </div>
                <div style={{ fontSize: '11.5px', color: '#ed1c24', fontWeight: '600', marginTop: '3px' }}>
                  <FaUniversity style={{ marginRight: '4px' }} /> {mentor.campus}
                </div>

                <div style={{ marginTop: '12px', backgroundColor: '#f7f7f7', border: '1px solid #e5e5e7', borderRadius: '4px', padding: '10px 12px' }}>
                  <div style={{ fontSize: '10.5px', fontWeight: '700', color: '#211d70', textTransform: 'uppercase', marginBottom: '4px' }}>
                    Semester 2 Courses Mentored
                  </div>
                  {mentor.coursesMentored.map((c, idx) => (
                    <div key={idx} style={{ fontSize: '12px', fontWeight: '600', color: '#111111', marginTop: '2px' }}>
                      • {c}
                    </div>
                  ))}
                </div>

                <p style={{ fontSize: '12px', color: '#626262', margin: '10px 0 0', lineHeight: '1.5' }}>
                  <strong style={{ color: '#333333' }}>Specialization:</strong> {mentor.specialization}
                </p>
              </div>

              <div style={{ borderTop: '1px solid #e5e5e7', paddingTop: '10px', fontSize: '11.5px', color: '#333333', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                <div>
                  <FaClock style={{ color: '#211d70', marginRight: '5px' }} />
                  <strong>Office Hours:</strong> {mentor.officeHours}
                </div>
                <div>
                  <FaEnvelope style={{ color: '#211d70', marginRight: '5px' }} />
                  {mentor.email}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* VIEW 4: DYNAMIC TIMETABLE & 4-SEMESTER ROADMAP */}
      {viewMode === 'timetable' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
          <div style={{ backgroundColor: '#ffffff', borderRadius: '6px', padding: '26px', border: '1px solid #e5e5e7', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px', borderBottom: '2px solid #e5e5e7', paddingBottom: '10px' }}>
              <FaCalendarAlt style={{ color: '#211d70', fontSize: '20px' }} />
              <div>
                <h3 style={{ margin: 0, fontSize: '18px', fontWeight: '700', color: '#13162f' }}>
                  Second Semester Dynamic Lecture Timetable (Starts 02 Jan 2027)
                </h3>
                <span style={{ fontSize: '12.5px', color: '#626262' }}>
                  Automatically reflects your {activeEnrolledCourses.length} registered courses ({totalRegisteredUnits} Units)
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {dynamicTimetable.map((row, i) => (
                <div
                  key={`${row.code}-${i}`}
                  style={{
                    border: '1px solid #e5e5e7',
                    borderLeft: '4px solid #211d70',
                    borderRadius: '6px',
                    padding: '14px 18px',
                    backgroundColor: '#f7f7f7',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '12px'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '4px', flexWrap: 'wrap' }}>
                      <span style={{ backgroundColor: '#211d70', color: '#fcb900', padding: '2px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: '700' }}>
                        {row.day.toUpperCase()}
                      </span>
                      <span style={{ fontSize: '12px', fontWeight: '700', color: '#ed1c24' }}>{row.code}</span>
                      <span style={{ fontSize: '12px', color: '#626262', fontWeight: '600' }}>{row.slot}</span>
                    </div>
                    <strong style={{ fontSize: '15px', color: '#13162f', display: 'block' }}>{row.subject}</strong>
                    <span style={{ fontSize: '12.5px', color: '#626262' }}>
                      Mentor: <strong style={{ color: '#111111' }}>{row.mentor}</strong> • {row.mode}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ backgroundColor: '#ffffff', borderRadius: '6px', padding: '26px', border: '1px solid #e5e5e7', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px', borderBottom: '2px solid #e5e5e7', paddingBottom: '10px' }}>
              <FaGraduationCap style={{ color: '#211d70', fontSize: '20px' }} />
              <h3 style={{ margin: 0, fontSize: '18px', fontWeight: '700', color: '#13162f' }}>
                M.Tech. AI &amp; Machine Learning (AIMLCZG) — 4-Semester Curriculum Roadmap
              </h3>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
              {programRoadmap.map((sem, idx) => (
                <div
                  key={sem.semester}
                  style={{
                    border: idx === 1 ? '2px solid #211d70' : '1px solid #e5e5e7',
                    borderTop: `4px solid ${idx === 1 ? '#fcb900' : '#211d70'}`,
                    borderRadius: '6px',
                    padding: '16px',
                    backgroundColor: idx === 1 ? '#f4f6fb' : '#ffffff'
                  }}
                >
                  <div style={{ fontSize: '13.5px', fontWeight: '700', color: '#211d70' }}>{sem.semester}</div>
                  <div style={{ fontSize: '11.5px', fontWeight: '600', color: '#626262', margin: '4px 0 8px' }}>
                    {idx === 0 && resultPublished && sem.publishedStatus ? sem.publishedStatus : sem.status} • {idx === 1 ? totalRegisteredUnits : sem.units} Units
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '12px', color: '#333333', lineHeight: '1.55', listStyleType: 'disc' }}>
                    {sem.courses.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
