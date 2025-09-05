import { CodeSystem } from "fhir/r3";

export class ClinicalCode {
  clinicalCodeId: number;
  code: string;
  system: CodeSystem;
  description?: string;
  isActive: boolean;
}
