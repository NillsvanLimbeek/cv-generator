export interface ApiPutRequest {
  '/personal-information': Partial<PersonalInformation>;
}

export interface ApiPutResponse {
  '/personal-information': PersonalInformation;
}
