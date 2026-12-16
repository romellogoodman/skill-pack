export type NoteRecord = {
  id: string;
  slug: string;
  title: string;
  body: string;
  siteId: string;
  status: 'draft' | 'submitted';
  surveyedOn: string;
  expensesPence: number;
};

export const notes = new Map<string, NoteRecord>();
