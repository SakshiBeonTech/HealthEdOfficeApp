import { Course } from './course';

export class PatientCourseRequest {
  requestId: number;
  patientId: number;
  courseId: number;
  approvalStatus: string;
  requestedAt: Date;
  approvedAt?: Date;
  notes?: string;
}
