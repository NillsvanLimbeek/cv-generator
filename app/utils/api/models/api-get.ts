export interface ApiGetResponse {
  '/personal-information': PersonalInformation;
}

export interface ApiGetPathParams {
  '/invoices/:id': { id: string };
}
