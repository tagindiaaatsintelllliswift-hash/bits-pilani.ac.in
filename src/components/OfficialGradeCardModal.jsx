import React, { useState, useRef, useEffect } from 'react';
import {
  FaTimes,
  FaDownload,
  FaPrint,
  FaCheckCircle,
  FaBarcode,
  FaSpinner,
  FaGraduationCap,
  FaProjectDiagram
} from 'react-icons/fa';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import {
  rohanSem1FinalScorecard,
  rohanSem1PracticalProjectGrade,
  bitsOfficialGradeScale,
  bitsOfficialStatusSymbols
} from '../data/semester2CurriculumData';
import { bitsLogoBase64 } from '../data/bitsLogoBase64';
import { bitsOfficialStampBase64 } from '../data/bitsStampBase64';
import { isSem1ResultPublished } from '../utils/resultReleaseGate';

function rasterizeImageToPng(src, targetWidth = 400, targetHeight = 400) {
  return new Promise((resolve) => {
    if (!src) {
      resolve(null);
      return;
    }
    if (src.startsWith('data:image/png')) {
      resolve(src);
      return;
    }
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const w = img.naturalWidth || img.width || targetWidth;
        const h = img.naturalHeight || img.height || targetHeight;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(null);
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/png', 1.0));
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function triggerPdfSave(pdf, fileName) {
  try {
    const blob = pdf.output('blob');
    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = fileName;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    setTimeout(() => {
      if (link.parentNode) link.parentNode.removeChild(link);
      URL.revokeObjectURL(blobUrl);
    }, 3500);
  } catch {
    pdf.save(fileName);
  }
}

async function generateNativeFallbackPdf({ isPractical, scorecard, practical, fileName }) {
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const logoPng = await rasterizeImageToPng(bitsLogoBase64, 580, 192);
  const stampPng = await rasterizeImageToPng(bitsOfficialStampBase64, 240, 240);

  // Outer Institutional Border
  pdf.setDrawColor(33, 29, 112);
  pdf.setLineWidth(0.8);
  pdf.rect(10, 10, 190, 277);

  if (logoPng) {
    pdf.addImage(logoPng, 'PNG', 16, 15, 42, 14);
  }
  pdf.setTextColor(237, 28, 36);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(8.5);
  pdf.text('BIRLA INSTITUTE OF TECHNOLOGY & SCIENCE, PILANI (RAJASTHAN)', 62, 18);

  pdf.setTextColor(33, 29, 112);
  pdf.setFontSize(12);
  pdf.text('WORK INTEGRATED LEARNING PROGRAMMES (WILP)', 62, 23.5);

  pdf.setTextColor(51, 51, 51);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(8.5);
  pdf.text('DIVISION OF EVALUATION & EXAMINATIONS • HYDERABAD CAMPUS', 62, 28);

  // Title banner
  pdf.setFillColor(33, 29, 112);
  pdf.rect(16, 34, 178, 8, 'F');
  pdf.setTextColor(252, 185, 0);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(9.5);
  pdf.text(
    isPractical
      ? 'SEMESTER PRACTICAL PROJECT GRADE STATEMENT — FIRST SEMESTER 2026-27'
      : 'END SEMESTER GRADE STATEMENT — FIRST SEMESTER 2026-27',
    105,
    39.2,
    { align: 'center' }
  );

  // Particulars box
  pdf.setFillColor(247, 247, 247);
  pdf.setDrawColor(216, 219, 228);
  pdf.rect(16, 46, 178, isPractical ? 34 : 26, 'FD');
  pdf.setTextColor(19, 22, 47);
  pdf.setFontSize(9);

  const roll = isPractical ? practical.rollNumber : scorecard.rollNumber;
  const refNo = isPractical ? practical.statementRefNo : scorecard.transcriptRefNo;
  pdf.setFont('helvetica', 'bold');
  pdf.text(`Student Name: ${scorecard.studentName}`, 20, 52);
  pdf.text(`ID No.: ${roll}`, 130, 52);
  pdf.setFont('helvetica', 'normal');
  pdf.text(`Programme: ${scorecard.program}`, 20, 58);
  pdf.text(`Ref: ${refNo}`, 130, 58);
  pdf.text(`Semester: First Semester 2026-27`, 20, 64);
  pdf.text(`Declaration: ${scorecard.declarationDate} (${scorecard.declarationTime})`, 130, 64);

  let y = isPractical ? 86 : 78;

  if (isPractical) {
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(8.5);
    pdf.text(`Project (${practical.courseCode}): ${practical.projectTitle.slice(0, 92)}`, 20, 72);
    pdf.setFont('helvetica', 'normal');
    pdf.text(`Evaluation Board: ${practical.evaluators}`, 20, 77);

    // Table header
    pdf.setFillColor(33, 29, 112);
    pdf.rect(16, y, 178, 8, 'F');
    pdf.setTextColor(255, 255, 255);
    pdf.setFont('helvetica', 'bold');
    pdf.text('Evaluation Category', 19, y + 5.5);
    pdf.text('Max', 132, y + 5.5, { align: 'center' });
    pdf.text('Awarded', 152, y + 5.5, { align: 'center' });
    pdf.text('Grade', 178, y + 5.5, { align: 'center' });
    y += 8;

    practical.categories.forEach((cat, i) => {
      pdf.setFillColor(i % 2 === 0 ? 255 : 247, i % 2 === 0 ? 255 : 247, i % 2 === 0 ? 255 : 247);
      pdf.rect(16, y, 178, 12, 'F');
      pdf.setTextColor(19, 22, 47);
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(8.5);
      pdf.text(cat.category, 19, y + 5);
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(7.5);
      pdf.text(cat.remarks, 19, y + 9.5);
      pdf.setFontSize(9);
      pdf.text(cat.maxMarks.toFixed(1), 132, y + 7, { align: 'center' });
      pdf.setFont('helvetica', 'bold');
      pdf.text(cat.obtainedMarks.toFixed(1), 152, y + 7, { align: 'center' });
      pdf.text(cat.grade, 178, y + 7, { align: 'center' });
      y += 12;
    });

    pdf.setFillColor(244, 246, 251);
    pdf.rect(16, y, 178, 9, 'FD');
    pdf.setTextColor(33, 29, 112);
    pdf.setFont('helvetica', 'bold');
    pdf.text('SEMESTER PRACTICAL PROJECT TOTAL', 19, y + 6);
    pdf.text('100.0', 132, y + 6, { align: 'center' });
    pdf.text('99.5', 152, y + 6, { align: 'center' });
    pdf.text(practical.grade, 178, y + 6, { align: 'center' });
    y += 18;
  } else {
    pdf.setFillColor(33, 29, 112);
    pdf.rect(16, y, 178, 8, 'F');
    pdf.setTextColor(255, 255, 255);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(8);
    pdf.text('Course No.', 19, y + 5.5);
    pdf.text('Course Title', 44, y + 5.5);
    pdf.text('Units', 112, y + 5.5, { align: 'center' });
    pdf.text('Exam/70', 129, y + 5.5, { align: 'center' });
    pdf.text('Prac/30', 147, y + 5.5, { align: 'center' });
    pdf.text('Total', 164, y + 5.5, { align: 'center' });
    pdf.text('Grade', 178, y + 5.5, { align: 'center' });
    pdf.text('GP', 189, y + 5.5, { align: 'center' });
    y += 8;

    scorecard.subjectScores.forEach((s, i) => {
      pdf.setFillColor(i % 2 === 0 ? 255 : 247, i % 2 === 0 ? 255 : 247, i % 2 === 0 ? 255 : 247);
      pdf.rect(16, y, 178, 9, 'F');
      pdf.setTextColor(19, 22, 47);
      pdf.setFont('helvetica', 'bold');
      pdf.text(s.code, 19, y + 6);
      pdf.setFont('helvetica', 'normal');
      pdf.text(s.name.slice(0, 38), 44, y + 6);
      pdf.text(s.units.toFixed(1), 112, y + 6, { align: 'center' });
      pdf.text(s.exam70.toFixed(1), 129, y + 6, { align: 'center' });
      pdf.text(s.practical30.toFixed(1), 147, y + 6, { align: 'center' });
      pdf.setFont('helvetica', 'bold');
      pdf.text(s.obtained.toFixed(1), 164, y + 6, { align: 'center' });
      pdf.text(s.grade, 178, y + 6, { align: 'center' });
      pdf.text(String(s.gradePoint), 189, y + 6, { align: 'center' });
      y += 9;
    });

    pdf.setFillColor(244, 246, 251);
    pdf.rect(16, y, 178, 9, 'FD');
    pdf.setTextColor(33, 29, 112);
    pdf.setFont('helvetica', 'bold');
    pdf.text('CUMULATIVE SEMESTER SUMMARY', 19, y + 6);
    pdf.text('17.0', 112, y + 6, { align: 'center' });
    pdf.text('276.5', 129, y + 6, { align: 'center' });
    pdf.text('119.5', 147, y + 6, { align: 'center' });
    pdf.text('396.0/400', 164, y + 6, { align: 'center' });
    pdf.text('A', 178, y + 6, { align: 'center' });
    pdf.text('10', 189, y + 6, { align: 'center' });
    y += 18;
  }

  // Summary strip
  pdf.setFillColor(247, 247, 247);
  pdf.rect(16, y, 178, 16, 'FD');
  pdf.setTextColor(19, 22, 47);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(9.5);
  if (isPractical) {
    pdf.text('Total Practical Marks: 99.5 / 100 (99.50%)', 20, y + 6.5);
    pdf.text(`Grade Awarded: ${practical.grade} (${practical.qualitativeStanding})`, 20, y + 12.5);
    pdf.text('Report: AC (Allowed to Continue)', 125, y + 9.5);
  } else {
    pdf.text('Total Marks: 396.0 / 400 (99.00%)', 20, y + 6.5);
    pdf.text(`Accumulated Units: ${scorecard.accumulatedUnits} • Units in CGPA: ${scorecard.unitsForCgpa}`, 20, y + 12.5);
    pdf.text(`SGPA: ${scorecard.sgpa} • CGPA: ${scorecard.cgpa} • Report: AC`, 118, y + 9.5);
  }
  y += 26;

  if (stampPng) {
    pdf.addImage(stampPng, 'PNG', 95, y, 22, 22);
  }
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(9);
  pdf.text('Controller of Examinations', 150, y + 15);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(8);
  pdf.text('Dr. M. S. Radhakrishnan • BITS Pilani (WILP)', 138, y + 20);

  triggerPdfSave(pdf, fileName);
}

export default function OfficialGradeCardModal({
  isOpen,
  onClose,
  nowMs,
  initialResultType = 'sem1_final'
}) {
  const [docType, setDocType] = useState(
    initialResultType === 'practical_project' ? 'practical_project' : 'sem1_final'
  );
  const [isGenerating, setIsGenerating] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const gradeCardRef = useRef(null);
  const scrollBodyRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setDocType(initialResultType === 'practical_project' ? 'practical_project' : 'sem1_final');
    }
  }, [initialResultType, isOpen]);

  if (!isOpen || !isSem1ResultPublished(nowMs ?? Date.now())) return null;

  const isPractical = docType === 'practical_project';
  const scorecard = rohanSem1FinalScorecard;
  const practical = rohanSem1PracticalProjectGrade;
  const activeRoll = isPractical ? practical.rollNumber : scorecard.rollNumber;
  const activeRef = isPractical ? practical.statementRefNo : scorecard.transcriptRefNo;
  const documentTitle = isPractical
    ? 'SEMESTER PRACTICAL PROJECT GRADE STATEMENT — FIRST SEMESTER 2026–27'
    : 'END SEMESTER GRADE STATEMENT — FIRST SEMESTER 2026–27';

  const fileName = isPractical
    ? `BITS_Pilani_WILP_Practical_Project_Grade_${activeRoll}.pdf`
    : `BITS_Pilani_WILP_End_Semester_Grade_Statement_${activeRoll}.pdf`;

  const doCaptureAndDownload = async () => {
    const element = gradeCardRef.current;
    if (!element) {
      throw new Error('Grade sheet element not found in DOM');
    }

    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }

    const [logoPng, stampPng] = await Promise.all([
      rasterizeImageToPng(bitsLogoBase64, 580, 192),
      rasterizeImageToPng(bitsOfficialStampBase64, 240, 240)
    ]);

    await new Promise((resolve) => setTimeout(resolve, 120));

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      logging: false,
      backgroundColor: '#ffffff',
      windowWidth: 1200,
      windowHeight: 1600,
      scrollX: 0,
      scrollY: 0,
      onclone: (clonedDoc) => {
        const backdrop = clonedDoc.querySelector('.bits-print-modal-backdrop');
        if (backdrop) {
          backdrop.style.position = 'static';
          backdrop.style.height = 'auto';
          backdrop.style.overflow = 'visible';
          backdrop.style.padding = '0';
          backdrop.style.background = '#ffffff';
        }
        const shell = clonedDoc.querySelector('.bits-print-modal-shell');
        if (shell) {
          shell.style.maxHeight = 'none';
          shell.style.overflow = 'visible';
          shell.style.boxShadow = 'none';
        }
        const scrollBody = clonedDoc.querySelector('.bits-print-scroll-body');
        if (scrollBody) {
          scrollBody.style.overflow = 'visible';
          scrollBody.style.maxHeight = 'none';
          scrollBody.style.padding = '0';
        }
        const clonedElement = clonedDoc.getElementById('bits-official-grade-sheet');
        if (clonedElement) {
          clonedElement.style.width = '800px';
          clonedElement.style.minWidth = '800px';
          clonedElement.style.maxWidth = '800px';
          clonedElement.style.padding = '24px 28px';
          clonedElement.style.margin = '0 auto';
          clonedElement.style.boxSizing = 'border-box';
          clonedElement.style.boxShadow = 'none';
          const logoImg = clonedElement.querySelector('img[alt="BITS Pilani Logo"]');
          if (logoImg && logoPng) logoImg.setAttribute('src', logoPng);
          const sealImg = clonedElement.querySelector('img[alt="BITS Pilani Official Seal"]');
          if (sealImg && stampPng) sealImg.setAttribute('src', stampPng);
        }
      }
    });

    if (!canvas || canvas.width < 100 || canvas.height < 100) {
      throw new Error('Rendered canvas empty');
    }

    const imgData = canvas.toDataURL('image/png', 1.0);
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const margin = 6;
    const printableWidth = pageWidth - margin * 2;
    const printableHeight = (canvas.height * printableWidth) / canvas.width;

    if (printableHeight <= pageHeight - margin * 2) {
      const yOffset = margin + Math.max(0, (pageHeight - margin * 2 - printableHeight) / 2);
      pdf.addImage(imgData, 'PNG', margin, yOffset, printableWidth, printableHeight);
    } else if (printableHeight <= pageHeight * 1.15) {
      const scaledHeight = pageHeight - margin * 2;
      const scaledWidth = (canvas.width * scaledHeight) / canvas.height;
      const xOffset = margin + (printableWidth - scaledWidth) / 2;
      pdf.addImage(imgData, 'PNG', xOffset, margin, scaledWidth, scaledHeight);
    } else {
      let heightLeft = printableHeight;
      let position = margin;
      pdf.addImage(imgData, 'PNG', margin, position, printableWidth, printableHeight);
      heightLeft -= pageHeight - margin * 2;

      while (heightLeft > 0) {
        position = heightLeft - printableHeight + margin;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', margin, position, printableWidth, printableHeight);
        heightLeft -= pageHeight - margin * 2;
      }
    }

    triggerPdfSave(pdf, fileName);
  };

  const handleDownloadPdf = async () => {
    setIsGenerating(true);
    try {
      await doCaptureAndDownload();
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 3500);
    } catch (error) {
      console.warn('Primary canvas PDF capture failed, generating direct vector PDF:', error);
      try {
        await generateNativeFallbackPdf({ isPractical, scorecard, practical, fileName });
        setDownloadSuccess(true);
        setTimeout(() => setDownloadSuccess(false), 3500);
      } catch (fallbackErr) {
        console.error('Fallback PDF generation failed:', fallbackErr);
        window.print();
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePrint = () => {
    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }
    setTimeout(() => {
      window.print();
    }, 50);
  };

  return (
    <div
      className="bits-print-modal-backdrop"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(19, 22, 47, 0.82)',
        backdropFilter: 'blur(5px)',
        zIndex: 9999,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '12px',
        overflowY: 'auto',
        fontFamily: "'Poppins', Arial, sans-serif"
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="bits-print-modal-shell"
        style={{
          backgroundColor: '#ffffff',
          borderRadius: '8px',
          width: '100%',
          maxWidth: '880px',
          maxHeight: '94vh',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.4)',
          overflow: 'hidden'
        }}
      >
        {/* Modal Top Control Bar */}
        <div
          className="no-print"
          style={{
            backgroundColor: '#13162f',
            color: '#ffffff',
            padding: '14px 22px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '3px solid #fcb900',
            flexWrap: 'wrap',
            gap: '12px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {isPractical ? (
              <FaProjectDiagram style={{ color: '#fcb900', fontSize: '20px' }} />
            ) : (
              <FaGraduationCap style={{ color: '#fcb900', fontSize: '20px' }} />
            )}
            <div>
              <h3 style={{ margin: 0, fontSize: '15px', fontWeight: '700', letterSpacing: '0.2px' }}>
                {isPractical
                  ? 'BITS Pilani WILP — Semester Practical Project Grade'
                  : 'BITS Pilani WILP — End Semester Grade Statement'}
              </h3>
              <span style={{ fontSize: '11.5px', color: '#d8dbe4' }}>
                Division of Evaluation &amp; Examinations • First Semester 2026–27
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            {/* Switch between Semester Grade Statement & Practical Project Grade */}
            <div
              style={{
                display: 'flex',
                backgroundColor: '#1f2347',
                borderRadius: '6px',
                padding: '3px',
                border: '1px solid rgba(255,255,255,0.2)',
                gap: '3px',
                flexWrap: 'wrap'
              }}
            >
              <button
                type="button"
                onClick={() => setDocType('sem1_final')}
                style={{
                  padding: '5px 11px',
                  borderRadius: '4px',
                  border: 'none',
                  backgroundColor: !isPractical ? '#fcb900' : 'transparent',
                  color: !isPractical ? '#13162f' : '#ffffff',
                  fontSize: '11.5px',
                  fontWeight: '700',
                  cursor: 'pointer'
                }}
              >
                Sem 1 Grade Sheet (396/400)
              </button>
              <button
                type="button"
                onClick={() => setDocType('practical_project')}
                style={{
                  padding: '5px 11px',
                  borderRadius: '4px',
                  border: 'none',
                  backgroundColor: isPractical ? '#fcb900' : 'transparent',
                  color: isPractical ? '#13162f' : '#ffffff',
                  fontSize: '11.5px',
                  fontWeight: '700',
                  cursor: 'pointer'
                }}
              >
                Practical Project Grade (99.5 • A++)
              </button>
            </div>

            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={isGenerating}
              style={{
                backgroundColor: downloadSuccess ? '#211d70' : '#ed1c24',
                color: '#ffffff',
                border: 'none',
                padding: '7px 16px',
                borderRadius: '4px',
                fontSize: '12.5px',
                fontWeight: '700',
                cursor: isGenerating ? 'wait' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              {isGenerating ? <FaSpinner className="fa-spin" /> : downloadSuccess ? <FaCheckCircle /> : <FaDownload />}
              {isGenerating
                ? 'Generating PDF...'
                : downloadSuccess
                ? 'Downloaded!'
                : isPractical
                ? 'Download Practical Grade (PDF)'
                : 'Download Grade Statement (PDF)'}
            </button>

            <button
              type="button"
              onClick={handlePrint}
              style={{
                backgroundColor: '#ffffff',
                color: '#13162f',
                border: 'none',
                padding: '7px 12px',
                borderRadius: '4px',
                fontSize: '12px',
                fontWeight: '700',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '5px'
              }}
            >
              <FaPrint /> Print
            </button>

            <button
              type="button"
              onClick={onClose}
              style={{
                backgroundColor: 'transparent',
                border: 'none',
                color: '#d8dbe4',
                fontSize: '18px',
                cursor: 'pointer',
                padding: '4px 8px',
                display: 'flex',
                alignItems: 'center'
              }}
              title="Close modal"
            >
              <FaTimes />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div ref={scrollBodyRef} className="bits-print-scroll-body" style={{ overflowY: 'auto', padding: '24px', backgroundColor: '#f4f5f8' }}>
          <div
            id="bits-official-grade-sheet"
            ref={gradeCardRef}
            style={{
              backgroundColor: '#ffffff',
              maxWidth: '780px',
              margin: '0 auto',
              padding: '30px 34px',
              boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
              border: '2px solid #211d70',
              borderRadius: '4px',
              position: 'relative',
              color: '#111111',
              fontFamily: "'Poppins', Arial, sans-serif"
            }}
          >
            {/* Subtle BITS Watermark */}
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%) rotate(-30deg)',
                fontSize: '86px',
                fontWeight: '800',
                color: 'rgba(33, 29, 112, 0.035)',
                pointerEvents: 'none',
                userSelect: 'none',
                whiteSpace: 'nowrap',
                letterSpacing: '8px',
                zIndex: 0
              }}
            >
              BITS PILANI
            </div>

            {/* Top Security Reference Strip */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom: '1px solid #e5e5e7',
                paddingBottom: '8px',
                marginBottom: '18px',
                fontSize: '10.5px',
                color: '#626262',
                flexWrap: 'wrap',
                gap: '8px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <FaBarcode style={{ fontSize: '14px' }} />
                <span style={{ fontFamily: 'monospace', letterSpacing: '1px' }}>
                  *BITS-HYD-{isPractical ? 'PRJ' : 'GR'}-{activeRoll}*
                </span>
              </div>
              <div>
                <strong>Statement Ref:</strong> {activeRef}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#211d70', fontWeight: '700' }}>
                <FaCheckCircle /> {isPractical ? 'SEMESTER PRACTICAL GRADE' : 'ELECTRONIC GRADE SHEET'}
              </div>
            </div>

            {/* Official University Header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '18px',
                borderBottom: '3px double #211d70',
                paddingBottom: '18px',
                marginBottom: '20px'
              }}
            >
              <img
                src={bitsLogoBase64}
                alt="BITS Pilani Logo"
                style={{
                  width: '82px',
                  height: '82px',
                  objectFit: 'contain'
                }}
              />

              <div style={{ flex: 1, textAlign: 'center' }}>
                <div style={{ fontSize: '10.5px', fontWeight: '700', letterSpacing: '1px', color: '#ed1c24', textTransform: 'uppercase' }}>
                  ज्ञानं परमं बलम् • BIRLA INSTITUTE OF TECHNOLOGY &amp; SCIENCE, PILANI (RAJASTHAN)
                </div>
                <h1 style={{ fontSize: '18.5px', fontWeight: '800', color: '#211d70', margin: '4px 0 2px', letterSpacing: '0.2px' }}>
                  WORK INTEGRATED LEARNING PROGRAMMES (WILP)
                </h1>
                <div style={{ fontSize: '11.5px', fontWeight: '600', color: '#333333' }}>
                  DIVISION OF EVALUATION &amp; EXAMINATIONS • HYDERABAD CAMPUS
                </div>
                <div
                  style={{
                    display: 'inline-block',
                    backgroundColor: '#211d70',
                    color: '#fcb900',
                    padding: '4px 14px',
                    borderRadius: '3px',
                    fontSize: '10.5px',
                    fontWeight: '700',
                    letterSpacing: '0.6px',
                    marginTop: '7px',
                    textTransform: 'uppercase'
                  }}
                >
                  {documentTitle}
                </div>
              </div>
            </div>

            {/* Candidate Particulars */}
            <div
              style={{
                backgroundColor: '#f7f7f7',
                border: '1px solid #d8dbe4',
                borderRadius: '4px',
                padding: '14px 18px',
                marginBottom: '20px',
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '10px 24px',
                fontSize: '12px'
              }}
            >
              <div>
                <span style={{ fontSize: '10px', color: '#626262', textTransform: 'uppercase', fontWeight: '700', display: 'block' }}>
                  Student Name
                </span>
                <strong style={{ fontSize: '13.5px', color: '#13162f' }}>{scorecard.studentName}</strong>
              </div>

              <div>
                <span style={{ fontSize: '10px', color: '#626262', textTransform: 'uppercase', fontWeight: '700', display: 'block' }}>
                  ID No.
                </span>
                <strong style={{ fontSize: '13.5px', color: '#211d70' }}>{activeRoll}</strong>
              </div>

              <div>
                <span style={{ fontSize: '10px', color: '#626262', textTransform: 'uppercase', fontWeight: '700', display: 'block' }}>
                  Programme
                </span>
                <strong style={{ color: '#13162f' }}>{scorecard.program}</strong>
              </div>

              <div>
                <span style={{ fontSize: '10px', color: '#626262', textTransform: 'uppercase', fontWeight: '700', display: 'block' }}>
                  Semester / Session
                </span>
                <strong style={{ color: '#13162f' }}>First Semester 2026–27</strong>
              </div>

              {isPractical ? (
                <>
                  <div style={{ gridColumn: '1 / -1', borderTop: '1px solid #e5e5e7', paddingTop: '8px' }}>
                    <span style={{ fontSize: '10px', color: '#626262', textTransform: 'uppercase', fontWeight: '700', display: 'block' }}>
                      Practical Course &amp; Submitted Capstone Title ({practical.courseCode})
                    </span>
                    <strong style={{ color: '#211d70', fontSize: '12px', display: 'block', marginTop: '2px' }}>
                      {practical.projectTitle}
                    </strong>
                  </div>
                  <div>
                    <span style={{ fontSize: '10px', color: '#626262', textTransform: 'uppercase', fontWeight: '700', display: 'block' }}>
                      Practical Exam &amp; Viva Date
                    </span>
                    <strong style={{ color: '#13162f' }}>{practical.submissionDate}</strong>
                  </div>
                  <div>
                    <span style={{ fontSize: '10px', color: '#626262', textTransform: 'uppercase', fontWeight: '700', display: 'block' }}>
                      Evaluation Board
                    </span>
                    <strong style={{ color: '#13162f' }}>{practical.evaluators}</strong>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <span style={{ fontSize: '10px', color: '#626262', textTransform: 'uppercase', fontWeight: '700', display: 'block' }}>
                      Department
                    </span>
                    <strong style={{ color: '#13162f' }}>Dept. of Computer Science &amp; Information Systems (CSIS)</strong>
                  </div>

                  <div>
                    <span style={{ fontSize: '10px', color: '#626262', textTransform: 'uppercase', fontWeight: '700', display: 'block' }}>
                      Campus Center
                    </span>
                    <strong style={{ color: '#13162f' }}>BITS Pilani, Hyderabad Campus</strong>
                  </div>
                </>
              )}
            </div>

            {isPractical ? (
              /* PRACTICAL PROJECT GRADE TABLE (4 CATEGORIES -> 99.5 / 100 -> A++) */
              <div style={{ marginBottom: '20px' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '11.5px', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#211d70', color: '#ffffff' }}>
                      <th style={{ padding: '9px 10px' }}>Evaluation Category (4 Assessment Criteria)</th>
                      <th style={{ padding: '9px 8px', width: '78px', textAlign: 'center' }}>Max Marks</th>
                      <th style={{ padding: '9px 8px', width: '88px', textAlign: 'center' }}>Awarded</th>
                      <th style={{ padding: '9px 8px', width: '65px', textAlign: 'center' }}>%</th>
                      <th style={{ padding: '9px 8px', width: '68px', textAlign: 'center' }}>Grade</th>
                    </tr>
                  </thead>
                  <tbody>
                    {practical.categories.map((cat, idx) => (
                      <tr
                        key={cat.id}
                        style={{
                          backgroundColor: idx % 2 === 0 ? '#ffffff' : '#f7f7f7',
                          borderBottom: '1px solid #e5e5e7'
                        }}
                      >
                        <td style={{ padding: '9px 10px' }}>
                          <strong style={{ color: '#13162f', display: 'block' }}>{cat.category}</strong>
                          <div style={{ fontSize: '10px', color: '#626262', marginTop: '2px' }}>{cat.description}</div>
                        </td>
                        <td style={{ padding: '9px 8px', textAlign: 'center', color: '#333333', fontWeight: '600' }}>
                          {cat.maxMarks.toFixed(1)}
                        </td>
                        <td style={{ padding: '9px 8px', textAlign: 'center', color: '#211d70', fontWeight: '800', fontSize: '12.5px' }}>
                          {cat.obtainedMarks.toFixed(1)}
                        </td>
                        <td style={{ padding: '9px 8px', textAlign: 'center', color: '#13162f', fontWeight: '600' }}>
                          {((cat.obtainedMarks / cat.maxMarks) * 100).toFixed(1)}%
                        </td>
                        <td style={{ padding: '9px 8px', textAlign: 'center', color: '#211d70', fontWeight: '800' }}>
                          {cat.grade}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr style={{ backgroundColor: '#f4f6fb', fontWeight: '700', borderTop: '2px solid #211d70' }}>
                      <td style={{ padding: '10px 12px', color: '#211d70', fontSize: '12px' }}>
                        SEMESTER PRACTICAL PROJECT TOTAL (4 CATEGORIES)
                      </td>
                      <td style={{ padding: '10px 8px', textAlign: 'center', color: '#13162f' }}>
                        {practical.totalMaxMarks.toFixed(1)}
                      </td>
                      <td style={{ padding: '10px 8px', textAlign: 'center', color: '#211d70', fontSize: '13.5px', fontWeight: '800' }}>
                        {practical.totalMarksObtained.toFixed(1)}
                      </td>
                      <td style={{ padding: '10px 8px', textAlign: 'center', color: '#13162f' }}>
                        {practical.overallPercentage.toFixed(1)}%
                      </td>
                      <td style={{ padding: '10px 8px', textAlign: 'center', color: '#211d70', fontSize: '13.5px', fontWeight: '800' }}>
                        {practical.grade}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            ) : (
              /* OFFICIAL END-SEMESTER COURSE GRADE TABLE */
              <div style={{ marginBottom: '20px' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '11.5px', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#211d70', color: '#ffffff' }}>
                      <th style={{ padding: '9px 10px', width: '95px', textAlign: 'center' }}>Course No.</th>
                      <th style={{ padding: '9px 10px' }}>Course Title</th>
                      <th style={{ padding: '9px 8px', width: '48px', textAlign: 'center' }}>Units</th>
                      <th style={{ padding: '9px 8px', width: '78px', textAlign: 'center' }}>Exam /70</th>
                      <th style={{ padding: '9px 8px', width: '82px', textAlign: 'center' }}>Practical /30</th>
                      <th style={{ padding: '9px 8px', width: '72px', textAlign: 'center' }}>Total /100</th>
                      <th style={{ padding: '9px 8px', width: '50px', textAlign: 'center' }}>Grade</th>
                      <th style={{ padding: '9px 8px', width: '42px', textAlign: 'center' }}>GP</th>
                      <th style={{ padding: '9px 8px', width: '58px', textAlign: 'center' }}>U × GP</th>
                    </tr>
                  </thead>
                  <tbody>
                    {scorecard.subjectScores.map((subj, idx) => (
                      <tr
                        key={subj.code}
                        style={{
                          backgroundColor: idx % 2 === 0 ? '#ffffff' : '#f7f7f7',
                          borderBottom: '1px solid #e5e5e7'
                        }}
                      >
                        <td style={{ padding: '9px 10px', textAlign: 'center', fontWeight: '700', color: '#211d70', fontSize: '11px' }}>
                          {subj.code}
                        </td>
                        <td style={{ padding: '9px 10px' }}>
                          <strong style={{ color: '#13162f' }}>{subj.name}</strong>
                        </td>
                        <td style={{ padding: '9px 8px', textAlign: 'center', color: '#333333', fontWeight: '600' }}>
                          {subj.units.toFixed(1)}
                        </td>
                        <td style={{ padding: '9px 8px', textAlign: 'center', fontWeight: '600', color: '#13162f' }}>
                          {subj.exam70.toFixed(1)} / 70
                        </td>
                        <td style={{ padding: '9px 8px', textAlign: 'center', fontWeight: '600', color: '#13162f' }}>
                          {subj.practical30.toFixed(1)} / 30
                        </td>
                        <td style={{ padding: '9px 8px', textAlign: 'center', fontWeight: '800', color: '#211d70' }}>
                          {subj.obtained.toFixed(1)}
                        </td>
                        <td style={{ padding: '9px 8px', textAlign: 'center', fontWeight: '700', color: '#13162f' }}>
                          {subj.grade}
                        </td>
                        <td style={{ padding: '9px 8px', textAlign: 'center', fontWeight: '700', color: '#111111' }}>
                          {subj.gradePoint}
                        </td>
                        <td style={{ padding: '9px 8px', textAlign: 'center', fontWeight: '700', color: '#211d70' }}>
                          {subj.weightedPoints}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr style={{ backgroundColor: '#f4f6fb', fontWeight: '700', borderTop: '2px solid #211d70' }}>
                      <td colSpan={2} style={{ padding: '10px 12px', color: '#211d70', fontSize: '12px' }}>
                        CUMULATIVE SEMESTER SUMMARY
                      </td>
                      <td style={{ padding: '10px 8px', textAlign: 'center', color: '#211d70' }}>
                        {scorecard.accumulatedUnits.toFixed(1)}
                      </td>
                      <td style={{ padding: '10px 8px', textAlign: 'center', color: '#13162f' }}>
                        {scorecard.totalExam70Obtained.toFixed(1)} / 280
                      </td>
                      <td style={{ padding: '10px 8px', textAlign: 'center', color: '#13162f' }}>
                        {scorecard.totalPractical30Obtained.toFixed(1)} / 120
                      </td>
                      <td style={{ padding: '10px 8px', textAlign: 'center', color: '#211d70', fontSize: '13.5px' }}>
                        {scorecard.totalMarksObtained.toFixed(1)} / {scorecard.totalMaxMarks}
                      </td>
                      <td style={{ padding: '10px 8px', textAlign: 'center', color: '#13162f' }}>
                        A
                      </td>
                      <td style={{ padding: '10px 8px', textAlign: 'center', color: '#211d70' }}>10</td>
                      <td style={{ padding: '10px 8px', textAlign: 'center', color: '#211d70' }}>
                        {scorecard.totalGradePointsWeighted}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            )}

            {/* Authentic Summary Grid */}
            {isPractical ? (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, 1fr)',
                  gap: '10px',
                  marginBottom: '16px',
                  textAlign: 'center'
                }}
              >
                <div style={{ backgroundColor: '#f7f7f7', border: '1px solid #e5e5e7', borderTop: '3px solid #211d70', borderRadius: '4px', padding: '10px 8px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <span style={{ fontSize: '9.5px', color: '#626262', textTransform: 'uppercase', fontWeight: '700', display: 'block' }}>
                    Practical Score
                  </span>
                  <strong style={{ fontSize: '15.5px', color: '#211d70', marginTop: '2px' }}>
                    99.5 / 100
                  </strong>
                  <span style={{ fontSize: '10px', color: '#626262', display: 'block', marginTop: '2px' }}>
                    99.50% Aggregate
                  </span>
                </div>

                <div style={{ backgroundColor: '#f7f7f7', border: '1px solid #e5e5e7', borderTop: '3px solid #fcb900', borderRadius: '4px', padding: '10px 8px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <span style={{ fontSize: '9.5px', color: '#626262', textTransform: 'uppercase', fontWeight: '700', display: 'block' }}>
                    Practical Grade
                  </span>
                  <strong style={{ fontSize: '16.5px', color: '#211d70', marginTop: '2px' }}>
                    {practical.grade}
                  </strong>
                  <span style={{ fontSize: '10px', color: '#626262', display: 'block', marginTop: '2px' }}>
                    {practical.qualitativeStanding}
                  </span>
                </div>

                <div style={{ backgroundColor: '#f7f7f7', border: '1px solid #e5e5e7', borderTop: '3px solid #211d70', borderRadius: '4px', padding: '10px 8px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <span style={{ fontSize: '9.5px', color: '#626262', textTransform: 'uppercase', fontWeight: '700', display: 'block' }}>
                    Categories Evaluated
                  </span>
                  <strong style={{ fontSize: '15.5px', color: '#13162f', marginTop: '2px' }}>
                    4 / 4 Cleared
                  </strong>
                  <span style={{ fontSize: '10px', color: '#626262', display: 'block', marginTop: '2px' }}>
                    GP: 10 • Capstone Component
                  </span>
                </div>

                <div style={{ backgroundColor: '#f7f7f7', border: '1px solid #e5e5e7', borderTop: '3px solid #211d70', borderRadius: '4px', padding: '10px 8px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <span style={{ fontSize: '9.5px', color: '#626262', textTransform: 'uppercase', fontWeight: '700', display: 'block' }}>
                    Report / Status
                  </span>
                  <strong style={{ fontSize: '15.5px', color: '#211d70', marginTop: '2px' }}>
                    AC
                  </strong>
                  <span style={{ fontSize: '10px', color: '#626262', display: 'block', marginTop: '2px' }}>
                    Allowed to Continue
                  </span>
                </div>
              </div>
            ) : (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, 1fr)',
                  gap: '10px',
                  marginBottom: '16px',
                  textAlign: 'center'
                }}
              >
                <div style={{ backgroundColor: '#f7f7f7', border: '1px solid #e5e5e7', borderTop: '3px solid #211d70', borderRadius: '4px', padding: '10px 8px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <span style={{ fontSize: '9.5px', color: '#626262', textTransform: 'uppercase', fontWeight: '700', display: 'block' }}>
                    Total Marks
                  </span>
                  <strong style={{ fontSize: '15.5px', color: '#211d70', marginTop: '2px' }}>
                    {scorecard.totalMarksObtained.toFixed(1)} / {scorecard.totalMaxMarks}
                  </strong>
                  <span style={{ fontSize: '10px', color: '#626262', display: 'block', marginTop: '2px' }}>
                    Aggregate: {scorecard.overallPercentage.toFixed(2)}%
                  </span>
                </div>

                <div style={{ backgroundColor: '#f7f7f7', border: '1px solid #e5e5e7', borderTop: '3px solid #211d70', borderRadius: '4px', padding: '10px 8px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <span style={{ fontSize: '9.5px', color: '#626262', textTransform: 'uppercase', fontWeight: '700', display: 'block' }}>
                    Accumulated Units
                  </span>
                  <strong style={{ fontSize: '15.5px', color: '#13162f', marginTop: '2px' }}>
                    {scorecard.accumulatedUnits} Units
                  </strong>
                  <span style={{ fontSize: '10px', color: '#626262', display: 'block', marginTop: '2px' }}>
                    Units Used in CGPA: {scorecard.unitsForCgpa}
                  </span>
                </div>

                <div style={{ backgroundColor: '#f7f7f7', border: '1px solid #e5e5e7', borderTop: '3px solid #fcb900', borderRadius: '4px', padding: '10px 8px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <span style={{ fontSize: '9.5px', color: '#626262', textTransform: 'uppercase', fontWeight: '700', display: 'block' }}>
                    SGPA / CGPA
                  </span>
                  <strong style={{ fontSize: '15.5px', color: '#13162f', marginTop: '2px' }}>
                    {scorecard.sgpa} / {scorecard.cgpa}
                  </strong>
                  <span style={{ fontSize: '10px', color: '#626262', display: 'block', marginTop: '2px' }}>
                    Grade: A (Excellent)
                  </span>
                </div>

                <div style={{ backgroundColor: '#f7f7f7', border: '1px solid #e5e5e7', borderTop: '3px solid #211d70', borderRadius: '4px', padding: '10px 8px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <span style={{ fontSize: '9.5px', color: '#626262', textTransform: 'uppercase', fontWeight: '700', display: 'block' }}>
                    Report / Status
                  </span>
                  <strong style={{ fontSize: '15.5px', color: '#211d70', marginTop: '2px' }}>
                    AC
                  </strong>
                  <span style={{ fontSize: '10px', color: '#626262', display: 'block', marginTop: '2px' }}>
                    Allowed to Continue
                  </span>
                </div>
              </div>
            )}

            {/* Authentic BITS Grade Point Legend & Symbols */}
            <div style={{ marginBottom: '18px', padding: '9px 12px', backgroundColor: '#f7f7f7', border: '1px solid #e5e5e7', borderRadius: '4px', fontSize: '9.8px', color: '#333333', lineHeight: '1.55' }}>
              <div>
                <strong>Grade Points:</strong>{' '}
                {bitsOfficialGradeScale.map((g) => `${g.grade}=${g.points} (${g.qualitative})`).join(' • ')}
              </div>
              <div style={{ marginTop: '3px' }}>
                <strong>Official Symbols:</strong>{' '}
                {bitsOfficialStatusSymbols.map((sym) => `${sym.code}: ${sym.meaning}`).join(' • ')}
              </div>
            </div>

            {/* Official Certification, Signatures & Seals Footer */}
            <div
              style={{
                borderTop: '2px solid #211d70',
                paddingTop: '16px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '16px',
                fontSize: '11px'
              }}
            >
              <div>
                <div style={{ color: '#333333', marginBottom: '2px' }}>
                  <strong>Date of Declaration:</strong> {scorecard.declarationDate} ({scorecard.declarationTime})
                </div>
                <div style={{ color: '#333333', marginBottom: '2px' }}>
                  <strong>Date of Issue:</strong> 30 December 2026
                </div>
                <div style={{ color: '#333333' }}>
                  <strong>Campus:</strong> BITS Pilani, Hyderabad Campus
                </div>
                <div style={{ color: '#626262', fontSize: '9.5px', marginTop: '6px' }}>
                  Document ID: BITS-HYD-{isPractical ? 'PRJ' : 'GR'}-{activeRoll}
                </div>
              </div>

              <div style={{ textAlign: 'center' }}>
                <img
                  src={bitsOfficialStampBase64}
                  alt="BITS Pilani Official Seal"
                  style={{
                    width: '84px',
                    height: '84px',
                    objectFit: 'contain',
                    transform: 'rotate(-3deg)'
                  }}
                />
              </div>

              <div style={{ textAlign: 'center', minWidth: '190px' }}>
                <div style={{ fontFamily: "'Brush Script MT', cursive, sans-serif", fontSize: '22px', color: '#211d70', lineHeight: '1' }}>
                  M. S. Radhakrishnan
                </div>
                <div style={{ borderTop: '1px solid #333333', marginTop: '4px', paddingTop: '4px', fontWeight: '700', color: '#13162f' }}>
                  Dr. M. S. Radhakrishnan
                </div>
                <div style={{ fontSize: '10px', color: '#626262' }}>
                  Controller of Examinations
                </div>
                <div style={{ fontSize: '9.5px', color: '#626262' }}>
                  BITS Pilani (WILP Division)
                </div>
              </div>
            </div>

            {/* Bottom Fine Authenticity Footnote */}
            <div
              style={{
                marginTop: '14px',
                borderTop: '1px solid #e5e5e7',
                paddingTop: '8px',
                fontSize: '9px',
                color: '#626262',
                textAlign: 'center',
                lineHeight: '1.45'
              }}
            >
              {isPractical
                ? 'This is an official semester practical project grade statement issued under the authority of the Division of Evaluation and Examinations, BITS Pilani (WILP). Any alteration or unauthorized reproduction renders this document invalid.'
                : 'This is an official electronic grade statement issued under the authority of the Division of Evaluation and Examinations, BITS Pilani (WILP). Any alteration or unauthorized reproduction renders this document invalid.'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
