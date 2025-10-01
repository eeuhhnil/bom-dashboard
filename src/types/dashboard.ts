// Types based on backend DTOs
export interface ProjectStatusOverview {
  totalProjects: number;
  inProgressProjects: number;
  completedOnTimeProjects: number;
  overdueProjects: number;
  inProgressPercentage: number;
  completedPercentage: number;
  overduePercentage: number;
  onTimeCompletionRate: number;
}

export interface SystemProgress {
  totalTasks: number;
  pendingTasks: number;
  processingTasks: number;
  completedTasks: number;
  overdueTasks: number;
  completionPercentage: number;
  overduePercentage: number;
}

export interface SpacePerformance {
  spaceId: string;
  spaceName: string;
  totalProjects: number;
  completedProjects: number;
  overdueProjects: number;
  inProgressProjects: number;
  completedOnTimePercentage: number;
  // Keep old fields for backward compatibility
  onTimeCompletionRate: number;
  overdueTasksCount: number;
  activeProjectsCount: number;
}

export interface PMPerformance {
  pmId: string;
  pmName: string;
  spaceName: string;
  totalProjects: number;
  completedProjects: number;
  overdueProjects: number;
  inProgressProjects: number;
  completedOnTimePercentage: number;
  // Keep old fields for backward compatibility
  onTimeCompletionRate: number;
  overdueProjectsCount: number;
  activeProjectsCount: number;
}

export interface RiskProject {
  projectId: string;
  projectName: string;
  spaceName: string;
  pmName: string;
  totalTasks: number;
  overdueTasksCount: number;
  overduePercentage: number;
  riskLevel: 'HIGH' | 'MEDIUM' | 'LOW';
}

export interface KPIMetrics {
  projectOnTimeCompletionRate: number;
  taskOnTimeCompletionRate: number;
  totalOverdueProjects: number;
  averageProjectDuration: number;
  totalActiveProjects: number;
  totalCompletedProjects: number;
}

export interface WeeklyProgress {
  week: string;
  completedTasks: number;
  totalTasks: number;
}

export interface BOMDashboardData {
  overview: ProjectStatusOverview;
  systemProgress: SystemProgress;
  spacePerformance: SpacePerformance[];
  pmPerformance: PMPerformance[];
  riskProjects: RiskProject[];
  weeklyProgress: WeeklyProgress[];
}
