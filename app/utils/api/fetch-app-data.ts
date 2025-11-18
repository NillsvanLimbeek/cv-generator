import { getCompanies } from './companies.fetcher';
import { getMethodologies } from './methodolgy.fetcher';
import { getTechnologies } from './technologies.fetcher';
import { getUser } from './users.fetcher';

export function fetchAppData() {
  const { data: user, suspense: userSuspense } = getUser();
  const { data: companies, suspense: companiesSuspense } = getCompanies();
  const { data: technologies, suspense: technologiesSuspense } = getTechnologies();
  const { data: methodologies, suspense: methodolgiesSuspense } = getMethodologies();

  async function suspenseAll() {
    return await Promise.all([
      userSuspense(),
      companiesSuspense(),
      technologiesSuspense(),
      methodolgiesSuspense(),
    ]);
  }

  return {
    user,
    companies,
    technologies,
    methodologies,
    suspense: suspenseAll,
  };
}
