import { getCompanies } from './companies.fetcher';
import { getEducation } from './education.fetcher';
import { getMethodologies } from './methodolgy.fetcher';
import { getTechnologies } from './technologies.fetcher';
import { getUser } from './users.fetcher';

export function fetchAppData() {
  const { data: user, suspense: userSuspense } = getUser();
  const { data: companies, suspense: companiesSuspense } = getCompanies();
  const { data: technologies, suspense: technologiesSuspense } = getTechnologies();
  const { data: methodologies, suspense: methodolgiesSuspense } = getMethodologies();
  const { data: education, suspense: educationSuspense } = getEducation();

  async function suspenseAll() {
    return await Promise.all([
      userSuspense(),
      companiesSuspense(),
      technologiesSuspense(),
      methodolgiesSuspense(),
      educationSuspense(),
    ]);
  }

  return {
    user,
    companies,
    technologies,
    methodologies,
    education,
    suspense: suspenseAll,
  };
}
