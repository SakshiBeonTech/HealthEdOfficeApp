// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,
  //apiUrl: "http://localhost:3333",
  apiUrl:"https://nutekfhirconnectapi.calmdesert-0534a9a3.eastus.azurecontainerapps.io",
  hapiFHIRURL: 'http://nutek.ddns.net:8082/fhir/',
  //referralTrackUrl: "http://localhost:3005",
  referralTrackUrl:"https://referraltrackapi.kindpond-f1472197.eastus.azurecontainerapps.io/",
  patientQueryId: 19,
  patientQueryURL: 'http://nutek.ddns.net:8080/fhir/Patient'
};

