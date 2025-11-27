import type { Education } from '~~/app/models/education';

export default eventHandler(async (): Promise<Education[]> => {
  const res = await useDrizzle().query.education.findMany();

  return res.map(education => ({
    id: education.id,
    created_at: education.created_at,
    updated_at: education.updated_at,
    type: 'education' as const,

    name: education.name,
    school_name: education.school_name,
    start_date: education.start_date.getTime(),
    end_date: education.end_date?.getTime() || undefined,
    description: education.description,
  }));
});
