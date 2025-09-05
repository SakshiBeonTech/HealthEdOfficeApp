import { ActivityDefinition } from 'fhir/r3';

export class PatientActivityLog {
  logId: number;
  patientId: number;
  contentType: string;
  status: string;
  formId?: number;
  articleId?: number;
  courseId?: number;
  durationSeconds?: number;
  startedAt?: Date;
  endedAt?: Date;
  deviceType?: string;
  source?: string;
}
