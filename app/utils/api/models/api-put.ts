export interface ApiPutRequest {
  '/users': Partial<User>;
}

export interface ApiPutResponse {
  '/users': User;
}
