// ============================================
// CONTRACT TYPES
// ============================================

export type ContractCategory = "GCP Master" | "Vendor MSA" | "Client MSA" | "Client SOW";

export type RiskLevel = "High" | "Medium" | "Low" | "None";

export interface Contract {
  id: string;
  category: ContractCategory;
  contractName: string;
  clientOrVendor: string;
  country?: string;
  status: string;
  isActive: boolean;
  owner: string;
  startDate: string | null;
  endDate: string | null;
  renewalDate: string | null;
  renewalStatus?: string;
  daysLeft: number | null;
  riskLevel: RiskLevel;
  contractValue: number | null;
  contractLink: string;
  orderFormLink?: string;
  msaLink?: string;
  renewedSowLink?: string;
  amendmentLinks: string[];
  addendumStartDate?: string | null;
  addendumEndDate?: string | null;
  billingOngoing?: boolean;
  complete?: boolean;
  projectName?: string;
  contractType?: string;
  notes: string;
  missingDocuments: boolean;
  missingRenewalDate: boolean;
  autoRenewal: boolean;
}

// ============================================
// PROJECT TYPES
// ============================================

export type ProjectHealth = "Green" | "Amber" | "Red";

export interface Project {
  id: string;
  projectName: string;
  projectManager: string;
  successOwner: string;
  startDate: string | null;
  estimatedEndDate: string | null;
  duration: string;
  challenges: string;
  reasonsForDelays: string;
  rmSpoc: string;
  health: ProjectHealth;
  delayStatus: string;
  updateStatus: string;
  legalComments: string;
  additionalComments: string;
}

// ============================================
// DSM / LEGAL WORKLOAD TYPES
// ============================================

export type DSMTaskStatus = "On Track" | "Slight Delay" | "Big Delay" | "Blocked" | "Potential Risk";

export interface DSMTask {
  id: string;
  priority: string;
  priorityLevel: string;
  assignee: string;
  task: string;
  description: string;
  type: string;
  intakeStart: string | null;
  owner: string;
  status: DSMTaskStatus | string;
  dueDate: string | null;
  blocker: string | null;
  pathToGreen: string | null;
}

export interface DSMRisk {
  id: string;
  title: string;
  action: string;
  reason: string;
  status: string;
  delayImpact: string;
  severity: "High" | "Medium" | "Low";
  assignedTo: string;
  eta: string | null;
  completedDate: string | null;
}

export interface DSMOverallStatus {
  activeAssignments: number;
  backlog: number;
  blocked: number;
  delayed: number;
  onTrack: number;
}

export interface DSMData {
  overallStatus: DSMOverallStatus;
  keyUpdates: string[];
  tasks: DSMTask[];
  risks: DSMRisk[];
}
