import { getCompanies } from './companies.fetcher';
import { getTechnologies } from './technologies.fetcher';
import { getUser } from './users.fetcher';

export function fetchAppData() {
  const { data: user, suspense: userSuspense } = getUser();
  const { data: companies, suspense: companiesSuspense } = getCompanies();
  const { data: technologies, suspense: technologiesSuspense } = getTechnologies();

  async function suspenseAll() {
    return await Promise.all([
      userSuspense(),
      companiesSuspense(),
      technologiesSuspense(),
    ]);
  }

  return {
    user,
    companies,
    technologies,
    suspense: suspenseAll,
  };
}
