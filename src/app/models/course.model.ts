export type GradeStatus = 'Passed' | 'Failed' | 'Pending';

export interface Course {
  id: number;
  title: string;
  credits: number | null;
  enrolled: boolean;
  gradeStatus: GradeStatus;
  instructor: string;
  schedule: string;
  description: string;
  startDate: Date;
  fee: number;
  highlightColor?: string;
}
