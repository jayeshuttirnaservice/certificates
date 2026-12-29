import * as XLSX from 'xlsx';

/**
 * Universal Parser for Excel files (.xlsx, .xls, .csv)
 * Maps columns dynamically for Certificates, Offer Letters, and Completion Letters
 * Automatically converts Name column to UPPERCASE by default
 */
export async function parseExcelFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];

        // Convert sheet to JSON array (raw: false preserves formatted Excel dates)
        const rawRows = XLSX.utils.sheet_to_json(worksheet, { defval: '', raw: false });

        const recipients = rawRows.map((row, index) => {
          const normalized = {};
          Object.keys(row).forEach((key) => {
            const cleanKey = key.trim().toLowerCase().replace(/[^a-z0-9]/g, '');
            normalized[cleanKey] = String(row[key]).trim();
          });

          // Common fields: Convert name to UPPERCASE by default
          let rawName =
            normalized.name ||
            normalized.candidatename ||
            normalized.recipientname ||
            normalized.studentname ||
            normalized.fullname ||
            normalized.participantname ||
            normalized.participant ||
            normalized.student ||
            normalized.applicantname ||
            normalized.personname ||
            '';

          // If no standard name key matched, search any key containing 'name'
          if (!rawName) {
            const nameKey = Object.keys(normalized).find((k) => k.includes('name'));
            if (nameKey && normalized[nameKey]) {
              rawName = normalized[nameKey];
            }
          }

          if (!rawName) {
            rawName = `Candidate #${index + 1}`;
          }

          // Make the Name UPPERCASE by default as requested
          const name = String(rawName).trim().toUpperCase();

          const email =
            normalized.email ||
            normalized.candidateemail ||
            normalized.emailid ||
            '';

          const phone =
            normalized.contactno ||
            normalized.phone ||
            normalized.phonenumber ||
            normalized.mobile ||
            normalized.candidatephone ||
            '';

          const refNo =
            normalized.referenceno ||
            normalized.refno ||
            normalized.reference ||
            normalized.ref ||
            `UTR/2026/03/${String(index + 1).padStart(2, '0')}-15`;

          const date =
            normalized.date ||
            normalized.issuedate ||
            normalized.offerdate ||
            normalized.completiondate ||
            '';

          // Offer Letter Specific
          const offerDomain =
            normalized.domain ||
            normalized.offerdomain ||
            normalized.track ||
            'MERN Full Stack Web Development';

          const role =
            normalized.role ||
            normalized.designation ||
            normalized.position ||
            'MERN Full Stack Developer';

          const duration =
            normalized.duration ||
            normalized.period ||
            normalized.internshipduration ||
            '01st April 2026 to 01st October 2026 (6 Months)';

          const stipend =
            normalized.stipend ||
            normalized.salary ||
            '10,000/-';

          const locationMode =
            normalized.location ||
            normalized.locationmode ||
            normalized.mode ||
            'Nashik ( Offline )';

          // Completion Letter Specific
          let parsedStart =
            normalized.startdate ||
            normalized.fromdate ||
            normalized.internshipstartdate ||
            normalized.joiningdate ||
            normalized.from ||
            normalized.start ||
            '';

          let parsedEnd =
            normalized.enddate ||
            normalized.todate ||
            normalized.internshipenddate ||
            normalized.leavingdate ||
            normalized.to ||
            normalized.end ||
            (normalized.date ? normalized.completiondate : '') ||
            '';

          // Fallback: if Duration column is provided (e.g. "17 December 2025 to 1 June 2026 (6 months)")
          if ((!parsedStart || !parsedEnd) && (normalized.duration || normalized.period || normalized.internshipduration)) {
            const rawDuration = (normalized.duration || normalized.period || normalized.internshipduration)
              .replace(/\([^)]*\)\s*$/, '')
              .trim();
            const parts = rawDuration.split(/\s+to\s+/i);
            if (parts.length === 2) {
              if (!parsedStart) parsedStart = parts[0].trim();
              if (!parsedEnd) parsedEnd = parts[1].trim();
            }
          }

          const startDate = parsedStart || '01st April 2026';
          const endDate = parsedEnd || '01st October 2026';

          const focusDomain =
            normalized.focusdomain ||
            normalized.technology ||
            normalized.techstack ||
            offerDomain;

          // Certificate Specific
          const certificateTitle =
            normalized.certificatetitle ||
            normalized.title ||
            '';

          const prefix =
            normalized.prefix ||
            normalized.subtitle ||
            '';

          const event =
            normalized.event ||
            normalized.eventname ||
            normalized.program ||
            normalized.hackathon ||
            '';

          const description =
            normalized.description ||
            normalized.reason ||
            normalized.achievement ||
            '';

          const certificateCode =
            normalized.certificatecode ||
            normalized.code ||
            normalized.certcode ||
            normalized.id ||
            normalized.certificateid ||
            refNo;

          const verificationUrl =
            normalized.verificationurl ||
            normalized.qrurl ||
            normalized.qrlink ||
            normalized.qrvalue ||
            normalized.link ||
            normalized.url ||
            '';

          return {
            name,
            candidateName: name,
            recipientName: name,
            email,
            candidateEmail: email,
            phone,
            candidatePhone: phone,
            refNo,
            date,
            issueDate: date,
            // Offer letter
            offerDomain,
            role,
            duration,
            stipend,
            locationMode,
            // Completion letter
            startDate,
            endDate,
            focusDomain,
            // Certificate
            certificateTitle,
            prefix,
            eventName: event,
            description,
            reason: description,
            certificateCode,
            id: certificateCode,
            verificationUrl,
            qrValue: verificationUrl,
            raw: row
          };
        }).filter(r => r.name && r.name.length > 0);

        resolve(recipients);
      } catch (err) {
        reject(err);
      }
    };

    reader.onerror = (err) => reject(err);
    reader.readAsArrayBuffer(file);
  });
}

/**
 * Downloads a sample Excel file for the active document type with UPPERCASE names
 */
export function downloadSampleExcel(documentType = 'certificate') {
  if (documentType === 'offer-letter' || documentType === 'codedrift-offer-letter') {
    const data = [
      {
        "Reference No": "UTR/2026/03/22-15",
        "Date": "22nd March 2026",
        "Name": "MR. JAYESH PATIL",
        "Email": "jp@gmail.com",
        "Contact No": "9022104151",
        "Domain": "MERN Full Stack Web Development",
        "Role": "MERN Full Stack Developer",
        "Duration": "01st April 2026 to 01st October 2026 (6 Months)",
        "Stipend": "10,000/-",
        "Location": "Nashik ( Offline )"
      },
      {
        "Reference No": "UTR/2026/03/22-16",
        "Date": "22nd March 2026",
        "Name": "MS. PRIYA PATEL",
        "Email": "priya.patel@example.com",
        "Contact No": "9876543210",
        "Domain": "Frontend React Development",
        "Role": "React.js Developer Intern",
        "Duration": "01st April 2026 to 01st October 2026 (6 Months)",
        "Stipend": "12,000/-",
        "Location": "Nashik ( Offline )"
      },
      {
        "Reference No": "UTR/2026/03/22-17",
        "Date": "22nd March 2026",
        "Name": "MR. AARAV SHARMA",
        "Email": "aarav.sharma@example.com",
        "Contact No": "9123456789",
        "Domain": "Cloud & DevOps Engineering",
        "Role": "DevOps Engineer Intern",
        "Duration": "01st April 2026 to 01st October 2026 (6 Months)",
        "Stipend": "15,000/-",
        "Location": "Remote"
      }
    ];

    const worksheet = XLSX.utils.json_to_sheet(data);
    worksheet['!cols'] = [
      { wch: 20 }, { wch: 18 }, { wch: 32 }, { wch: 32 }, { wch: 15 },
      { wch: 32 }, { wch: 28 }, { wch: 45 }, { wch: 15 }, { wch: 20 }
    ];
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Offer_Letters");
    XLSX.writeFile(workbook, "Internship_Offer_Letters_Sample.xlsx");
    return;
  }

  if (documentType === 'completion-letter' || documentType === 'codedrift-completion-letter') {
    const data = [
      {
        "Reference No": "UTR/2026/10/02-15",
        "Date": "2nd October 2026",
        "Name": "MR. Jayesh Patil",
        "Email": "jp@gmail.com",
        "Contact No": "9022104151",
        "Start Date": "01st April 2026",
        "End Date": "01st October 2026",
        "Focus Domain": "MERN Stack Web development"
      },
      {
        "Reference No": "UTR/2026/10/02-16",
        "Date": "2nd October 2026",
        "Name": "MS. PRIYA PATEL",
        "Email": "priya.patel@example.com",
        "Contact No": "9876543210",
        "Start Date": "01st April 2026",
        "End Date": "01st October 2026",
        "Focus Domain": "Frontend React.js Development"
      },
      {
        "Reference No": "UTR/2026/10/02-17",
        "Date": "2nd October 2026",
        "Name": "MR. AARAV SHARMA",
        "Email": "aarav.sharma@example.com",
        "Contact No": "9123456789",
        "Start Date": "01st April 2026",
        "End Date": "01st October 2026",
        "Focus Domain": "Cloud Infrastructure & Docker Deployment"
      }
    ];

    const worksheet = XLSX.utils.json_to_sheet(data);
    worksheet['!cols'] = [
      { wch: 20 }, { wch: 18 }, { wch: 32 }, { wch: 32 }, { wch: 15 },
      { wch: 18 }, { wch: 18 }, { wch: 35 }
    ];
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Completion_Letters");
    XLSX.writeFile(workbook, "Completion_Letters_Sample.xlsx");
    return;
  }

  // Default: Certificate sample with uppercase names
  const data = [
    {
      "Certificate Title": "CERTIFICATE OF PARTICIPATION",
      "Name": "RAJPUT",
      "Prefix": "Successfully participated in an",
      "Event": "Industry-Level Hackathon 2026",
      "Description": "This certificate recognizes the participant's active participation, creativity, teamwork and commitment to developing innovative solutions during the hackathon.",
      "Issue Date": "14th AUG 2026",
      "Certificate Code": "cod_14082026-1"
    },
    {
      "Certificate Title": "CERTIFICATE OF PARTICIPATION",
      "Name": "AARAV SHARMA",
      "Prefix": "Successfully participated in an",
      "Event": "Industry-Level Hackathon 2026",
      "Description": "This certificate recognizes the participant's active participation, creativity, teamwork and commitment to developing innovative solutions during the hackathon.",
      "Issue Date": "14th AUG 2026",
      "Certificate Code": "cod_14082026-2"
    },
    {
      "Certificate Title": "CERTIFICATE OF EXCELLENCE",
      "Name": "PRIYA PATEL",
      "Prefix": "Awarded 1st Place Winner in the",
      "Event": "Industry-Level Hackathon 2026",
      "Description": "For outstanding technical design, algorithmic mastery, and exceptional execution during the 24-hour coding sprint.",
      "Issue Date": "14th AUG 2026",
      "Certificate Code": "cod_14082026-3"
    }
  ];

  const worksheet = XLSX.utils.json_to_sheet(data);
  worksheet['!cols'] = [
    { wch: 30 }, { wch: 24 }, { wch: 32 }, { wch: 32 }, { wch: 60 }, { wch: 18 }, { wch: 22 }
  ];
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Certificates");
  XLSX.writeFile(workbook, "Certificates_Sample.xlsx");
}
