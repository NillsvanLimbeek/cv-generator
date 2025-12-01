import * as certifications from './certifications';
import * as companies from './companies';
import * as education from './education';
import * as methodologies from './methodologies';
import * as technologies from './technologies';
import * as auth from './user';
import * as users from './users';

export const schema = {
  ...companies,
  ...technologies,
  ...methodologies,
  ...users,
  ...education,
  ...certifications,
  ...auth,
};
