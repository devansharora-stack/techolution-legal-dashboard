const XLSX = require("xlsx");
const fs = require("fs");
const path = require("path");

const OUT_DIR = path.join(__dirname, "..", "src", "data");

// ---- Helpers ----

function excelDateToISO(val) {
  if (!val) return null;
  if (typeof val === "number") {
    const d = new Date((val - 25569) * 86400000);
    return d.toISOString().split("T")[0];
  }
  if (typeof val === "string") {
    // Try to parse text dates like "3rd June, 2021"
    const cleaned = val
      .replace(/(\d+)(st|nd|rd|th)/gi, "$1")
      .replace(/,/g, "");
    const d = new Date(cleaned);
    if (!isNaN(d.getTime())) return d.toISOString().split("T")[0];
    return val; // return raw if unparseable
  }
  return null;
}

function daysUntil(dateStr) {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return null;
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  return Math.ceil((d - now) / 86400000);
}

function riskLevel(val) {
  if (!val || val === "No" || val === "N/A") return "None";
  const v = String(val).toLowerCase();
  if (v.includes("high")) return "High";
  if (v.includes("medium")) return "Medium";
  if (v.includes("low")) return "Low";
  return "None";
}

function isActive(status) {
  if (!status) return false;
  const s = String(status).toLowerCase();
  return s.includes("active") && !s.includes("inactive");
}

// ---- Parse Contract Risk Tracker ----

function parseContracts() {
  const wb = XLSX.readFile(
    path.join(__dirname, "..", "files", "Copy of Contract Risk Tracker.xlsx")
  );
  const allContracts = [];
  let id = 1;

  // GCP Master
  {
    const data = XLSX.utils.sheet_to_json(wb.Sheets["GCP Master"]);
    data.forEach((row) => {
      if (!row["Client Name"]) return;
      const endDate = excelDateToISO(
        row["Expiry of Commitment/ End Date of Agreement"]
      );
      allContracts.push({
        id: `gcp-${id++}`,
        category: "GCP Master",
        contractName: `GCP - ${row["Client Name"]}`,
        clientOrVendor: row["Client Name"] || "",
        country: row["Country"] || "",
        status: row["Status"] || "Unknown",
        isActive: isActive(row["Status"]),
        owner: row["Sales Person incharge"] || row["Deal closed by sales personnel"] || "",
        startDate: excelDateToISO(row["Date on Order form"]),
        endDate: endDate,
        renewalDate: null,
        daysLeft: daysUntil(endDate),
        riskLevel: riskLevel(row["Risk Level"]),
        contractValue: row["SOW Value"] && typeof row["SOW Value"] === "number" ? row["SOW Value"] : null,
        contractLink: row["Link to Agreement"] || "",
        orderFormLink: row["Link to Order Form"] || "",
        amendmentLinks: [],
        billingOngoing: row["Billing ongoing"] === "Yes",
        complete: row["Complete?"] === "yes" || row["Complete?"] === "Yes",
        notes: row["Additional Comments"] || "",
        missingDocuments:
          !row["Link to Agreement"] ||
          row["Link to Agreement"] === "Not available",
        missingRenewalDate: false,
        autoRenewal: false,
      });
    });
  }

  // Vendor - MSA Master
  {
    const data = XLSX.utils.sheet_to_json(wb.Sheets["Vendor - MSA Master"]);
    data.forEach((row) => {
      if (!row["Vendor Name"]) return;
      const endDate = excelDateToISO(row["End Date"]);
      const renewalDate = excelDateToISO(row["Renewal Date"]);
      const addendumEnd = excelDateToISO(row["Addendum End Date"]);
      const effectiveEnd = addendumEnd || endDate;
      allContracts.push({
        id: `vendor-${id++}`,
        category: "Vendor MSA",
        contractName: `Vendor MSA - ${row["Vendor Name"]}`,
        clientOrVendor: row["Vendor Name"] || "",
        status: effectiveEnd && daysUntil(effectiveEnd) > 0 ? "Active" : "Expired",
        isActive: effectiveEnd ? daysUntil(effectiveEnd) > 0 : false,
        owner: "",
        startDate: excelDateToISO(row["Start Date "]) || excelDateToISO(row["Start Date"]),
        endDate: effectiveEnd,
        renewalDate: renewalDate,
        daysLeft: daysUntil(effectiveEnd),
        riskLevel: riskLevel(row["Risk Level"]),
        contractValue: null,
        contractLink: row["MSA Link"] || "",
        amendmentLinks: row["Addendum/Extension MSA link"]
          ? [row["Addendum/Extension MSA link"]]
          : [],
        addendumStartDate: excelDateToISO(row["Addendum Start Date"]),
        addendumEndDate: addendumEnd,
        notes: row["Remarks"] || "",
        missingDocuments:
          !row["MSA Link"] || row["MSA Link"] === "Not available",
        missingRenewalDate: !renewalDate,
        autoRenewal: (row["Remarks"] || "").toLowerCase().includes("automatic renewal"),
      });
    });
  }

  // Client - MSA Master
  {
    const data = XLSX.utils.sheet_to_json(wb.Sheets["Client - MSA Master"]);
    data.forEach((row) => {
      if (!row["Client Name"]) return;
      const endDate = excelDateToISO(row["End Date"]);
      const renewalDate = excelDateToISO(row["Renewal Date"]);
      const addendumEnd = excelDateToISO(row["Addendum End Date"]);
      const effectiveEnd = addendumEnd || endDate;
      allContracts.push({
        id: `client-msa-${id++}`,
        category: "Client MSA",
        contractName: `Client MSA - ${row["Client Name"]}`,
        clientOrVendor: row["Client Name"] || "",
        status: effectiveEnd && daysUntil(effectiveEnd) > 0 ? "Active" : "Expired",
        isActive: effectiveEnd ? daysUntil(effectiveEnd) > 0 : false,
        owner: "",
        startDate: excelDateToISO(row["Start Date "]) || excelDateToISO(row["Start Date"]),
        endDate: effectiveEnd,
        renewalDate: renewalDate,
        daysLeft: daysUntil(effectiveEnd),
        riskLevel: riskLevel(row["Risk Level"]),
        contractValue: null,
        contractLink: row["MSA Link"] || "",
        amendmentLinks: row["Addendum/Extension MSA link"]
          ? [row["Addendum/Extension MSA link"]]
          : [],
        addendumStartDate: excelDateToISO(row["Addendum Start Date"]),
        addendumEndDate: addendumEnd,
        notes: row["Remarks"] || "",
        missingDocuments:
          !row["MSA Link"] || row["MSA Link"] === "Not available",
        missingRenewalDate: !renewalDate,
        autoRenewal: (row["Remarks"] || "").toLowerCase().includes("automatic renewal"),
      });
    });
  }

  // Client - SOW
  {
    const data = XLSX.utils.sheet_to_json(wb.Sheets["Client - SOW"]);
    data.forEach((row) => {
      if (!row["Client Name"]) return;
      const endDate = excelDateToISO(row["End Date"]);
      const renewalDate = excelDateToISO(row["Renewal Date"]);
      const renewedEnd = excelDateToISO(row["Renewed SOW End date"]);
      const effectiveEnd = renewedEnd || endDate;
      const sowStatus = row["SOW Status\n(Valid, Expired, Renewed or No contract)"] || "";
      allContracts.push({
        id: `client-sow-${id++}`,
        category: "Client SOW",
        contractName: `SOW - ${row["Client Name"]} - ${row["Employee Name/ Project Name"] || ""}`.trim(),
        clientOrVendor: row["Client Name"] || "",
        projectName: row["Employee Name/ Project Name"] || "",
        contractType: row["T&M / Fixed Bid /GCP/ Managed Services/ PSF/ DAF"] || "",
        status: sowStatus || "Unknown",
        isActive: (row["Project\nEnded / Ongoing"] || "").toLowerCase().includes("ongoing"),
        owner: "",
        startDate: excelDateToISO(row["Start Date"]),
        endDate: effectiveEnd,
        renewalDate: renewalDate,
        renewalStatus: row["Renewal Status"] || "",
        daysLeft: daysUntil(effectiveEnd),
        riskLevel: riskLevel(row["Risk Level"]),
        contractValue: null,
        contractLink: row["SOW Link"] || "",
        msaLink: row["MSA Link"] || "",
        renewedSowLink: row["Renewed SOW\nLink"] || row["Renewed SOW Link"] || "",
        amendmentLinks: [],
        notes: row["Remarks"] || "",
        missingDocuments:
          !row["SOW Link"] || row["SOW Link"] === "Not available",
        missingRenewalDate: !renewalDate || renewalDate === "-",
        autoRenewal: false,
      });
    });
  }

  return allContracts;
}

// ---- Parse Project Status Updates ----

function parseProjects() {
  const wb = XLSX.readFile(
    path.join(__dirname, "..", "files", "Copy of Project Status Updates.xlsx")
  );
  const raw = XLSX.utils.sheet_to_json(wb.Sheets["ES"], { header: 1 });
  // Headers are at row index 2
  const headers = raw[2];
  const projects = [];

  for (let i = 3; i < raw.length; i++) {
    const row = raw[i];
    if (!row || !row[0]) continue;
    const delayedVal = row[9] || "";
    let health = "Green";
    if (
      delayedVal.toLowerCase().includes("delayed") ||
      delayedVal.toLowerCase().includes("delay")
    )
      health = "Red";
    else if (delayedVal.toLowerCase().includes("risk")) health = "Amber";
    else if (delayedVal.toLowerCase().includes("on track")) health = "Green";

    projects.push({
      id: `proj-${i}`,
      projectName: row[0] || "",
      projectManager: row[1] || "",
      successOwner: row[2] || "",
      startDate: excelDateToISO(row[3]),
      estimatedEndDate: excelDateToISO(row[4]),
      duration: row[5] || "",
      challenges: row[6] || "",
      reasonsForDelays: row[7] || "",
      rmSpoc: row[8] || "",
      health: health,
      delayStatus: delayedVal,
      updateStatus: row[10] || "",
      legalComments: row[11] || "",
      additionalComments: row[12] || "",
    });
  }
  return projects;
}

// ---- Parse DSM PPT (hardcoded from extraction) ----

function parseDSM() {
  // Since pptx parsing in Node is complex, we hardcode the extracted data
  const overallStatus = {
    activeAssignments: 18,
    backlog: 0,
    blocked: 1,
    delayed: 2,
    onTrack: 15,
  };

  const keyUpdates = [
    "MSAs up for Renewal in next 2 months: IP Web, Skywater and ACS",
    "SOW Renewals in Pipeline: iHM Renewal (pending Ryan), HC Extensions (pending Danny Ragland), Birlasoft WOs (renewal April 30, 2026)",
    "Vendor Contracts Up for Renewal: Phoenix Lease Deed Renewal",
  ];

  const tasks = [
    {
      id: "dsm-1",
      priority: "01",
      priorityLevel: "Medium",
      assignee: "Rohan",
      task: "GitHub and IP Sharing Restrictions Policy",
      description:
        "Get this signed by all engineers and project managers as per the list shared by the RM Team by coordinating with the HR Team.",
      type: "Policy",
      intakeStart: "2026-03-06",
      owner: "Kalyan",
      status: "Slight Delay",
      dueDate: "2026-04-08",
      blocker: "Pending on Employees and Freelancers",
      pathToGreen:
        "Gabrielle to follow-up with 3 candidates more to get this signed!",
    },
    {
      id: "dsm-2",
      priority: "02",
      priorityLevel: "Medium",
      assignee: "Rohan",
      task: "Indonesia Debt Recovery",
      description:
        "Keep a track on the updates with regards to the case of debt recovery that has been registered and initiated by HADS Law Firm.",
      type: "Vendor Onboarding",
      intakeStart: "2026-04-01",
      owner: "Rohan",
      status: "On Track",
      dueDate: null,
      blocker: "None",
      pathToGreen: "NA",
    },
    {
      id: "dsm-3",
      priority: "03",
      priorityLevel: "Medium",
      assignee: "Siddhartha",
      task: "Bumble - Change Order",
      description: "Process change order for Bumble.",
      type: "Compliance",
      intakeStart: "2026-04-01",
      owner: "Siddhartha",
      status: "On Track",
      dueDate: "2026-04-08",
      blocker: "Jim to add legal to external email chain",
      pathToGreen: "Once Jim adds, we can share approved CR",
    },
    {
      id: "dsm-4",
      priority: "04",
      priorityLevel: "Medium",
      assignee: "Rohan",
      task: "Process Playbook - Legal Team Guide",
      description: "Create legal team process playbook guide.",
      type: "Process Playbook",
      intakeStart: "2026-04-07",
      owner: "Rohan",
      status: "On Track",
      dueDate: "2026-04-09",
      blocker: null,
      pathToGreen: null,
    },
    {
      id: "dsm-5",
      priority: "05",
      priorityLevel: "Medium",
      assignee: "Rohan",
      task: "Birlasoft - MSA",
      description: "Birlasoft MSA work.",
      type: "Contract",
      intakeStart: null,
      owner: "Rohan",
      status: "On Track",
      dueDate: null,
      blocker: null,
      pathToGreen: null,
    },
  ];

  const risks = [
    {
      id: "risk-1",
      title: "Vendor Contracts Signing",
      action:
        "Mal needs to sign Karthikeyan Iyer and Nunna Leela Naveen's Freelance Contract",
      reason: "To ensure contract compliance",
      status: "Blocked",
      delayImpact: "Out of contract compliance",
      severity: "High",
      assignedTo: "Kalyan",
      eta: null,
      completedDate: null,
    },
    {
      id: "risk-2",
      title: "Mohawk PSF SOW Re-sign",
      action:
        "Pending on Ash to discuss with Pad to get the SOW re-assigned.",
      reason:
        "To ensure that the SOW is in line with the deliverables and timeline of the project",
      status: "Big Delay",
      delayImpact: "Out of contract compliance",
      severity: "Medium",
      assignedTo: "Kalyan",
      eta: null,
      completedDate: null,
    },
    {
      id: "risk-3",
      title: "Darling - Clinical Trials Project Blocked",
      action: "",
      reason: "",
      status: "Blocked",
      delayImpact: "Compliance Risk",
      severity: "High",
      assignedTo: "Mal",
      eta: null,
      completedDate: null,
    },
  ];

  return { overallStatus, keyUpdates, tasks, risks };
}

// ---- Main ----

const contracts = parseContracts();
const projects = parseProjects();
const dsm = parseDSM();

fs.writeFileSync(
  path.join(OUT_DIR, "contracts.json"),
  JSON.stringify(contracts, null, 2)
);
fs.writeFileSync(
  path.join(OUT_DIR, "projects.json"),
  JSON.stringify(projects, null, 2)
);
fs.writeFileSync(path.join(OUT_DIR, "dsm.json"), JSON.stringify(dsm, null, 2));

console.log(`Parsed ${contracts.length} contracts`);
console.log(`Parsed ${projects.length} projects`);
console.log(`Parsed ${dsm.tasks.length} DSM tasks, ${dsm.risks.length} risks`);
console.log("Files written to src/data/");
