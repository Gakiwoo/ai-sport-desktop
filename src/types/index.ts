export type ExerciseType =
  | 'jump_rope'
  | 'jumping_jacks'
  | 'squats'
  | 'standing_long_jump'
  | 'vertical_jump'
  | 'sit_ups';

/** 训练模式：定数（目标次数）或定时（目标时长） */
export type WorkoutMode = 'count' | 'timed';

export interface Keypoint {
  x: number;
  y: number;
  score?: number;
  name?: string;
}

export interface Pose {
  keypoints: Keypoint[];
  frameWidth?: number;
  frameHeight?: number;
  /** 预构建的查找表，keypointMap.get(name) 代替 Array.find，O(1) */
  keypointMap?: Map<string, Keypoint>;
  score?: number;
}

export interface WorkoutSession {
  id: string;
  exerciseType: ExerciseType;
  mode: WorkoutMode;
  count: number;
  duration: number;
  timestamp: number;
  schoolId?: string;
  classId?: string;
  studentId?: string;
  taskId?: string;
  deviceId?: string;
  deviceInfo?: string;
  performanceTier?: 'high' | 'balanced' | 'constrained';
  algorithmVersion?: string;
  algorithmLogSummary?: string;
}

export interface ExerciseConfig {
  type: ExerciseType;
  name: string;
}

export interface FormFeedback {
  type: 'warning' | 'error' | 'success';
  message: string;
}

export const PILOT_SCHEMA_VERSION = 'pilot-v1' as const;

export type PilotSchemaVersion = typeof PILOT_SCHEMA_VERSION;
export type PilotSourceApp = 'mobile' | 'desktop';
export type ReviewStatus = 'normal' | 'suspicious' | 'reviewed';
export type DevicePerformanceTier = 'high' | 'balanced' | 'constrained';

export interface School {
  id: string;
  name: string;
  district?: string;
  metadata?: Record<string, unknown>;
}

export interface Classroom {
  id: string;
  schoolId: string;
  name: string;
  grade?: string;
  teacherName?: string;
  metadata?: Record<string, unknown>;
}

export interface Student {
  id: string;
  schoolId: string;
  classId: string;
  name: string;
  studentNo?: string;
  gender?: 'male' | 'female' | 'unknown';
  metadata?: Record<string, unknown>;
}

export interface Device {
  id: string;
  label: string;
  platform: string;
  model?: string;
  performanceTier?: DevicePerformanceTier;
  metadata?: Record<string, unknown>;
}

export interface TrainingTask {
  id: string;
  schoolId: string;
  classId: string;
  name: string;
  exerciseType: ExerciseType;
  targetCount?: number;
  /** 显式厘米目标（距离类项目）；缺省时评分引擎使用项目参考值 */
  targetCm?: number;
  targetDurationSec?: number;
  startsAt?: string;
  endsAt?: string;
  officialScoring: boolean;
  metadata?: Record<string, unknown>;
}

export interface ExerciseSessionRecord {
  id: string;
  schoolId?: string;
  classId?: string;
  studentId?: string;
  taskId?: string;
  exerciseType: ExerciseType;
  startedAt: string;
  endedAt: string;
  durationSec: number;
  score: number;
  scoreUnit: 'reps' | 'cm';
  validCount: number;
  invalidCount: number;
  foulCount: number;
  confidence: number;
  deviceId?: string;
  deviceInfo?: string;
  performanceTier?: DevicePerformanceTier;
  algorithmVersion: string;
  algorithmLogSummary?: string;
  sourceSession?: WorkoutSession;
  /** 评分引擎输出（可选，导入移动端包时携带，向后兼容） */
  rating?: 'excellent' | 'good' | 'pass' | 'weak';
  ratingLabel?: string;
  passed?: boolean;
  qualityLabel?: string;
  compositeScore?: number;
}

export interface ReviewRecord {
  id: string;
  sessionRecordId: string;
  status: ReviewStatus;
  reviewerName?: string;
  reviewedAt?: string;
  note?: string;
  overrideScore?: number;
}

export interface PilotEntities {
  schools: School[];
  classes: Classroom[];
  students: Student[];
  devices: Device[];
  tasks: TrainingTask[];
  sessions: ExerciseSessionRecord[];
  reviews: ReviewRecord[];
}

export interface PilotDataPackage {
  schemaVersion: PilotSchemaVersion;
  exportedAt: string;
  sourceApp: PilotSourceApp;
  algorithmVersion: string;
  entities: PilotEntities;
}

export interface PilotHistoryFilter {
  schoolId?: string;
  classId?: string;
  studentId?: string;
  taskId?: string;
  exerciseType?: ExerciseType | 'all';
}

// ─── API 响应类型 ───

export interface WorkoutSyncResponse {
  synced: string[];
  conflicts: string[];
}

export interface WorkoutPullResponse {
  records: WorkoutSession[];
  total: number;
}

export interface ExerciseStatsItem {
  exerciseType: ExerciseType;
  count: number;
  totalDuration: number;
}

export interface WorkoutStatsResponse {
  total: number;
  byExercise: ExerciseStatsItem[];
}

export interface TaskResultRecord {
  sessionId: string;
  studentId: string;
  studentName: string;
  score: number;
  rating: string;
  compositeScore: number;
  passed: boolean;
}

export interface TaskResultsResponse {
  taskId: string;
  results: TaskResultRecord[];
}

export interface ClassSummaryResponse {
  classId: string;
  className: string;
  studentCount: number;
  averageScore: number;
  passRate: number;
  exerciseBreakdown: Array<{ exerciseType: ExerciseType; count: number; avgScore: number }>;
}

export interface SchoolSummaryResponse {
  schoolId: string;
  schoolName: string;
  classCount: number;
  studentCount: number;
  averageScore: number;
  passRate: number;
}

export interface StudentProgressResponse {
  studentId: string;
  studentName: string;
  sessions: Array<{
    date: string;
    exerciseType: ExerciseType;
    score: number;
    compositeScore: number;
    rating: string;
  }>;
  trend: 'improving' | 'stable' | 'declining';
}
