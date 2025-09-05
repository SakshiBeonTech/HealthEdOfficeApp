import { Communication } from "fhir/r2";
import { ContractContentDefinition } from "fhir/r4";
import { DataType } from "fhir/r5";

export class CommunicationLog {
  id: number;
  type: Communication;
  recipient: string;
  subject?: string;
  message: string;
  status: Communication;
  providerMessageId?: string;
  errorCode?: string;
  response?: JSON;
  sentAt?: DataType;
  contentType: string;
  contentId?: number;
  contentTitle?: boolean;
  contentSlug?: string;
  meta?: JSON;
}
