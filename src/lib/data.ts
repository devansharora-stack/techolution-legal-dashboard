import contractsData from "@/data/contracts.json";
import projectsData from "@/data/projects.json";
import dsmData from "@/data/dsm.json";
import type { Contract, Project, DSMData } from "@/types";

export function getContracts(): Contract[] {
  return contractsData as Contract[];
}

export function getProjects(): Project[] {
  return projectsData as Project[];
}

export function getDSM(): DSMData {
  return dsmData as DSMData;
}

export function getContractStats(contracts: Contract[]) {
  const now = new Date();
  const active = contracts.filter((c) => c.isActive);
  const withDaysLeft = contracts.filter(
    (c) => c.daysLeft !== null && c.daysLeft > 0
  );

  return {
    total: contracts.length,
    active: active.length,
    inactive: contracts.length - active.length,
    expiringIn7: withDaysLeft.filter((c) => c.daysLeft! <= 7).length,
    expiringIn15: withDaysLeft.filter((c) => c.daysLeft! <= 15).length,
    expiringIn30: withDaysLeft.filter((c) => c.daysLeft! <= 30).length,
    expiringIn60: withDaysLeft.filter((c) => c.daysLeft! <= 60).length,
    expiringIn90: withDaysLeft.filter((c) => c.daysLeft! <= 90).length,
    highRisk: contracts.filter((c) => c.riskLevel === "High").length,
    mediumRisk: contracts.filter((c) => c.riskLevel === "Medium").length,
    missingDocs: contracts.filter((c) => c.missingDocuments).length,
    missingRenewalDate: contracts.filter((c) => c.missingRenewalDate).length,
    autoRenewal: contracts.filter((c) => c.autoRenewal).length,
    totalValue: contracts.reduce((sum, c) => sum + (c.contractValue || 0), 0),
    byCategory: Object.entries(
      contracts.reduce(
        (acc, c) => {
          acc[c.category] = (acc[c.category] || 0) + 1;
          return acc;
        },
        {} as Record<string, number>
      )
    ).map(([name, value]) => ({ name, value })),
    byStatus: Object.entries(
      contracts.reduce(
        (acc, c) => {
          const status = c.isActive ? "Active" : "Expired/Inactive";
          acc[status] = (acc[status] || 0) + 1;
          return acc;
        },
        {} as Record<string, number>
      )
    ).map(([name, value]) => ({ name, value })),
    byRisk: Object.entries(
      contracts.reduce(
        (acc, c) => {
          acc[c.riskLevel] = (acc[c.riskLevel] || 0) + 1;
          return acc;
        },
        {} as Record<string, number>
      )
    ).map(([name, value]) => ({ name, value })),
  };
}
